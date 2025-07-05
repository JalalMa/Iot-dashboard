# Deployment Guide - DigitalOcean

This guide will walk you through deploying the IoT Device Management application to DigitalOcean.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Step 1: DigitalOcean Setup](#step-1-digitalocean-setup)
- [Step 2: Database Setup](#step-2-database-setup)
- [Step 3: Application Deployment](#step-3-application-deployment)
- [Step 4: Domain and SSL](#step-4-domain-and-ssl)
- [Step 5: Monitoring](#step-5-monitoring)

## Prerequisites

1. DigitalOcean account
2. Domain name (optional but recommended)
3. Docker and Docker Compose installed locally
4. DigitalOcean CLI (doctl) installed
5. Project codebase ready for deployment

## Step 1: DigitalOcean Setup

### 1.1 Create a New Project

1. Log in to your DigitalOcean account
2. Create a new project:
   ```bash
   Project name: iot-device-management
   ```

### 1.2 Create a Droplet

1. Click "Create" > "Droplets"
2. Choose configuration:
   ```
   Region: Choose nearest to your users
   Image: Ubuntu 22.04 LTS
   Size: Basic Plan
   - CPU: 2 vCPUs
   - RAM: 4GB
   - SSD: 80GB
   ```
3. Add your SSH key or create a new one
4. Choose hostname: `iot-device-app`

### 1.3 Initial Server Setup

1. SSH into your droplet:

   ```bash
   ssh root@your_droplet_ip
   ```

2. Update system packages:

   ```bash
   apt update && apt upgrade -y
   ```

3. Install Docker and Docker Compose:

   ```bash
   # Install Docker
   curl -fsSL https://get.docker.com -o get-docker.sh
   sh get-docker.sh

   # Install Docker Compose
   apt install docker-compose-plugin
   ```

## Step 2: Database Setup

### 2.1 Create Managed Database

1. Go to "Create" > "Databases"
2. Choose PostgreSQL
3. Configure:
   ```
   Name: iot-device-db
   Node Size: Basic
   Number of nodes: 1
   ```

### 2.2 Configure Database Connection

1. Get connection details from DigitalOcean dashboard
2. Update backend environment variables:
   ```env
   DATABASE_URL=postgresql://username:password@host:port/defaultdb?ssl=true
   ```

## Step 3: Application Deployment

### 3.1 Prepare Application

1. Create production docker-compose file:

   ```yaml
   # docker-compose.prod.yml
   version: "3.8"

   services:
     frontend:
       build:
         context: ./frontend
         dockerfile: Dockerfile
       ports:
         - "80:80"
       environment:
         - VITE_API_URL=https://api.yourdomain.com
       restart: always

     backend:
       build:
         context: ./backend
         dockerfile: Dockerfile
       ports:
         - "3000:3000"
       environment:
         - NODE_ENV=production
         - DATABASE_URL=${DATABASE_URL}
       restart: always

     nginx:
       image: nginx:alpine
       ports:
         - "443:443"
       volumes:
         - ./nginx/conf.d:/etc/nginx/conf.d
         - ./certbot/conf:/etc/letsencrypt
         - ./certbot/www:/var/www/certbot
       restart: always
   ```

### 3.2 Deploy Application

1. Copy project files to server:

   ```bash
   # Create deployment directory
   ssh root@your_droplet_ip 'mkdir -p /opt/iot-device-app'

   # Copy files
   scp -r ./* root@your_droplet_ip:/opt/iot-device-app/
   ```

2. SSH into server and deploy:
   ```bash
   cd /opt/iot-device-app
   docker-compose -f docker-compose.prod.yml up -d
   ```

## Step 4: Domain and SSL

### 4.1 Configure Domain

1. Add DNS records:
   ```
   A Record: yourdomain.com -> Droplet IP
   A Record: api.yourdomain.com -> Droplet IP
   ```

### 4.2 Install SSL Certificate

1. Install Certbot:

   ```bash
   apt install certbot python3-certbot-nginx
   ```

2. Obtain SSL certificates:
   ```bash
   certbot --nginx -d yourdomain.com -d api.yourdomain.com
   ```

### 4.3 Configure Nginx

1. Create Nginx configuration:

   ```nginx
   # /etc/nginx/sites-available/iot-device-app

   server {
       listen 443 ssl;
       server_name yourdomain.com;

       ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

       location / {
           proxy_pass http://localhost:80;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }

   server {
       listen 443 ssl;
       server_name api.yourdomain.com;

       ssl_certificate /etc/letsencrypt/live/api.yourdomain.com/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/api.yourdomain.com/privkey.pem;

       location / {
           proxy_pass http://localhost:3000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

2. Enable configuration:
   ```bash
   ln -s /etc/nginx/sites-available/iot-device-app /etc/nginx/sites-enabled/
   nginx -t && systemctl restart nginx
   ```

## Step 5: Monitoring

### 5.1 Setup Basic Monitoring

1. Enable DigitalOcean Monitoring:
   - Go to Droplet settings
   - Enable monitoring
   - Install monitoring agent:
     ```bash
     curl -sSL https://repos.insights.digitalocean.com/install.sh | sudo bash
     ```

### 5.2 Configure Alerts

1. Set up alert policies:
   - CPU usage > 80%
   - Memory usage > 80%
   - Disk usage > 80%
   - HTTP status errors

## Maintenance

### Regular Updates

1. Pull latest changes:

   ```bash
   cd /opt/iot-device-app
   git pull origin main
   ```

2. Rebuild and restart containers:
   ```bash
   docker-compose -f docker-compose.prod.yml build
   docker-compose -f docker-compose.prod.yml up -d
   ```

### Backup

1. Database backup:

   ```bash
   # Automated daily backups are included with DigitalOcean managed databases
   ```

2. Application backup:
   ```bash
   cd /opt
   tar -czf iot-device-app-backup-$(date +%Y%m%d).tar.gz iot-device-app/
   ```

### Monitoring Commands

1. View logs:

   ```bash
   # All services
   docker-compose -f docker-compose.prod.yml logs -f

   # Specific service
   docker-compose -f docker-compose.prod.yml logs -f backend
   ```

2. Check service status:
   ```bash
   docker-compose -f docker-compose.prod.yml ps
   ```

## Troubleshooting

### Common Issues

1. Database Connection:

   ```bash
   # Check database connectivity
   nc -zv your_db_host your_db_port
   ```

2. Container Issues:

   ```bash
   # Restart specific service
   docker-compose -f docker-compose.prod.yml restart service_name
   ```

3. SSL Certificate:
   ```bash
   # Renew certificates
   certbot renew
   ```

#!/bin/bash

# Build frontend
echo "Building frontend..."
cd frontend
npm install
npm run build
cd ..

# Build backend
echo "Building backend..."
cd backend
npm install
npm run build

# Copy frontend build to backend public directory
echo "Copying frontend build to backend..."
mkdir -p dist/public
cp -r ../frontend/dist/* dist/public/

# Clean up node_modules and reinstall production dependencies
rm -rf node_modules
npm install --production

# Create deployment package
echo "Creating deployment package..."
cd ..
zip -r deploy.zip . -x "frontend/*" "*.git*" "node_modules/*" "build.sh" 
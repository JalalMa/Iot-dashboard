import type { Device } from '../types/device';

export interface DashboardStats {
  totalDevices: number;
  activeDevices: number;
  averageTemperature: number;
  averageHumidity: number;
  devicesPerType: {
    label: string;
    value: number;
    color: string;
  }[];
  devicesPerStatus: {
    label: string;
    value: number;
    color: string;
  }[];
  recentActivity: {
    deviceId: string;
    deviceName: string;
    action: string;
    timestamp: string;
  }[];
  temperatureHistory: {
    timestamp: string;
    value: number;
  }[];
  humidityHistory: {
    timestamp: string;
    value: number;
  }[];
}

export const generateDashboardStats = (devices: Device[]): DashboardStats => {
  const now = new Date();
  const activeDevices = devices.filter(d => d.status === 'connected');
  
  // Generate random temperature and humidity histories
  const generateHistory = (min: number, max: number, hours = 24) => {
    return Array.from({ length: hours }, (_, i) => ({
      timestamp: new Date(now.getTime() - (hours - i) * 3600000).toISOString(),
      value: parseFloat((Math.random() * (max - min) + min).toFixed(1))
    }));
  };

  // Count devices per type
  const typeColors = {
    sensor: '#0ea5e9',
    actuator: '#22c55e',
    gateway: '#8b5cf6',
    controller: '#f59e0b'
  };
  const devicesPerType = Object.entries(
    devices.reduce((acc, device) => {
      acc[device.type] = (acc[device.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([label, value]) => ({
    label,
    value,
    color: typeColors[label as keyof typeof typeColors]
  }));

  // Count devices per status
  const statusColors = {
    connected: '#22c55e',
    disconnected: '#f59e0b',
    out_of_service: '#ef4444'
  };
  const devicesPerStatus = Object.entries(
    devices.reduce((acc, device) => {
      acc[device.status] = (acc[device.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([label, value]) => ({
    label: label.replace('_', ' '),
    value,
    color: statusColors[label as keyof typeof statusColors]
  }));

  // Generate fake recent activity
  const actions = ['connected', 'disconnected', 'data updated', 'status changed'];
  const recentActivity = devices
    .slice(0, 5)
    .map(device => ({
      deviceId: device.id,
      deviceName: device.name,
      action: actions[Math.floor(Math.random() * actions.length)],
      timestamp: new Date(
        now.getTime() - Math.random() * 24 * 3600000
      ).toISOString()
    }))
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return {
    totalDevices: devices.length,
    activeDevices: activeDevices.length,
    averageTemperature: parseFloat((Math.random() * (30 - 20) + 20).toFixed(1)),
    averageHumidity: parseFloat((Math.random() * (70 - 40) + 40).toFixed(1)),
    devicesPerType,
    devicesPerStatus,
    recentActivity,
    temperatureHistory: generateHistory(18, 32),
    humidityHistory: generateHistory(35, 75)
  };
}; 
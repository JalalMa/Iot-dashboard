import { deviceApi } from '../api/device';
import type { CreateDeviceDto, DeviceType, DeviceStatus } from '../types/device';

const DEVICE_TYPES: DeviceType[] = ['sensor', 'actuator', 'gateway', 'controller'];
const LOCATIONS = ['Room A', 'Room B', 'Kitchen', 'Living Room', 'Garage', 'Garden'];

const generateDeviceName = (type: DeviceType, index: number): string => {
  switch (type) {
    case 'sensor':
      return `Temperature Sensor ${index}`;
    case 'actuator':
      return `Smart Switch ${index}`;
    case 'gateway':
      return `IoT Gateway ${index}`;
    case 'controller':
      return `Climate Controller ${index}`;
  }
};

const generateMacAddress = (): string => {
  return Array.from({ length: 6 }, () =>
    Math.floor(Math.random() * 256)
      .toString(16)
      .padStart(2, '0')
  ).join(':');
};

const generateIpAddress = (): string => {
  return Array.from({ length: 4 }, () =>
    Math.floor(Math.random() * 256)
  ).join('.');
};

export const seedConnectedDevices = async () => {
  const devices: CreateDeviceDto[] = [];

  // Create 3 devices of each type
  DEVICE_TYPES.forEach((type) => {
    for (let i = 1; i <= 3; i++) {
      const device: CreateDeviceDto = {
        name: generateDeviceName(type, i),
        type,
        status: 'connected' as DeviceStatus, // Explicitly cast to DeviceStatus
        description: `A connected ${type} device for monitoring and control`,
        location: LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
        ipAddress: generateIpAddress(),
        macAddress: generateMacAddress(),
        firmware: '1.0.0',
        lastPing: new Date().toISOString(), // Add last ping time
        batteryLevel: 100, // Set full battery
      };
      devices.push(device);
    }
  });

  // Create all devices
  console.log('Creating connected devices...');
  try {
    for (const device of devices) {
      await deviceApi.createDevice(device);
      console.log(`Created connected device: ${device.name}`);
    }
    console.log('All devices created successfully with connected status!');
  } catch (error) {
    console.error('Error creating devices:', error);
  }
}; 
import type { Device, TimeSeriesData } from '../types/device';

export const generateFakeDevices = (count: number): Device[] => {
  const devices: Device[] = [];
  for (let i = 1; i <= count; i++) {
    devices.push({
      id: `fake-device-${i}`,
      name: `Fake Device ${i}`,
      type: 'sensor',
      status: 'connected',
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }
  return devices;
};

export const generateFakeTimeSeriesData = (deviceId: string, count: number, startDate: Date, endDate: Date): TimeSeriesData[] => {
  const data: TimeSeriesData[] = [];
  const timeDiff = endDate.getTime() - startDate.getTime();
  for (let i = 0; i < count; i++) {
    const timestamp = new Date(startDate.getTime() + Math.random() * timeDiff);
    data.push({
      id: `fake-data-${deviceId}-${i}`,
      deviceId,
      timestamp: timestamp.toISOString(),
      value: parseFloat((Math.random() * (100 - 10) + 10).toFixed(2)), // Value between 10 and 100
      createdAt: new Date().toISOString(),
    });
  }
  // Sort by timestamp for proper chart display
  return data.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
}; 
import type { DeviceType } from '../types/device';

export interface DeviceMetric {
  id: string;
  title: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  color: string;
  trend?: {
    value: number;
    isIncrease: boolean;
  };
}

export interface HistoricalDataPoint {
  timestamp: string;
  value: number;
}

const METRICS_BY_TYPE: Record<DeviceType, DeviceMetric[]> = {
  sensor: [
    {
      id: 'temperature',
      title: 'Temperature',
      value: 0,
      unit: '°C',
      min: -10,
      max: 50,
      color: '#ef4444', // red
    },
    {
      id: 'humidity',
      title: 'Humidity',
      value: 0,
      unit: '%',
      min: 0,
      max: 100,
      color: '#0ea5e9', // blue
    },
    {
      id: 'pressure',
      title: 'Pressure',
      value: 0,
      unit: 'hPa',
      min: 900,
      max: 1100,
      color: '#8b5cf6', // purple
    },
  ],
  actuator: [
    {
      id: 'position',
      title: 'Position',
      value: 0,
      unit: '%',
      min: 0,
      max: 100,
      color: '#22c55e', // green
    },
    {
      id: 'power',
      title: 'Power',
      value: 0,
      unit: 'W',
      min: 0,
      max: 1000,
      color: '#f59e0b', // amber
    },
  ],
  gateway: [
    {
      id: 'throughput',
      title: 'Throughput',
      value: 0,
      unit: 'Mbps',
      min: 0,
      max: 1000,
      color: '#06b6d4', // cyan
    },
    {
      id: 'latency',
      title: 'Latency',
      value: 0,
      unit: 'ms',
      min: 0,
      max: 100,
      color: '#ec4899', // pink
    },
    {
      id: 'packetLoss',
      title: 'Packet Loss',
      value: 0,
      unit: '%',
      min: 0,
      max: 100,
      color: '#f43f5e', // rose
    },
  ],
  controller: [
    {
      id: 'cpuUsage',
      title: 'CPU Usage',
      value: 0,
      unit: '%',
      min: 0,
      max: 100,
      color: '#8b5cf6', // purple
    },
    {
      id: 'memoryUsage',
      title: 'Memory',
      value: 0,
      unit: '%',
      min: 0,
      max: 100,
      color: '#0ea5e9', // blue
    },
    {
      id: 'temperature',
      title: 'Temperature',
      value: 0,
      unit: '°C',
      min: 0,
      max: 100,
      color: '#ef4444', // red
    },
  ],
};

export const generateFakeMetrics = (deviceType: DeviceType): DeviceMetric[] => {
  return METRICS_BY_TYPE[deviceType].map(metric => ({
    ...metric,
    value: generateValueInRange(metric.min, metric.max),
    trend: {
      value: Math.random() * 5,
      isIncrease: Math.random() > 0.5,
    },
  }));
};

export const generateHistoricalData = (
  metric: DeviceMetric,
  points: number = 24,
  hoursBack: number = 24
): HistoricalDataPoint[] => {
  const data: HistoricalDataPoint[] = [];
  const now = new Date();

  for (let i = points; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - ((hoursBack * i) / points) * 60 * 60 * 1000);
    data.push({
      timestamp: timestamp.toISOString(),
      value: generateValueInRange(metric.min, metric.max),
    });
  }

  return data;
};

const generateValueInRange = (min: number, max: number): number => {
  return parseFloat((Math.random() * (max - min) + min).toFixed(1));
}; 
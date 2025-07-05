export type DeviceStatus = 'connected' | 'disconnected' | 'out_of_service';
export type DeviceType = 'sensor' | 'actuator' | 'gateway' | 'controller';

export type DeviceMetadata = {
  unit?: string;
  min?: number;
  max?: number;
  accuracy?: number;
  [key: string]: string | number | undefined;
};

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  status: DeviceStatus;
  description?: string;
  location?: string;
  ipAddress?: string;
  macAddress?: string;
  firmware?: string;
  lastPing?: string;
  batteryLevel?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateDeviceDto {
  name: string;
  type: DeviceType;
  status?: DeviceStatus;
  description?: string;
  location?: string;
  ipAddress?: string;
  macAddress?: string;
  firmware?: string;
  lastPing?: string;
  batteryLevel?: number;
}

export interface CreateTimeSeriesDataDto {
  value: number;
  timestamp?: string;
  metadata?: DeviceMetadata;
}

export interface GetDeviceDataDto {
  startDate: string;
  endDate: string;
  interval?: string;
}

export interface TimeSeriesData {
  id: string;
  deviceId: string;
  value: number;
  timestamp: string;
  metadata?: DeviceMetadata;
  createdAt: string;
}
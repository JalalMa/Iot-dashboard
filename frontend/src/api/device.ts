import type {
  Device,
  DeviceStatus,
  CreateDeviceDto,
  CreateTimeSeriesDataDto,
  GetDeviceDataDto,
  TimeSeriesData,
} from '../types/device';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export const deviceApi = {
  getDevices: async (params?: {
    search?: string;
    status?: string;
    type?: string;
  }): Promise<Device[]> => {
    const searchParams = new URLSearchParams();
    if (params?.search) searchParams.append('search', params.search);
    if (params?.status) searchParams.append('status', params.status);
    if (params?.type) searchParams.append('type', params.type);

    const response = await fetch(
      `${API_URL}/devices${
        searchParams.toString() ? `?${searchParams.toString()}` : ''
      }`
    );
    if (!response.ok) {
      throw new Error('Failed to fetch devices');
    }
    return response.json();
  },

  createDevice: async (data: CreateDeviceDto): Promise<Device> => {
    const response = await fetch(`${API_URL}/devices`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error('Failed to create device');
    }
    return response.json();
  },

  deleteDevice: async (deviceId: string): Promise<void> => {
    const response = await fetch(`${API_URL}/devices/${deviceId}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete device');
    }
  },

  updateDeviceStatus: async (
    deviceId: string,
    status: DeviceStatus
  ): Promise<Device> => {
    const response = await fetch(`${API_URL}/devices/${deviceId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    });
    if (!response.ok) {
      throw new Error('Failed to update device status');
    }
    return response.json();
  },

  addTimeSeriesData: async (
    deviceId: string,
    data: CreateTimeSeriesDataDto
  ): Promise<TimeSeriesData> => {
    const response = await fetch(`${API_URL}/devices/${deviceId}/data`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error('Failed to add time series data');
    }
    return response.json();
  },

  getDeviceData: async (
    deviceId: string,
    params: GetDeviceDataDto
  ): Promise<TimeSeriesData[]> => {
    const searchParams = new URLSearchParams({
      startDate: params.startDate,
      endDate: params.endDate,
    });
    if (params.interval) searchParams.append('interval', params.interval);

    const response = await fetch(
      `${API_URL}/devices/${deviceId}/data?${searchParams.toString()}`
    );
    if (!response.ok) {
      throw new Error('Failed to fetch device data');
    }
    return response.json();
  },
}; 
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, Device } from '@prisma/client';
import {
  CreateDeviceDto,
  UpdateDeviceDto,
  CreateTimeSeriesDataDto,
  GetDeviceDataDto,
  DeviceType,
  DeviceStatus,
} from './dto/device.dto';

@Injectable()
export class DevicesService {
  constructor(private prisma: PrismaService) {}

  async createDevice(createDeviceDto: CreateDeviceDto): Promise<Device> {
    const {
      name,
      type,
      description,
      location,
      ipAddress,
      macAddress,
      firmware,
    } = createDeviceDto;
    return this.prisma.device.create({
      data: {
        name,
        type,
        description,
        location,
        ipAddress,
        macAddress,
        firmware,
      } as unknown as Prisma.DeviceCreateInput,
    });
  }

  async findAll(params?: {
    search?: string;
    status?: DeviceStatus;
    type?: DeviceType;
  }): Promise<Device[]> {
    const where: {
      OR?: { name: { contains: string; mode: 'insensitive' } }[];
      status?: DeviceStatus;
      type?: DeviceType;
    } = {};

    if (params?.search) {
      where.OR = [{ name: { contains: params.search, mode: 'insensitive' } }];
    }

    if (params?.status) {
      where.status = params.status;
    }

    if (params?.type) {
      where.type = params.type;
    }

    return this.prisma.device.findMany({
      where: where as unknown as Prisma.DeviceWhereInput,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string): Promise<Device | null> {
    return this.prisma.device.findUnique({
      where: { id },
      include: {
        data: {
          orderBy: { timestamp: 'desc' },
          take: 10,
        },
      },
    });
  }

  async update(id: string, updateDeviceDto: UpdateDeviceDto): Promise<Device> {
    const { type, status, ...rest } = updateDeviceDto;
    return this.prisma.device.update({
      where: { id },
      data: {
        ...rest,
        type,
        status,
      } as unknown as Prisma.DeviceUpdateInput,
    });
  }

  async remove(id: string): Promise<Device> {
    // First delete all time series data for this device
    await this.prisma.timeSeriesData.deleteMany({
      where: { deviceId: id },
    });

    // Then delete the device
    return this.prisma.device.delete({
      where: { id },
    });
  }

  async addTimeSeriesData(
    deviceId: string,
    createTimeSeriesDataDto: CreateTimeSeriesDataDto,
  ) {
    const { value, timestamp, metadata } = createTimeSeriesDataDto;
    return this.prisma.timeSeriesData.create({
      data: {
        deviceId,
        value,
        timestamp: timestamp ? new Date(timestamp) : undefined,
        metadata: metadata || undefined,
      } as unknown as Prisma.TimeSeriesDataCreateInput,
    });
  }

  async getDeviceData(deviceId: string, params: GetDeviceDataDto) {
    return this.prisma.timeSeriesData.findMany({
      where: {
        deviceId,
        timestamp: {
          gte: new Date(params.startDate),
          lte: new Date(params.endDate),
        },
      },
      orderBy: { timestamp: 'asc' },
    });
  }

  async updateDeviceStatus(id: string, status: DeviceStatus): Promise<Device> {
    return this.prisma.device.update({
      where: { id },
      data: { status } as unknown as Prisma.DeviceUpdateInput,
    });
  }
}

import {
  IsString,
  IsOptional,
  IsEnum,
  IsNumber,
  IsDateString,
} from 'class-validator';

export enum DeviceType {
  sensor = 'sensor',
  actuator = 'actuator',
  gateway = 'gateway',
  controller = 'controller',
}

export enum DeviceStatus {
  connected = 'connected',
  disconnected = 'disconnected',
  out_of_service = 'out_of_service',
}

export class CreateDeviceDto {
  @IsString()
  name: string;

  @IsEnum(DeviceType)
  type: DeviceType;

  @IsOptional()
  @IsEnum(DeviceStatus)
  status?: DeviceStatus;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsString()
  ipAddress?: string;

  @IsOptional()
  @IsString()
  macAddress?: string;

  @IsOptional()
  @IsString()
  firmware?: string;

  @IsOptional()
  @IsDateString()
  lastPing?: string;

  @IsOptional()
  @IsNumber()
  batteryLevel?: number;
}

export class UpdateDeviceDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEnum(DeviceType)
  type?: DeviceType;

  @IsOptional()
  @IsEnum(DeviceStatus)
  status?: DeviceStatus;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsString()
  ipAddress?: string;

  @IsOptional()
  @IsString()
  macAddress?: string;

  @IsOptional()
  @IsString()
  firmware?: string;

  @IsOptional()
  @IsDateString()
  lastPing?: string;

  @IsOptional()
  @IsNumber()
  batteryLevel?: number;
}

export class CreateTimeSeriesDataDto {
  @IsNumber()
  value: number;

  @IsOptional()
  @IsDateString()
  timestamp?: string;

  @IsOptional()
  metadata?: Record<string, any>;
}

export class GetDeviceDataDto {
  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;

  @IsOptional()
  @IsString()
  interval?: string;
}

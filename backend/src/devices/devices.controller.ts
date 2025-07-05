import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  NotFoundException,
  HttpCode,
} from '@nestjs/common';
import { DevicesService } from './devices.service';
import {
  CreateDeviceDto,
  CreateTimeSeriesDataDto,
  GetDeviceDataDto,
} from './dto/device.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { Prisma } from '@prisma/client';

@ApiTags('devices')
@Controller('devices')
export class DevicesController {
  constructor(private readonly devicesService: DevicesService) {}

  @Post()
  @ApiOperation({ summary: 'Add a new IoT device' })
  @ApiResponse({
    status: 201,
    description: 'The device has been successfully created.',
  })
  @ApiBody({ type: CreateDeviceDto })
  async create(@Body() createDeviceDto: CreateDeviceDto) {
    return this.devicesService.createDevice(createDeviceDto);
  }

  @Get()
  @ApiOperation({ summary: 'List all IoT devices' })
  @ApiResponse({ status: 200, description: 'Returns an array of devices.' })
  async findAll() {
    return await this.devicesService.findAll();
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Delete an IoT device' })
  @ApiParam({
    name: 'id',
    description: 'The ID of the device to delete',
    type: String,
  })
  @ApiResponse({
    status: 204,
    description: 'The device has been successfully deleted.',
  })
  @ApiResponse({
    status: 404,
    description: 'Device not found.',
  })
  async remove(@Param('id') id: string): Promise<void> {
    try {
      await this.devicesService.remove(id);
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025' || error.code === 'P2001') {
          throw new NotFoundException(`Device with ID ${id} not found`);
        }
      }
      throw error;
    }
  }

  @Post(':id/data')
  @ApiOperation({ summary: 'Add time-series data for a device' })
  @ApiParam({ name: 'id', description: 'The ID of the device', type: String })
  @ApiResponse({
    status: 201,
    description: 'The time-series data has been successfully added.',
  })
  @ApiBody({ type: CreateTimeSeriesDataDto })
  async addData(
    @Param('id') id: string,
    @Body() createTimeSeriesDataDto: CreateTimeSeriesDataDto,
  ) {
    return this.devicesService.addTimeSeriesData(id, createTimeSeriesDataDto);
  }

  @Get(':id/data')
  @ApiOperation({ summary: 'Retrieve device data over a time range' })
  @ApiParam({ name: 'id', description: 'The ID of the device', type: String })
  @ApiResponse({
    status: 200,
    description: 'Returns an array of time-series data.',
  })
  async getData(
    @Param('id') id: string,
    @Query() getDeviceDataDto: GetDeviceDataDto,
  ) {
    return this.devicesService.getDeviceData(id, getDeviceDataDto);
  }
}

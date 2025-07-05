import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';
import { DevicesModule } from './devices/devices.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot(), DevicesModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}

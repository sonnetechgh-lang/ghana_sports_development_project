import { Module } from '@nestjs/common';
import { PerformanceRecordsService } from './performance-records.service';
import { PerformanceRecordsController } from './performance-records.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [PerformanceRecordsController],
  providers: [PerformanceRecordsService],
})
export class PerformanceRecordsModule {}

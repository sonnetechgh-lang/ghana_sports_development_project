import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiResponse,
  ApiQuery,
} from '@nestjs/swagger';
import { PerformanceRecordsService } from './performance-records.service';
import { CreatePerformanceRecordDto, UpdatePerformanceRecordDto } from './dto/performance-record.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Performance Records')
@Controller('performance-records')
export class PerformanceRecordsController {
  constructor(private readonly performanceRecordsService: PerformanceRecordsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('coach', 'scout', 'federation_admin', 'system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Record a new performance metric' })
  @ApiResponse({ status: 201, description: 'Record successfully added' })
  create(@Body() dto: CreatePerformanceRecordDto, @CurrentUser('id') userId: string) {
    return this.performanceRecordsService.create(dto, userId);
  }

  @Get()
  @ApiOperation({ summary: 'List performance records globally' })
  @ApiQuery({ name: 'athleteId', required: false })
  @ApiQuery({ name: 'competitionId', required: false })
  @ApiQuery({ name: 'metricName', required: false })
  findAll(
    @Query() pagination: PaginationDto,
    @Query('athleteId') athleteId?: string,
    @Query('competitionId') competitionId?: string,
    @Query('metricName') metricName?: string,
  ) {
    return this.performanceRecordsService.findAll(pagination, { athleteId, competitionId, metricName });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific performance record by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.performanceRecordsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('coach', 'scout', 'federation_admin', 'system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a performance record' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdatePerformanceRecordDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.performanceRecordsService.update(id, dto, userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('federation_admin', 'system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a performance record (soft delete)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.performanceRecordsService.remove(id);
  }
}

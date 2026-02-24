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
  ParseFloatPipe,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiResponse,
  ApiQuery,
} from '@nestjs/swagger';
import { FacilitiesService } from './facilities.service';
import { CreateFacilityDto, UpdateFacilityDto } from './dto/facility.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Facilities')
@Controller('facilities')
export class FacilitiesController {
  constructor(private readonly facilitiesService: FacilitiesService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('system_admin', 'federation_admin', 'school_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new facility' })
  @ApiResponse({ status: 201, description: 'Facility created' })
  create(@Body() dto: CreateFacilityDto, @CurrentUser('id') userId: string) {
    return this.facilitiesService.create(dto, userId);
  }

  @Get('nearby')
  @ApiOperation({ summary: 'Find facilities near a geographical point (PostGIS)' })
  @ApiQuery({ name: 'lat', type: Number, required: true })
  @ApiQuery({ name: 'lng', type: Number, required: true })
  @ApiQuery({ name: 'radiusKm', type: Number, required: false })
  findNearby(
    @Query('lat', ParseFloatPipe) lat: number,
    @Query('lng', ParseFloatPipe) lng: number,
    @Query('radiusKm', new ParseIntPipe({ optional: true })) radiusKm?: number,
  ) {
    return this.facilitiesService.findNearby(lat, lng, radiusKm || 10);
  }

  @Get()
  @ApiOperation({ summary: 'List all facilities' })
  @ApiQuery({ name: 'sport', required: false })
  @ApiQuery({ name: 'region', required: false })
  @ApiQuery({ name: 'type', required: false })
  @ApiQuery({ name: 'minRating', required: false })
  findAll(
    @Query() pagination: PaginationDto,
    @Query('sport') sport?: string,
    @Query('region') region?: string,
    @Query('type') type?: string,
    @Query('minRating') minRating?: string,
  ) {
    return this.facilitiesService.findAll(pagination, { sport, region, type, minRating });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a facility by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.facilitiesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('system_admin', 'federation_admin', 'school_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a facility' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateFacilityDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.facilitiesService.update(id, dto, userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('system_admin', 'federation_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a facility (soft delete)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.facilitiesService.remove(id);
  }
}

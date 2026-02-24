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
import { CoachesService } from './coaches.service';
import { CreateCoachDto, UpdateCoachDto } from './dto/coach.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Coaches')
@Controller('coaches')
export class CoachesController {
  constructor(private readonly coachesService: CoachesService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('coach', 'system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a coach profile' })
  @ApiResponse({ status: 201, description: 'Coach profile created' })
  create(@Body() dto: CreateCoachDto, @CurrentUser('id') userId: string) {
    return this.coachesService.create(dto, userId);
  }

  @Get()
  @ApiOperation({ summary: 'List all coaches' })
  @ApiQuery({ name: 'sport', required: false })
  @ApiQuery({ name: 'region', required: false })
  @ApiQuery({ name: 'status', required: false })
  findAll(
    @Query() pagination: PaginationDto,
    @Query('sport') sport?: string,
    @Query('region') region?: string,
    @Query('status') status?: string,
  ) {
    return this.coachesService.findAll(pagination, { sport, region, status });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a coach by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.coachesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('coach', 'system_admin', 'federation_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a coach profile' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateCoachDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.coachesService.update(id, dto, userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a coach (soft delete)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.coachesService.remove(id);
  }
}

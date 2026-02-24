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
import { SchoolsService } from './schools.service';
import { CreateSchoolDto, UpdateSchoolDto } from './dto/school.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Schools')
@Controller('schools')
export class SchoolsController {
  constructor(private readonly schoolsService: SchoolsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('school_admin', 'system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Register a new school' })
  @ApiResponse({ status: 201, description: 'School successfully registered' })
  create(@Body() dto: CreateSchoolDto, @CurrentUser('id') userId: string) {
    return this.schoolsService.create(dto, userId);
  }

  @Get()
  @ApiOperation({ summary: 'List all schools' })
  @ApiQuery({ name: 'region', required: false })
  @ApiQuery({ name: 'search', required: false })
  findAll(
    @Query() pagination: PaginationDto,
    @Query('region') region?: string,
    @Query('search') search?: string,
  ) {
    return this.schoolsService.findAll(pagination, { region, search });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a school by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.schoolsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('school_admin', 'system_admin', 'federation_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a school profile' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateSchoolDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.schoolsService.update(id, dto, userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a school (soft delete)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.schoolsService.remove(id);
  }
}

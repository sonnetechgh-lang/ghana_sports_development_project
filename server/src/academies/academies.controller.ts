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
import { AcademiesService } from './academies.service';
import { CreateAcademyDto, UpdateAcademyDto } from './dto/academy.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Academies')
@Controller('academies')
export class AcademiesController {
  constructor(private readonly academiesService: AcademiesService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('federation_admin', 'system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Register a new sports academy' })
  @ApiResponse({ status: 201, description: 'Academy successfully registered' })
  create(@Body() dto: CreateAcademyDto, @CurrentUser('id') userId: string) {
    return this.academiesService.create(dto, userId);
  }

  @Get()
  @ApiOperation({ summary: 'List all academies' })
  @ApiQuery({ name: 'region', required: false })
  @ApiQuery({ name: 'search', required: false })
  @ApiQuery({ name: 'sportId', required: false })
  @ApiQuery({ name: 'status', required: false })
  findAll(
    @Query() pagination: PaginationDto,
    @Query('region') region?: string,
    @Query('search') search?: string,
    @Query('sportId') sportId?: string,
    @Query('status') status?: string,
  ) {
    return this.academiesService.findAll(pagination, { region, search, sportId, status });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an academy by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.academiesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('federation_admin', 'system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update an academy profile' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAcademyDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.academiesService.update(id, dto, userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete an academy (soft delete)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.academiesService.remove(id);
  }
}

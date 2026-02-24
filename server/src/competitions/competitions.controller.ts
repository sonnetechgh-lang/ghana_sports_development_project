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
import { CompetitionsService } from './competitions.service';
import { CreateCompetitionDto, UpdateCompetitionDto } from './dto/competition.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Competitions')
@Controller('competitions')
export class CompetitionsController {
  constructor(private readonly competitionsService: CompetitionsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('system_admin', 'federation_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new competition' })
  @ApiResponse({ status: 201, description: 'Competition created' })
  create(@Body() dto: CreateCompetitionDto, @CurrentUser('id') userId: string) {
    return this.competitionsService.create(dto, userId);
  }

  @Get()
  @ApiOperation({ summary: 'List all competitions' })
  @ApiQuery({ name: 'sport', required: false })
  @ApiQuery({ name: 'level', required: false })
  @ApiQuery({ name: 'status', required: false })
  findAll(
    @Query() pagination: PaginationDto,
    @Query('sport') sport?: string,
    @Query('level') level?: string,
    @Query('status') status?: string,
  ) {
    return this.competitionsService.findAll(pagination, { sport, level, status });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a competition by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.competitionsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('system_admin', 'federation_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a competition, including status transitions' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateCompetitionDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.competitionsService.update(id, dto, userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('system_admin', 'federation_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a competition (soft delete)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.competitionsService.remove(id);
  }
}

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
import { AthletesService } from './athletes.service';
import { CreateAthleteDto, UpdateAthleteDto } from './dto/athlete.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Athletes')
@Controller('athletes')
export class AthletesController {
  constructor(private readonly athletesService: AthletesService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('athlete', 'system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create an athlete profile' })
  @ApiResponse({ status: 201, description: 'Athlete profile created' })
  create(@Body() dto: CreateAthleteDto, @CurrentUser('id') userId: string) {
    return this.athletesService.create(dto, userId);
  }

  @Get()
  @ApiOperation({ summary: 'List all athletes' })
  @ApiQuery({ name: 'sport', required: false })
  @ApiQuery({ name: 'region', required: false })
  @ApiQuery({ name: 'position', required: false })
  findAll(
    @Query() pagination: PaginationDto,
    @Query('sport') sport?: string,
    @Query('region') region?: string,
    @Query('position') position?: string,
  ) {
    return this.athletesService.findAll(pagination, { sport, region, position });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an athlete by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.athletesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('athlete', 'system_admin', 'federation_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update an athlete profile' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAthleteDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.athletesService.update(id, dto, userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete an athlete (soft delete)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.athletesService.remove(id);
  }
}

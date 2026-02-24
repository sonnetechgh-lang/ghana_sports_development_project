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
} from '@nestjs/swagger';
import { SportsService } from './sports.service';
import { CreateSportDto, UpdateSportDto } from './dto/sport.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Sports')
@Controller('sports')
export class SportsController {
  constructor(private readonly sportsService: SportsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('system_admin', 'federation_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new sport' })
  @ApiResponse({ status: 201, description: 'Sport created' })
  create(@Body() dto: CreateSportDto, @CurrentUser('id') userId: string) {
    return this.sportsService.create(dto, userId);
  }

  @Get()
  @ApiOperation({ summary: 'List all sports' })
  findAll(@Query() pagination: PaginationDto) {
    return this.sportsService.findAll(pagination);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a sport by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.sportsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('system_admin', 'federation_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a sport' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateSportDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.sportsService.update(id, dto, userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a sport (soft delete)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.sportsService.remove(id);
  }
}

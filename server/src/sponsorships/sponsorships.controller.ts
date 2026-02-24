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
import { SponsorshipsService } from './sponsorships.service';
import { CreateSponsorshipDto, UpdateSponsorshipDto } from './dto/sponsorship.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Sponsorships')
@Controller('sponsorships')
export class SponsorshipsController {
  constructor(private readonly sponsorshipsService: SponsorshipsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('sponsor', 'federation_admin', 'system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new sponsorship pledge' })
  @ApiResponse({ status: 201, description: 'Sponsorship successfully created' })
  create(@Body() dto: CreateSponsorshipDto, @CurrentUser('id') userId: string) {
    return this.sponsorshipsService.create(dto, userId);
  }

  @Get()
  @ApiOperation({ summary: 'List sponsorships globally' })
  @ApiQuery({ name: 'status', required: false })
  @ApiQuery({ name: 'sponsorshipType', required: false })
  @ApiQuery({ name: 'sponsorUserId', required: false })
  @ApiQuery({ name: 'athleteId', required: false })
  @ApiQuery({ name: 'facilityId', required: false })
  @ApiQuery({ name: 'competitionId', required: false })
  findAll(
    @Query() pagination: PaginationDto,
    @Query('status') status?: string,
    @Query('sponsorshipType') sponsorshipType?: string,
    @Query('sponsorUserId') sponsorUserId?: string,
    @Query('athleteId') athleteId?: string,
    @Query('facilityId') facilityId?: string,
    @Query('competitionId') competitionId?: string,
  ) {
    return this.sponsorshipsService.findAll(pagination, { 
      status, sponsorshipType, sponsorUserId, athleteId, facilityId, competitionId 
    });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific sponsorship record by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.sponsorshipsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('sponsor', 'federation_admin', 'system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a sponsorship (e.g. status transition)' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateSponsorshipDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.sponsorshipsService.update(id, dto, userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('federation_admin', 'system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a sponsorship (soft delete)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.sponsorshipsService.remove(id);
  }
}

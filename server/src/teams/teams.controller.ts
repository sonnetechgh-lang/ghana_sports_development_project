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
import { TeamsService } from './teams.service';
import { CreateTeamDto, UpdateTeamDto, AddTeamMemberDto } from './dto/team.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Teams')
@Controller('teams')
export class TeamsController {
  constructor(private readonly teamsService: TeamsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('coach', 'school_admin', 'federation_admin', 'system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new team' })
  @ApiResponse({ status: 201, description: 'Team successfully created' })
  create(@Body() dto: CreateTeamDto, @CurrentUser('id') userId: string) {
    return this.teamsService.create(dto, userId);
  }

  @Get()
  @ApiOperation({ summary: 'List all teams' })
  @ApiQuery({ name: 'sportId', required: false })
  @ApiQuery({ name: 'schoolId', required: false })
  @ApiQuery({ name: 'academyId', required: false })
  @ApiQuery({ name: 'coachId', required: false })
  @ApiQuery({ name: 'search', required: false })
  findAll(
    @Query() pagination: PaginationDto,
    @Query('sportId') sportId?: string,
    @Query('schoolId') schoolId?: string,
    @Query('academyId') academyId?: string,
    @Query('coachId') coachId?: string,
    @Query('search') search?: string,
  ) {
    return this.teamsService.findAll(pagination, { sportId, schoolId, academyId, coachId, search });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a team by ID, including its roster' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.teamsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('coach', 'school_admin', 'federation_admin', 'system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update team details' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateTeamDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.teamsService.update(id, dto, userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('school_admin', 'federation_admin', 'system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a team (soft delete)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.teamsService.remove(id);
  }

  // --- Advanced Roster Logic ---

  @Post(':id/members')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('coach', 'school_admin', 'federation_admin', 'system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add an athlete to the team' })
  addMember(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AddTeamMemberDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.teamsService.addMember(id, dto, userId);
  }

  @Delete(':id/members/:athleteId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('coach', 'school_admin', 'federation_admin', 'system_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove an athlete from the team' })
  removeMember(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('athleteId', ParseUUIDPipe) athleteId: string,
  ) {
    return this.teamsService.removeMember(id, athleteId);
  }
}

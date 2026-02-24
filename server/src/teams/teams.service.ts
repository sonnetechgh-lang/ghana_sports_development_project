import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTeamDto, UpdateTeamDto, AddTeamMemberDto } from './dto/team.dto';
import { PaginationDto, PaginatedResult } from '../common/dto/pagination.dto';
import { Team, TeamMember } from '@prisma/client';

@Injectable()
export class TeamsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateTeamDto, userId: string): Promise<Team> {
    return this.prisma.team.create({
      data: {
        ...dto,
        createdBy: userId,
      },
      include: {
        sport: true,
        school: true,
        academy: true,
        coach: { include: { user: true } }
      }
    });
  }

  async findAll(pagination: PaginationDto, filters: any): Promise<PaginatedResult<Team>> {
    const { skip, limit, sortBy, sortOrder } = pagination;
    const { sportId, schoolId, academyId, coachId, search } = filters;

    const where: any = { deletedAt: null };
    if (sportId) where.sportId = sportId;
    if (schoolId) where.schoolId = schoolId;
    if (academyId) where.academyId = academyId;
    if (coachId) where.coachId = coachId;
    if (search) where.name = { contains: search, mode: 'insensitive' };

    const [data, total] = await Promise.all([
      this.prisma.team.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy ? { [sortBy]: sortOrder } : { createdAt: 'desc' },
        include: {
          sport: { select: { id: true, name: true } },
          school: { select: { id: true, name: true } },
          academy: { select: { id: true, name: true } },
          coach: { select: { id: true, user: { select: { fullName: true } } } },
          _count: { select: { members: true } }
        }
      }),
      this.prisma.team.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page: pagination.page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string): Promise<Team> {
    const team = await this.prisma.team.findUnique({
      where: { id },
      include: {
        sport: true,
        school: true,
        academy: true,
        coach: { select: { id: true, user: { select: { fullName: true } } } },
        members: {
          where: { deletedAt: null },
          include: {
            athlete: {
              include: { user: { select: { fullName: true } } }
            }
          }
        },
      }
    });

    if (!team || team.deletedAt) {
      throw new NotFoundException(`Team with ID ${id} not found`);
    }

    return team;
  }

  async update(id: string, dto: UpdateTeamDto, userId: string): Promise<Team> {
    await this.findOne(id); // verify exists

    return this.prisma.team.update({
      where: { id },
      data: {
        ...dto,
        updatedBy: userId,
      },
    });
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id); // verify exists
    const deletedAt = new Date();
    await this.prisma.team.update({
      where: { id },
      data: { deletedAt }
    });
  }

  // --- Team Members ---

  async addMember(teamId: string, dto: AddTeamMemberDto, userId: string): Promise<TeamMember> {
    await this.findOne(teamId); // Ensure team exists

    // Verify athlete exists
    const athlete = await this.prisma.athlete.findUnique({
      where: { id: dto.athleteId, deletedAt: null }
    });
    if (!athlete) throw new NotFoundException('Athlete not found');

    // Check if already a member
    const existing = await this.prisma.teamMember.findUnique({
      where: {
        teamId_athleteId: {
          teamId,
          athleteId: dto.athleteId
        }
      }
    });

    if (existing) {
      if (!existing.deletedAt) {
        throw new ConflictException('Athlete is already a member of this team');
      }
      // Reactivate logically deleted membership
      return this.prisma.teamMember.update({
        where: { id: existing.id },
        data: {
          deletedAt: null,
          updatedBy: userId
        }
      });
    }

    return this.prisma.teamMember.create({
      data: {
        teamId,
        athleteId: dto.athleteId,
        createdBy: userId
      }
    });
  }

  async removeMember(teamId: string, athleteId: string): Promise<void> {
    const member = await this.prisma.teamMember.findUnique({
      where: {
        teamId_athleteId: {
          teamId,
          athleteId
        }
      }
    });

    if (!member || member.deletedAt) {
      throw new NotFoundException('Team member not found');
    }

    await this.prisma.teamMember.update({
      where: { id: member.id },
      data: { deletedAt: new Date() }
    });
  }
}

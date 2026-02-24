import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAcademyDto, UpdateAcademyDto } from './dto/academy.dto';
import { PaginationDto, PaginatedResult } from '../common/dto/pagination.dto';
import { Academy } from '@prisma/client';

@Injectable()
export class AcademiesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateAcademyDto, userId: string): Promise<Academy> {
    return this.prisma.academy.create({
      data: {
        ...dto,
        createdBy: userId,
      },
      include: {
        sport: true
      }
    });
  }

  async findAll(pagination: PaginationDto, filters: any): Promise<PaginatedResult<Academy>> {
    const { skip, limit, sortBy, sortOrder } = pagination;
    const { region, search, sportId, status } = filters;

    const where: any = { deletedAt: null };
    if (region) where.region = region;
    if (sportId) where.sportId = sportId;
    if (status) where.verificationStatus = status;
    if (search) where.name = { contains: search, mode: 'insensitive' };

    const [data, total] = await Promise.all([
      this.prisma.academy.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy ? { [sortBy]: sortOrder } : { createdAt: 'desc' },
        include: {
          sport: { select: { id: true, name: true } }
        }
      }),
      this.prisma.academy.count({ where }),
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

  async findOne(id: string): Promise<Academy> {
    const academy = await this.prisma.academy.findUnique({
      where: { id },
      include: {
        sport: true,
        teams: true,
        coaches: { select: { id: true, user: { select: { fullName: true } } } }
      }
    });

    if (!academy || academy.deletedAt) {
      throw new NotFoundException(`Academy with ID ${id} not found`);
    }

    return academy;
  }

  async update(id: string, dto: UpdateAcademyDto, userId: string): Promise<Academy> {
    await this.findOne(id); // verify exists

    return this.prisma.academy.update({
      where: { id },
      data: {
        ...dto,
        updatedBy: userId,
      },
      include: {
        sport: true
      }
    });
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id); // verify exists
    const deletedAt = new Date();
    await this.prisma.academy.update({
      where: { id },
      data: { deletedAt }
    });
  }
}

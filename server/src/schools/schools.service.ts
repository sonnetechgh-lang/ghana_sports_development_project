import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSchoolDto, UpdateSchoolDto } from './dto/school.dto';
import { PaginationDto, PaginatedResult } from '../common/dto/pagination.dto';
import { School } from '@prisma/client';

@Injectable()
export class SchoolsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateSchoolDto, userId: string): Promise<School> {
    return this.prisma.school.create({
      data: {
        ...dto,
        createdBy: userId,
      }
    });
  }

  async findAll(pagination: PaginationDto, filters: any): Promise<PaginatedResult<School>> {
    const { skip, limit, sortBy, sortOrder } = pagination;
    const { region, search } = filters;

    const where: any = { deletedAt: null };
    if (region) where.region = region;
    if (search) where.name = { contains: search, mode: 'insensitive' };

    const [data, total] = await Promise.all([
      this.prisma.school.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy ? { [sortBy]: sortOrder } : { createdAt: 'desc' },
      }),
      this.prisma.school.count({ where }),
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

  async findOne(id: string): Promise<School> {
    const school = await this.prisma.school.findUnique({
      where: { id },
      include: {
        teams: true
      }
    });

    if (!school || school.deletedAt) {
      throw new NotFoundException(`School with ID ${id} not found`);
    }

    return school;
  }

  async update(id: string, dto: UpdateSchoolDto, userId: string): Promise<School> {
    await this.findOne(id); // verify exists

    return this.prisma.school.update({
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
    await this.prisma.school.update({
      where: { id },
      data: { deletedAt }
    });
  }
}

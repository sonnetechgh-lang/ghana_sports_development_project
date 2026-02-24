import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSportDto, UpdateSportDto } from './dto/sport.dto';
import { PaginationDto, PaginatedResult } from '../common/dto/pagination.dto';
import { Sport } from '@prisma/client';

@Injectable()
export class SportsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateSportDto, userId: string): Promise<Sport> {
    return this.prisma.sport.create({
      data: {
        ...dto,
        createdBy: userId,
      },
    });
  }

  async findAll(pagination: PaginationDto): Promise<PaginatedResult<Sport>> {
    const { skip, limit, sortBy, sortOrder } = pagination;

    const [data, total] = await Promise.all([
      this.prisma.sport.findMany({
        skip,
        take: limit,
        orderBy: sortBy
          ? { [sortBy]: sortOrder }
          : { name: 'asc' },
      }),
      this.prisma.sport.count(),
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

  async findOne(id: string): Promise<Sport> {
    const sport = await this.prisma.sport.findUnique({
      where: { id },
    });

    if (!sport) {
      throw new NotFoundException(`Sport with ID ${id} not found`);
    }

    return sport;
  }

  async update(id: string, dto: UpdateSportDto, userId: string): Promise<Sport> {
    await this.findOne(id); // verify exists

    return this.prisma.sport.update({
      where: { id },
      data: {
        ...dto,
        updatedBy: userId,
      },
    });
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id); // verify exists
    await this.prisma.sport.delete({ where: { id } }); // soft delete via middleware
  }
}

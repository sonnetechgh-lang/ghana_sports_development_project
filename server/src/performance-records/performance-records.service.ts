import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePerformanceRecordDto, UpdatePerformanceRecordDto } from './dto/performance-record.dto';
import { PaginationDto, PaginatedResult } from '../common/dto/pagination.dto';
import { PerformanceRecord } from '@prisma/client';

@Injectable()
export class PerformanceRecordsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePerformanceRecordDto, userId: string): Promise<PerformanceRecord> {
    return this.prisma.performanceRecord.create({
      data: {
        ...dto,
        recordedBy: userId,
        createdBy: userId,
      },
      include: {
        athlete: { select: { id: true, user: { select: { fullName: true } } } },
        competition: { select: { id: true, name: true } },
      }
    });
  }

  async findAll(pagination: PaginationDto, filters: any): Promise<PaginatedResult<PerformanceRecord>> {
    const { skip, limit, sortBy, sortOrder } = pagination;
    const { athleteId, competitionId, metricName } = filters;

    const where: any = { deletedAt: null };
    if (athleteId) where.athleteId = athleteId;
    if (competitionId) where.competitionId = competitionId;
    if (metricName) where.metricName = { contains: metricName, mode: 'insensitive' };

    const [data, total] = await Promise.all([
      this.prisma.performanceRecord.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy ? { [sortBy]: sortOrder } : { createdAt: 'desc' },
        include: {
          athlete: { select: { id: true, user: { select: { fullName: true } } } },
          competition: { select: { id: true, name: true, date: true } },
          recorder: { select: { id: true, fullName: true } }
        }
      }),
      this.prisma.performanceRecord.count({ where }),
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

  async findOne(id: string): Promise<PerformanceRecord> {
    const record = await this.prisma.performanceRecord.findUnique({
      where: { id },
      include: {
        athlete: { select: { id: true, user: { select: { fullName: true, email: true } } } },
        competition: true,
        recorder: { select: { id: true, fullName: true, role: true } }
      }
    });

    if (!record || record.deletedAt) {
      throw new NotFoundException(`Performance record with ID ${id} not found`);
    }

    return record;
  }

  async update(id: string, dto: UpdatePerformanceRecordDto, userId: string): Promise<PerformanceRecord> {
    await this.findOne(id); // verify exists

    return this.prisma.performanceRecord.update({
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
    await this.prisma.performanceRecord.update({
      where: { id },
      data: { deletedAt }
    });
  }
}

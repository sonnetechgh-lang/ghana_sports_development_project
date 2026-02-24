import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFacilityDto, UpdateFacilityDto } from './dto/facility.dto';
import { PaginationDto, PaginatedResult } from '../common/dto/pagination.dto';
import { Facility } from '@prisma/client';

@Injectable()
export class FacilitiesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateFacilityDto, userId: string): Promise<Facility> {
    return this.prisma.facility.create({
      data: {
        ...dto,
        createdBy: userId,
      },
      include: {
        sport: true,
      }
    });
  }

  async findAll(pagination: PaginationDto, filters: any): Promise<PaginatedResult<Facility>> {
    const { skip, limit, sortBy, sortOrder } = pagination;
    const { sport, region, type, minRating } = filters;

    const where: any = { deletedAt: null };
    if (sport) where.sportId = sport;
    if (region) where.region = region;
    if (type) where.facilityType = type;
    if (minRating) where.conditionRating = { gte: parseInt(minRating) };

    const [data, total] = await Promise.all([
      this.prisma.facility.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy ? { [sortBy]: sortOrder } : { name: 'asc' },
        include: { sport: { select: { id: true, name: true } } }
      }),
      this.prisma.facility.count({ where }),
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

  async findNearby(lat: number, lng: number, radiusKm: number) {
    // PostGIS raw query for ST_DWithin
    // The geography column 'location' should be added via migration. 
    // If not, we will rely on calculating distance using lat/lng manually or just return PostGIS results.
    const radiusMeters = radiusKm * 1000;
    
    // As a robust alternative if PostGIS column is not yet mapped properly to Prisma,
    // we use a raw query and map the results to the Facility model:
    const facilities: any[] = await this.prisma.$queryRaw`
      SELECT f.*, 
        ST_Distance(
          ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326)::geography, 
          location
        ) as distance_meters
      FROM facilities f
      WHERE f.deleted_at IS NULL
        AND f.location IS NOT NULL
        AND ST_DWithin(
          ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326)::geography, 
          location, 
          ${radiusMeters}
        )
      ORDER BY distance_meters ASC
      LIMIT 100
    `;

    return facilities;
  }

  async findOne(id: string): Promise<Facility> {
    const facility = await this.prisma.facility.findUnique({
      where: { id },
      include: {
        sport: true,
      }
    });

    if (!facility || facility.deletedAt) {
      throw new NotFoundException(`Facility with ID ${id} not found`);
    }

    return facility;
  }

  async update(id: string, dto: UpdateFacilityDto, userId: string): Promise<Facility> {
    await this.findOne(id); // verify exists

    return this.prisma.facility.update({
      where: { id },
      data: {
        ...dto,
        updatedBy: userId,
      },
      include: { sport: true }
    });
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id); // verify exists
    const deletedAt = new Date();
    await this.prisma.facility.update({
      where: { id },
      data: { deletedAt } // soft delete
    });
  }
}

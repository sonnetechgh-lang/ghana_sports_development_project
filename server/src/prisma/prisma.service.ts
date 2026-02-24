import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient, Prisma } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);

  constructor() {
    super({
      log: [
        { emit: 'event', level: 'query' },
        { emit: 'stdout', level: 'info' },
        { emit: 'stdout', level: 'warn' },
        { emit: 'stdout', level: 'error' },
      ],
    });

    // Soft-delete middleware: filter out soft-deleted records on findMany/findFirst/findUnique
    this.$use(async (params: Prisma.MiddlewareParams, next) => {
      // Models with soft deletes
      const softDeleteModels = [
        'User',
        'Athlete',
        'Coach',
        'Sport',
        'School',
        'Academy',
        'Facility',
        'Competition',
        'Team',
        'TeamMember',
        'PerformanceRecord',
        'Sponsorship',
        'MediaAsset',
      ];

      if (params.model && softDeleteModels.includes(params.model)) {
        if (params.action === 'findMany' || params.action === 'findFirst') {
          // Add deletedAt filter
          if (!params.args) params.args = {};
          if (!params.args.where) params.args.where = {};
          if (params.args.where.deletedAt === undefined) {
            params.args.where.deletedAt = null;
          }
        }

        if (params.action === 'findUnique' || params.action === 'findUniqueOrThrow') {
          // Convert to findFirst to support deletedAt filter
          params.action = 'findFirst';
          if (!params.args) params.args = {};
          const where = params.args.where;
          if (where && where.deletedAt === undefined) {
            where.deletedAt = null;
          }
        }

        // Soft delete: convert delete to update
        if (params.action === 'delete') {
          params.action = 'update';
          if (!params.args) params.args = {};
          params.args.data = { deletedAt: new Date() };
        }

        if (params.action === 'deleteMany') {
          params.action = 'updateMany';
          if (!params.args) params.args = {};
          if (params.args.data) {
            params.args.data.deletedAt = new Date();
          } else {
            params.args.data = { deletedAt: new Date() };
          }
        }
      }

      return next(params);
    });
  }

  async onModuleInit() {
    await this.$connect();
    this.logger.log('Prisma connected to database');
  }

  async onModuleDestroy() {
    await this.$disconnect();
    this.logger.log('Prisma disconnected from database');
  }
}

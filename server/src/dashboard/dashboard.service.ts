import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async getOverviewStats() {
    const [
      totalAthletes,
      totalCoaches,
      totalTeams,
      totalFacilities,
      totalCompetitions,
      totalSponsorshipsObj,
    ] = await Promise.all([
      this.prisma.athlete.count({ where: { deletedAt: null } }),
      this.prisma.coach.count({ where: { deletedAt: null } }),
      this.prisma.team.count({ where: { deletedAt: null } }),
      this.prisma.facility.count({ where: { deletedAt: null } }),
      this.prisma.competition.count({ where: { deletedAt: null } }),
      this.prisma.sponsorship.aggregate({
        where: { deletedAt: null, status: { in: ['active', 'completed'] } },
        _sum: { amount: true },
      }),
    ]);

    // Athletes by Sport
    const athletesBySportRaw = await this.prisma.$queryRaw`
      SELECT s.name as "sport", COUNT(a.id)::int as "count"
      FROM athletes a
      JOIN sports s ON a.primary_sport_id = s.id
      WHERE a.deleted_at IS NULL
      GROUP BY s.name
      ORDER BY "count" DESC
      LIMIT 5
    `;

    // Facilities by condition
    const facilitiesByConditionRaw = await this.prisma.$queryRaw`
      SELECT condition_rating as "rating", COUNT(id)::int as "count"
      FROM facilities
      WHERE deleted_at IS NULL AND condition_rating IS NOT NULL
      GROUP BY condition_rating
      ORDER BY condition_rating DESC
    `;

    const recentCompetitions = await this.prisma.competition.findMany({
      where: { deletedAt: null },
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: { sport: { select: { name: true } } },
    });

    return {
      totals: {
        athletes: totalAthletes,
        coaches: totalCoaches,
        teams: totalTeams,
        facilities: totalFacilities,
        competitions: totalCompetitions,
        sponsorshipValue: Number(totalSponsorshipsObj._sum.amount || 0),
      },
      charts: {
        athletesBySport: athletesBySportRaw,
        facilitiesByCondition: facilitiesByConditionRaw,
      },
      recentCompetitions,
    };
  }
}

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { SportsModule } from './sports/sports.module';
import { AthletesModule } from './athletes/athletes.module';
import { FacilitiesModule } from './facilities/facilities.module';
import { CompetitionsModule } from './competitions/competitions.module';
import { CoachesModule } from './coaches/coaches.module';
import { SchoolsModule } from './schools/schools.module';
import { AcademiesModule } from './academies/academies.module';
import { SponsorshipsModule } from './sponsorships/sponsorships.module';
import { MediaAssetsModule } from './media-assets/media-assets.module';
import { UsersModule } from './users/users.module';
import { DashboardModule } from './dashboard/dashboard.module';

@Module({
  imports: [
    // Config
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Rate limiting
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 100,
      },
    ]),

    // Serve static files
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }),

    // Core modules
    PrismaModule,
    AuthModule,
    SportsModule,
    AthletesModule,
    FacilitiesModule,
    CompetitionsModule,
    CoachesModule,
    SchoolsModule,
    AcademiesModule,
    SponsorshipsModule,
    MediaAssetsModule,
    UsersModule,
    DashboardModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}

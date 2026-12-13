import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { ProjectsModule } from './modules/projects/projects.module';
import { ArticlesModule } from './modules/articles/articles.module';
import { ContactModule } from './modules/contact/contact.module';
import { ScoresModule } from './modules/scores/scores.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../../.env']
    }),
    DatabaseModule,
    ProjectsModule,
    ArticlesModule,
    ContactModule,
    ScoresModule,
    HealthModule
  ]
})
export class AppModule {}

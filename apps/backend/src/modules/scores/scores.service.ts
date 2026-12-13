import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { SubmitScoreDto } from './dto/submit-score.dto';
import { DinoScoreRecord } from '@lego/shared';

@Injectable()
export class ScoresService {
  constructor(private readonly prisma: PrismaService) {}

  async getHighScore(): Promise<DinoScoreRecord> {
    const highest = await this.prisma.dinoScore.findFirst({
      orderBy: { score: 'desc' }
    });

    if (!highest) {
      return {
        id: 'default',
        playerName: 'LEGO Champion',
        score: 980,
        createdAt: new Date().toISOString()
      };
    }

    return {
      id: highest.id,
      playerName: highest.playerName,
      score: highest.score,
      createdAt: highest.createdAt.toISOString()
    };
  }

  async submitScore(dto: SubmitScoreDto): Promise<{ isNewHighScore: boolean; record: DinoScoreRecord }> {
    const currentHigh = await this.getHighScore();
    const isNewHighScore = dto.score > currentHigh.score;

    const record = await this.prisma.dinoScore.create({
      data: {
        playerName: dto.playerName || 'Anonymous Runner',
        score: dto.score
      }
    });

    return {
      isNewHighScore,
      record: {
        id: record.id,
        playerName: record.playerName,
        score: record.score,
        createdAt: record.createdAt.toISOString()
      }
    };
  }

  async getLeaderboard(limit = 10): Promise<DinoScoreRecord[]> {
    const scores = await this.prisma.dinoScore.findMany({
      orderBy: { score: 'desc' },
      take: limit
    });

    return scores.map(s => ({
      id: s.id,
      playerName: s.playerName,
      score: s.score,
      createdAt: s.createdAt.toISOString()
    }));
  }
}

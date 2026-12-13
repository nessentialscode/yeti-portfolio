import { Body, Controller, Get, Post, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { ScoresService } from './scores.service';
import { SubmitScoreDto } from './dto/submit-score.dto';
import { DinoScoreRecord } from '@lego/shared';

@Controller('scores')
export class ScoresController {
  constructor(private readonly scoresService: ScoresService) {}

  @Get('high')
  async getHighScore(): Promise<DinoScoreRecord> {
    return this.scoresService.getHighScore();
  }

  @Get('leaderboard')
  async getLeaderboard(@Query('limit') limit?: string): Promise<DinoScoreRecord[]> {
    const numLimit = limit ? parseInt(limit, 10) : 10;
    return this.scoresService.getLeaderboard(isNaN(numLimit) ? 10 : numLimit);
  }

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }))
  async submitScore(
    @Body() dto: SubmitScoreDto
  ): Promise<{ isNewHighScore: boolean; record: DinoScoreRecord }> {
    return this.scoresService.submitScore(dto);
  }
}

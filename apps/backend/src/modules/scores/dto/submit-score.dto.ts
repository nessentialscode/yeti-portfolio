import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { DinoScoreDto } from '@lego/shared';

export class SubmitScoreDto implements DinoScoreDto {
  @IsString()
  @IsOptional()
  playerName?: string;

  @IsInt()
  @Min(0)
  @Max(999999)
  score: number;
}

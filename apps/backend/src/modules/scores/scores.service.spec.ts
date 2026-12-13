import { ScoresService } from './scores.service';

describe('ScoresService', () => {
  let service: ScoresService;

  let currentHighScore = {
    id: 'score-1',
    playerName: 'LEGO Champion',
    score: 980,
    createdAt: new Date()
  };

  const mockPrisma = {
    dinoScore: {
      findFirst: jest.fn().mockImplementation(() => Promise.resolve(currentHighScore)),
      findMany: jest.fn().mockImplementation(() => Promise.resolve([currentHighScore])),
      create: jest.fn().mockImplementation(({ data }) => {
        const created = {
          id: 'score-new',
          playerName: data.playerName,
          score: data.score,
          createdAt: new Date()
        };
        if (data.score > currentHighScore.score) {
          currentHighScore = created;
        }
        return Promise.resolve(created);
      })
    }
  };

  beforeEach(() => {
    service = new ScoresService(mockPrisma as any);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return the current high score', async () => {
    const high = await service.getHighScore();
    expect(high.score).toBe(980);
    expect(high.playerName).toBe('LEGO Champion');
  });

  it('should record a new high score when higher', async () => {
    const result = await service.submitScore({
      playerName: 'Speed Runner',
      score: 1250
    });
    expect(result.isNewHighScore).toBe(true);
    expect(result.record.score).toBe(1250);
  });
});

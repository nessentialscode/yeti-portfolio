import { ArticlesService } from './articles.service';

describe('ArticlesService', () => {
  let service: ArticlesService;

  const mockArticles = [
    {
      id: 'test-article-1',
      index: '01',
      date: '2024',
      category: 'RESEARCH PAPER',
      categoryKey: 'research-paper',
      readTime: '10 MIN READ',
      language: 'English',
      title: 'Test Research Paper',
      excerpt: 'Sample excerpt here.',
      content: '<p>Sample content</p>'
    },
    {
      id: 'test-poem-1',
      index: '02',
      date: '2023',
      category: 'POEM',
      categoryKey: 'poem',
      readTime: '2 MIN READ',
      language: 'English',
      title: 'Test Verse',
      excerpt: 'Sample poem excerpt.',
      content: '<p>Verse line</p>'
    }
  ];

  const mockPrisma = {
    article: {
      findMany: jest.fn().mockImplementation((args) => {
        if (args?.where?.categoryKey) {
          return Promise.resolve(mockArticles.filter(a => a.categoryKey === args.where.categoryKey));
        }
        if (args?.select?.categoryKey) {
          return Promise.resolve(mockArticles.map(a => ({ categoryKey: a.categoryKey })));
        }
        return Promise.resolve(mockArticles);
      }),
      findUnique: jest.fn().mockImplementation(({ where }) => {
        const found = mockArticles.find(a => a.id === where.id);
        return Promise.resolve(found || null);
      })
    }
  };

  beforeEach(() => {
    service = new ArticlesService(mockPrisma as any);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all articles', async () => {
    const result = await service.findAll();
    expect(result).toHaveLength(2);
  });

  it('should filter articles by category', async () => {
    const result = await service.findAll('poem');
    expect(result).toHaveLength(1);
    expect(result[0].categoryKey).toBe('poem');
  });

  it('should return category counts', async () => {
    const counts = await service.getCategoryCounts();
    expect(counts.all).toBe(2);
    expect(counts['research-paper']).toBe(1);
    expect(counts.poem).toBe(1);
    expect(counts.essay).toBe(0);
  });
});

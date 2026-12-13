import { ProjectsService } from './projects.service';

describe('ProjectsService', () => {
  let service: ProjectsService;

  const mockProjects = [
    {
      id: 'dento-care',
      num: '01',
      name: 'dento-care',
      title: 'Dento Care Dental Clinic',
      category: 'HEALTHCARE & DENTAL CLINIC',
      liveUrl: 'https://www.dentocareofficial.com',
      displayUrl: 'https://www.dentocareofficial.com',
      githubUrl: 'https://github.com/nessentialscode/dento-care.git',
      mobileImg: '/assets/projects/dentocare_mobile.jpg',
      desktopImg: '/assets/projects/dentocare_desktop.png',
      tags: JSON.stringify(['HEALTHCARE', 'DENTAL CLINIC']),
      description: 'Comprehensive dental clinic web platform.'
    }
  ];

  const mockPrisma = {
    project: {
      findMany: jest.fn().mockResolvedValue(mockProjects),
      findUnique: jest.fn().mockImplementation(({ where }) => {
        const found = mockProjects.find(p => p.id === where.id);
        return Promise.resolve(found || null);
      })
    }
  };

  beforeEach(() => {
    service = new ProjectsService(mockPrisma as any);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all projects with parsed tags', async () => {
    const result = await service.findAll();
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('dento-care');
    expect(Array.isArray(result[0].tags)).toBe(true);
    expect(result[0].tags).toContain('HEALTHCARE');
  });

  it('should return a single project by id', async () => {
    const result = await service.findOne('dento-care');
    expect(result.id).toBe('dento-care');
    expect(result.title).toBe('Dento Care Dental Clinic');
  });
});

import { ContactService } from './contact.service';

describe('ContactService', () => {
  let service: ContactService;

  const mockDate = new Date();
  const mockMessages = [
    {
      id: 'msg-1',
      name: 'John Doe',
      email: 'john@example.com',
      subject: 'Inquiry',
      message: 'Hello, looking forward to connecting!',
      createdAt: mockDate
    }
  ];

  const mockPrisma = {
    contactMessage: {
      create: jest.fn().mockImplementation(({ data }) => {
        return Promise.resolve({
          id: 'new-id',
          ...data,
          createdAt: mockDate
        });
      }),
      findMany: jest.fn().mockResolvedValue(mockMessages)
    }
  };

  beforeEach(() => {
    service = new ContactService(mockPrisma as any);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a contact message', async () => {
    const dto = {
      name: 'Jane Smith',
      email: 'jane@example.com',
      subject: 'Project inquiry',
      message: 'Great work on the portfolio!'
    };

    const result = await service.create(dto);
    expect(result.id).toBe('new-id');
    expect(result.name).toBe('Jane Smith');
    expect(result.email).toBe('jane@example.com');
    expect(result.createdAt).toBe(mockDate.toISOString());
  });

  it('should find all messages', async () => {
    const list = await service.findAll();
    expect(list).toHaveLength(1);
    expect(list[0].id).toBe('msg-1');
  });
});

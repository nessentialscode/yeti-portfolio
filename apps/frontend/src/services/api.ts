import {
  ProjectItem,
  ArticleItem,
  ContactMessageDto,
  ContactMessage,
  DinoScoreDto,
  DinoScoreRecord,
  ApiResponse
} from '@lego/shared';

const BASE_URL = import.meta.env.VITE_API_URL || '/api';

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${BASE_URL.replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers
    },
    ...options
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    const errorMessage = errorBody?.error?.message || errorBody?.message || `HTTP ${response.status}`;
    throw new Error(errorMessage);
  }

  const json: ApiResponse<T> = await response.json();
  return json.data;
}

export const api = {
  // Projects
  async getProjects(): Promise<ProjectItem[]> {
    return request<ProjectItem[]>('projects');
  },

  async getProject(id: string): Promise<ProjectItem> {
    return request<ProjectItem>(`projects/${id}`);
  },

  // Articles
  async getArticles(category?: string, search?: string): Promise<ArticleItem[]> {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.append('category', category);
    if (search && search.trim()) params.append('search', search.trim());
    const query = params.toString() ? `?${params.toString()}` : '';
    return request<ArticleItem[]>(`articles${query}`);
  },

  async getArticle(id: string): Promise<ArticleItem> {
    return request<ArticleItem>(`articles/${id}`);
  },

  async getArticleCounts(): Promise<Record<string, number>> {
    return request<Record<string, number>>('articles/categories/counts');
  },

  // Contact
  async submitContact(data: ContactMessageDto): Promise<ContactMessage> {
    return request<ContactMessage>('contact', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },

  // Scores (Dino Game)
  async getHighScore(): Promise<DinoScoreRecord> {
    return request<DinoScoreRecord>('scores/high');
  },

  async submitScore(data: DinoScoreDto): Promise<{ isNewHighScore: boolean; record: DinoScoreRecord }> {
    return request<{ isNewHighScore: boolean; record: DinoScoreRecord }>('scores', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }
};

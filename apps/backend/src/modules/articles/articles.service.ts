import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { ArticleItem } from '@lego/shared';

@Injectable()
export class ArticlesService {
  constructor(private readonly prisma: PrismaService) {}

  private mapArticle(a: any): ArticleItem {
    return {
      id: a.id,
      index: a.index,
      date: a.date,
      category: a.category,
      categoryKey: a.categoryKey as any,
      readTime: a.readTime,
      language: a.language as 'Arabic' | 'English',
      pageCount: a.pageCount || undefined,
      pdf: a.pdf || undefined,
      title: a.title,
      titleHtml: a.titleHtml || undefined,
      titleEn: a.titleEn || undefined,
      excerpt: a.excerpt,
      content: a.content
    };
  }

  async findAll(category?: string, search?: string): Promise<ArticleItem[]> {
    const where: any = {};

    if (category && category !== 'all') {
      where.categoryKey = category;
    }

    if (search && search.trim()) {
      const q = search.trim();
      where.OR = [
        { title: { contains: q } },
        { excerpt: { contains: q } },
        { content: { contains: q } }
      ];
    }

    const articles = await this.prisma.article.findMany({
      where,
      orderBy: { index: 'asc' }
    });

    return articles.map(a => this.mapArticle(a));
  }

  async findOne(id: string): Promise<ArticleItem> {
    const article = await this.prisma.article.findUnique({
      where: { id }
    });
    if (!article) {
      throw new NotFoundException(`Article with ID "${id}" not found.`);
    }
    return this.mapArticle(article);
  }

  async getCategoryCounts(): Promise<Record<string, number>> {
    const articles = await this.prisma.article.findMany({
      select: { categoryKey: true }
    });

    const counts: Record<string, number> = {
      all: articles.length,
      'research-paper': 0,
      feature: 0,
      essay: 0,
      'short-story': 0,
      poem: 0
    };

    articles.forEach(a => {
      if (counts[a.categoryKey] !== undefined) {
        counts[a.categoryKey]++;
      }
    });

    return counts;
  }
}

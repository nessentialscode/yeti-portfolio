import { Controller, Get, Param, Query } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { ArticleItem } from '@lego/shared';

@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Get()
  async getAll(
    @Query('category') category?: string,
    @Query('search') search?: string
  ): Promise<ArticleItem[]> {
    return this.articlesService.findAll(category, search);
  }

  @Get('categories/counts')
  async getCounts(): Promise<Record<string, number>> {
    return this.articlesService.getCategoryCounts();
  }

  @Get(':id')
  async getOne(@Param('id') id: string): Promise<ArticleItem> {
    return this.articlesService.findOne(id);
  }
}

import { Controller, Get, Param } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { ProjectItem } from '@lego/shared';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  async getAll(): Promise<ProjectItem[]> {
    return this.projectsService.findAll();
  }

  @Get(':id')
  async getOne(@Param('id') id: string): Promise<ProjectItem> {
    return this.projectsService.findOne(id);
  }
}

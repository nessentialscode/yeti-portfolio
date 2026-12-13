import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { ProjectItem } from '@lego/shared';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  private mapProject(p: any): ProjectItem {
    return {
      id: p.id,
      num: p.num,
      name: p.name,
      title: p.title,
      category: p.category,
      liveUrl: p.liveUrl,
      displayUrl: p.displayUrl,
      githubUrl: p.githubUrl,
      mobileImg: p.mobileImg,
      desktopImg: p.desktopImg,
      desktopFullImg: p.desktopFullImg || undefined,
      tags: p.tags ? JSON.parse(p.tags) : [],
      colorBox: p.colorBox || undefined,
      description: p.description,
      problem: p.problem || undefined,
      solution: p.solution || undefined,
      architecture: p.architecture ? JSON.parse(p.architecture) : undefined
    };
  }

  async findAll(): Promise<ProjectItem[]> {
    const projects = await this.prisma.project.findMany({
      orderBy: { num: 'asc' }
    });
    return projects.map(p => this.mapProject(p));
  }

  async findOne(id: string): Promise<ProjectItem> {
    const project = await this.prisma.project.findUnique({
      where: { id }
    });
    if (!project) {
      throw new NotFoundException(`Project with ID "${id}" not found.`);
    }
    return this.mapProject(project);
  }
}

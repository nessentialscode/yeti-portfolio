import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateContactDto } from './dto/create-contact.dto';
import { ContactMessage } from '@lego/shared';

@Injectable()
export class ContactService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateContactDto): Promise<ContactMessage> {
    const record = await this.prisma.contactMessage.create({
      data: {
        name: dto.name,
        email: dto.email,
        subject: dto.subject || null,
        message: dto.message
      }
    });

    return {
      id: record.id,
      name: record.name,
      email: record.email,
      subject: record.subject || undefined,
      message: record.message,
      createdAt: record.createdAt.toISOString()
    };
  }

  async findAll(): Promise<ContactMessage[]> {
    const messages = await this.prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return messages.map(m => ({
      id: m.id,
      name: m.name,
      email: m.email,
      subject: m.subject || undefined,
      message: m.message,
      createdAt: m.createdAt.toISOString()
    }));
  }
}

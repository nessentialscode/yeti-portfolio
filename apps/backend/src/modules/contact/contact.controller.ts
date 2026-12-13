import { Body, Controller, Get, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { ContactService } from './contact.service';
import { CreateContactDto } from './dto/create-contact.dto';
import { ContactMessage } from '@lego/shared';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }))
  async submitMessage(@Body() dto: CreateContactDto): Promise<ContactMessage> {
    return this.contactService.create(dto);
  }

  @Get()
  async getMessages(): Promise<ContactMessage[]> {
    return this.contactService.findAll();
  }
}

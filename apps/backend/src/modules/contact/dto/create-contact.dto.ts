import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { ContactMessageDto } from '@lego/shared';

export class CreateContactDto implements ContactMessageDto {
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  @MaxLength(100)
  name: string;

  @IsEmail({}, { message: 'A valid email address is required' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  @IsString()
  @IsOptional()
  @MaxLength(150)
  subject?: string;

  @IsString()
  @IsNotEmpty({ message: 'Message content is required' })
  @MaxLength(2000)
  message: string;
}

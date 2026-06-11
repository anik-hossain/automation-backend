import {
    IsEmail,
    IsOptional,
    IsString,
    MinLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateInquiryDto {
    @ApiProperty({
        example: 'Anik Hossain',
        description: 'Full name of the client',
    })
    @IsString()
    @MinLength(2)
    name: string;

    @ApiProperty({
        example: 'anik@example.com',
        description: 'Email address of the client',
    })
    @IsEmail()
    email: string;

    @ApiPropertyOptional({
        example: '+8801712345678',
        description: 'Phone number of the client (optional)',
    })
    @IsOptional()
    @IsString()
    phone?: string;

    @ApiPropertyOptional({
        example: 'ABC Ltd',
        description: 'Company name (optional)',
    })
    @IsOptional()
    @IsString()
    company?: string;

    @ApiPropertyOptional({
        example: '$5,000 - $10,000',
        description: 'Project budget range (optional)',
    })
    @IsOptional()
    @IsString()
    budget?: string;

    @ApiPropertyOptional({
        example: 'Business Process Automation',
        description: 'Type of project (optional)',
    })
    @IsOptional()
    @IsString()
    projectType?: string;

    @ApiProperty({
        example: 'We want to automate our lead management workflow. Every time a lead comes from Facebook, it should be saved to our database, and a WhatsApp message should be sent to the sales team with the lead details.',
        description: 'Detailed project requirements',
    })
    @IsString()
    @MinLength(10)
    requirements: string;
}

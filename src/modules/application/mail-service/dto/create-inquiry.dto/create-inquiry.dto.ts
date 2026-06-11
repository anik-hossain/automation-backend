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
        example: '$1000 - $3000',
        description: 'Project budget range (optional)',
    })
    @IsOptional()
    @IsString()
    budget?: string;

    @ApiPropertyOptional({
        example: 'Web Application / Mobile App',
        description: 'Type of project (optional)',
    })
    @IsOptional()
    @IsString()
    projectType?: string;

    @ApiProperty({
        example:
            'I want a full-stack web application with admin dashboard and payment integration.',
        description: 'Detailed project requirements',
    })
    @IsString()
    @MinLength(10)
    requirements: string;
}

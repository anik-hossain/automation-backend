import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateInquiryDto {
    @IsString()
    @MinLength(2)
    name: string;

    @IsEmail()
    email: string;

    @IsOptional()
    @IsString()
    company?: string;

    @IsOptional()
    @IsString()
    budget?: string;

    @IsOptional()
    @IsString()
    projectType?: string;

    @IsString()
    @MinLength(10)
    requirements: string;
}

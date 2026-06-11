import { Controller, Body, Post } from '@nestjs/common';
import { MailService } from './mail-service.service';
import { CreateInquiryDto } from './dto/create-inquiry.dto/create-inquiry.dto';

@Controller('u/mail-service')
export class MailServiceController {
    constructor(
        private readonly mailService: MailService
    ) { }


    // Send Email Route
    @Post('send')
    async sendEmail(@Body() body: CreateInquiryDto) {
        return this.mailService.sendInquiryMail(body);
    }
}

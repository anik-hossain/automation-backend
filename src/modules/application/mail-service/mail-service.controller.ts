import { Controller, Body, Post } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { CreateInquiryDto } from './dto/create-inquiry.dto/create-inquiry.dto';
import { MailQueue } from './mail.queue';
import { ResponseHelper } from 'src/modules/common/response/response.helper';

@Controller('u/mail-service')
export class MailServiceController {
    constructor(private readonly mailQueue: MailQueue) { }


    @Post('send')
    @Throttle({ default: { limit: 3, ttl: 60000 } })
    async sendEmail(@Body() body: CreateInquiryDto) {
        await this.mailQueue.sendInquiry(body);

        return ResponseHelper.success(
            'Inquiry received. Email will be sent shortly.',
            null,
        );
    }
}

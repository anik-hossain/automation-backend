import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { CreateInquiryDto } from './dto/create-inquiry.dto/create-inquiry.dto';

@Injectable()
export class MailQueue {
    constructor(@InjectQueue('mail') private readonly queue: Queue) { }

    async sendInquiry(data: CreateInquiryDto) {
        await this.queue.add('send-inquiry', data, {
            attempts: 3,
            backoff: {
                type: 'exponential',
                delay: 5000,
            },
        });
    }
}
import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { MailService } from './mail-service.service';
import { logMailFailure } from './mail-failure.log';

@Processor('mail')
export class MailProcessor extends WorkerHost {
    constructor(private readonly mailService: MailService) {
        super();
    }

    async process(job: Job<any>) {
        try {
            if (job.name === 'send-inquiry') {
                await this.mailService.sendInquiryMail(job.data);
            }
        } catch (error) {
            logMailFailure(job, error);
            throw error;
        }
    }
}

import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';

const logger = new Logger('MailProcessor');

export function logMailFailure(job: Job, error: any) {
    logger.error('MAIL FAILURE', {
        jobId: job.id,
        name: job.name,
        data: job.data,
        error: error?.message || error,
        time: new Date().toISOString(),
    });
}

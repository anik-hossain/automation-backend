import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';

import { MailServiceController } from './mail-service.controller';
import { MailService } from './mail-service.service';
import { MailQueue } from './mail.queue';
import { MailProcessor } from './mail.processor';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'mail',
    }),
  ],
  controllers: [MailServiceController],
  providers: [
    MailService,
    MailQueue,
    MailProcessor,
  ],
  exports: [MailQueue],
})
export class MailServiceModule { }

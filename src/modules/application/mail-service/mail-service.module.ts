import { Module } from '@nestjs/common';
import { MailServiceController } from './mail-service.controller';
import { MailService } from './mail-service.service';

@Module({
  controllers: [MailServiceController],
  providers: [MailService]
})
export class MailServiceModule { }

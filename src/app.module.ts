import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AdminModule } from './modules/admin/admin.module';
import { ApplicationModule } from './modules/application/application.module';

@Module({
  imports: [AdminModule, ApplicationModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { StatusModule } from './status.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/status-db'),
    StatusModule,
  ],
})
export class AppModule {}
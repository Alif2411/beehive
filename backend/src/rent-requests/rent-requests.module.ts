import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RentRequest } from './rent-request.entity';
import { RentRequestsService } from './rent-requests.service';
import { RentRequestsController } from './rent-requests.controller';
import { PropertiesModule } from '../properties/properties.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([RentRequest]),
        PropertiesModule,
    ],
    providers: [RentRequestsService],
    controllers: [RentRequestsController],
    exports: [RentRequestsService, TypeOrmModule],
})
export class RentRequestsModule { }

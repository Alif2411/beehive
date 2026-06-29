import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Payment } from './payment.entity';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';
import { PropertiesModule } from '../properties/properties.module';
import { RentRequestsModule } from '../rent-requests/rent-requests.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Payment]),
        PropertiesModule,
        RentRequestsModule
    ],
    providers: [PaymentsService],
    controllers: [PaymentsController],
    exports: [TypeOrmModule, PaymentsService],
})
export class PaymentsModule { }

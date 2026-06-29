import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { PropertiesModule } from './properties/properties.module';
import { InvestmentsModule } from './investments/investments.module';
import { PaymentsModule } from './payments/payments.module';
import { User } from './users/user.entity';
import { Property } from './properties/property.entity';
import { Investment } from './investments/investment.entity';
import { Payment } from './payments/payment.entity';
import { RentRequestsModule } from './rent-requests/rent-requests.module';
import { RentRequest } from './rent-requests/rent-request.entity';

import { AuthModule } from './auth/auth.module';

import { InvestmentAllocation } from './investments/investment-allocation.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'root',
      database: 'beehive',
      entities: [User, Property, Investment, Payment, RentRequest, InvestmentAllocation],
      synchronize: true, // Auto-create tables (dev only)
    }),
    UsersModule,
    PropertiesModule,
    InvestmentsModule,
    PaymentsModule,
    RentRequestsModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }

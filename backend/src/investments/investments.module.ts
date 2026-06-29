import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Investment } from './investment.entity';
import { InvestmentsService } from './investments.service';
import { InvestmentsController } from './investments.controller';

import { InvestmentAllocation } from './investment-allocation.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Investment, InvestmentAllocation])],
    providers: [InvestmentsService],
    controllers: [InvestmentsController],
    exports: [TypeOrmModule, InvestmentsService],
})
export class InvestmentsModule { }

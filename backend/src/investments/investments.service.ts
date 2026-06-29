import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Investment } from './investment.entity';
import { InvestmentAllocation } from './investment-allocation.entity';

@Injectable()
export class InvestmentsService {
    constructor(
        @InjectRepository(Investment)
        private investmentsRepository: Repository<Investment>,
        @InjectRepository(InvestmentAllocation)
        private allocationsRepository: Repository<InvestmentAllocation>,
    ) { }

    async commit(userId: number, totalAmount: number, type: 'one_time' | 'monthly'): Promise<Investment> {
        if (type === 'one_time' && totalAmount < 5000) {
            throw new BadRequestException('Minimum one-time investment amount is $5000');
        }
        let monthlyContribution = 0;
        let expectedReturn = 0;

        if (type === 'one_time') {
            expectedReturn = totalAmount * 1.5;
            monthlyContribution = 0; // Paid upfront
        } else {
            monthlyContribution = totalAmount / 180;
            expectedReturn = totalAmount * 1.25;
        }

        const investment = this.investmentsRepository.create({
            userId,
            totalCommittedAmount: totalAmount,
            monthlyContributionAmount: monthlyContribution,
            type,
            expectedReturn
        });
        return this.investmentsRepository.save(investment);
    }

    async findAll(userId: number): Promise<Investment[]> {
        return this.investmentsRepository.find({ where: { userId }, relations: ['allocations', 'allocations.property'] });
    }

    async findAllAdmin(): Promise<Investment[]> {
        return this.investmentsRepository.find({ relations: ['allocations', 'allocations.property'] });
    }

    async allocate(investmentId: number, propertyId: number, amount: number): Promise<InvestmentAllocation> {
        const investment = await this.investmentsRepository.findOne({ where: { id: investmentId }, relations: ['allocations'] });
        if (!investment) throw new BadRequestException('Investment not found');

        // Check Investment Constraint: Allocation <= Unallocated Amount
        const totalAllocated = investment.allocations.reduce((sum, alloc) => sum + Number(alloc.amount), 0);
        const unallocated = Number(investment.totalCommittedAmount) - totalAllocated;

        if (amount > unallocated) {
            throw new BadRequestException(`Amount exceeds unallocated investment funds. Available: ${unallocated}`);
        }

        // Check Property Constraint: Total Allocation <= Property Price
        // Use manager to fetch property allocations to ensure up-to-date check
        const propertyAllocations = await this.allocationsRepository.find({ where: { propertyId } });
        const propertyTotalAllocated = propertyAllocations.reduce((sum, alloc) => sum + Number(alloc.amount), 0);

        // We need property price. Fetch property using manager for simplicity without injecting Service circular dependency
        const property = await this.investmentsRepository.manager.findOne('Property', { where: { id: propertyId } }) as any;
        if (!property) throw new BadRequestException('Property not found');

        if (amount + propertyTotalAllocated > Number(property.price)) {
            const maxAllowed = Number(property.price) - propertyTotalAllocated;
            throw new BadRequestException(`Amount exceeds property funding requirement. Max allowed: ${maxAllowed}`);
        }

        const allocation = this.allocationsRepository.create({
            investmentId,
            propertyId,
            amount
        });

        return this.allocationsRepository.save(allocation);
    }

    calculateMonthlyContribution(totalAmount: number): number {
        return totalAmount / 180;
    }
}

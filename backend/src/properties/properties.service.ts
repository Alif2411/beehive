import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan } from 'typeorm';
import { Property, PropertyStatus } from './property.entity';
import { Investment } from '../investments/investment.entity';
import { Payment, PaymentType } from '../payments/payment.entity';

@Injectable()
export class PropertiesService {
    constructor(
        @InjectRepository(Property)
        private propertiesRepository: Repository<Property>,
    ) { }

    async create(createPropertyDto: Partial<Property>, userId: number): Promise<Property> {
        // Strict check removed for Grace Period. 
        // Logic moved to forfeiture after 1 year.

        const property = this.propertiesRepository.create({
            ...createPropertyDto,
            userId,
            status: PropertyStatus.PENDING,
        });
        return this.propertiesRepository.save(property);
    }

    async findAll(): Promise<Property[]> {
        return this.propertiesRepository.find({ relations: ['user', 'allocations'] });
    }

    async findOne(id: number): Promise<Property> {
        const property = await this.propertiesRepository.findOne({ where: { id } });
        if (!property) {
            throw new NotFoundException('Property not found');
        }
        return property;
    }

    async update(id: number, updatePropertyDto: Partial<Property>): Promise<Property> {
        await this.propertiesRepository.update(id, updatePropertyDto);
        return this.findOne(id);
    }

    calculateMonthlyPayment(price: number, downPayment: number = 0): number {
        // 1.5x price over 15 years (180 months)
        const totalAmount = price * 1.5;
        const remainingAmount = totalAmount - downPayment;
        return remainingAmount / 180;
    }

    async recalculateMonthlyPayment(propertyId: number, paymentAmount: number): Promise<void> {
        const property = await this.findOne(propertyId);

        // Update total paid
        property.totalPaidAmount = Number(property.totalPaidAmount) + Number(paymentAmount);

        // Calculate new monthly payment
        const totalCost = Number(property.price) * 1.5;
        const remainingBalance = totalCost - property.totalPaidAmount;

        // Calculate months remaining (assuming 180 months total tenure starting from createdAt)
        // For simplicity in this prototype, we'll calculate based on months passed since creation
        const startDate = new Date(property.createdAt);
        const currentDate = new Date();
        const monthsPassed = (currentDate.getFullYear() - startDate.getFullYear()) * 12 + (currentDate.getMonth() - startDate.getMonth());
        const remainingMonths = Math.max(1, 180 - monthsPassed); // Ensure at least 1 month to avoid division by zero

        property.monthlyPayment = remainingBalance / remainingMonths;

        await this.propertiesRepository.save(property);
        await this.propertiesRepository.save(property);
    }

    async getPayments(id: number): Promise<any[]> {
        // We need to access the Payment repository. Ideally inject PaymentsService or use query builder if simple relation?
        // But Property -> Payment relation is not defined in Property entity yet ONE_WAY from Payment -> Property.
        // We can access via propertiesRepository.manager
        /* 
           Using EntityManager to fetch payments for this property. 
           Need to import Payment entity.
        */
        const payments = await this.propertiesRepository.manager.find(Payment, {
            where: { propertyId: id, type: PaymentType.RENT },
            order: { createdAt: 'DESC' }
        });
        return payments;
    }
    async checkExpiry(): Promise<number> {
        const twoMonthsAgo = new Date();
        twoMonthsAgo.setMonth(twoMonthsAgo.getMonth() - 2);

        // Find properties that are PENDING or WAITING_FOR_ADVANCE and created before 2 months ago
        const expiredProperties = await this.propertiesRepository.find({
            where: [
                { status: PropertyStatus.PENDING, createdAt: LessThan(twoMonthsAgo) },
                { status: PropertyStatus.WAITING_FOR_ADVANCE, createdAt: LessThan(twoMonthsAgo) }
            ]
        });

        for (const prop of expiredProperties) {
            prop.status = PropertyStatus.REJECTED;
            await this.propertiesRepository.save(prop);
        }
        return expiredProperties.length;
    }

    // We should call this separately or merge? Let's check forfeiture here too.
    async checkGracePeriodForfeiture(): Promise<number> {
        const oneYearAgo = new Date();
        oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

        // Find active properties (VERIFIED, WAITING_FOR_ADVANCE, BOUGHT?) created > 1 year ago.
        const activeProperties = await this.propertiesRepository.find({
            where: [
                { status: PropertyStatus.VERIFIED, createdAt: LessThan(oneYearAgo) },
                { status: PropertyStatus.WAITING_FOR_ADVANCE, createdAt: LessThan(oneYearAgo) },
                { status: PropertyStatus.BOUGHT, createdAt: LessThan(oneYearAgo) },
                { status: PropertyStatus.PENDING, createdAt: LessThan(oneYearAgo) } // Should have been rejected by 2mo rule but just in case
            ],
            relations: ['user', 'user.investments']
        });

        let forfeitedCount = 0;
        for (const prop of activeProperties) {
            // Check if user has < 3 one-time investments
            const oneTimeInvestments = prop.user.investments.filter(inv => inv.type === 'one_time');
            if (oneTimeInvestments.length < 3) {
                prop.status = PropertyStatus.FORFEITED;
                await this.propertiesRepository.save(prop);
                forfeitedCount++;
            }
        }
        return forfeitedCount;
    }
}

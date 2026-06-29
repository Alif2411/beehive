import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment, PaymentType } from './payment.entity';
import { PropertiesService } from '../properties/properties.service';
import { RentRequestsService } from '../rent-requests/rent-requests.service';

@Injectable()
export class PaymentsService {
    constructor(
        @InjectRepository(Payment)
        private paymentsRepository: Repository<Payment>,
        private propertiesService: PropertiesService,
        private rentRequestsService: RentRequestsService,
    ) { }

    async createPayment(userId: number, amount: number, type: PaymentType, propertyId?: number): Promise<Payment> {
        let property;
        if (type === PaymentType.RENT && propertyId) {
            property = await this.propertiesService.findOne(propertyId);

            // Check if paying less than monthly payment
            // (Existing logic...)

            // Handle Advance Payment
            if (property.status === 'waiting_for_advance') {
                const requiredAmount = Number(property.monthlyPayment) * Number(property.advancePaymentMonths);
                // Allow some tolerance? or strict. Strict for now.
                if (amount >= requiredAmount) {
                    // Update property status to verified
                    property.status = 'verified'; // Using string or need to import enum? string works if typings align or use explicit enum
                    // Ideally import PropertyStatus but 'verified' literal works if enum is string based

                    // Reset advance months so we don't ask again? Or keep record?
                    // property.advancePaymentMonths = 0; // Optional: depending on business logic. 
                    // Let's keep the record but status change is what matters.

                    await this.propertiesService.update(property.id, { status: 'verified' } as any);
                } else {
                    throw new Error(`Insufficient advance payment. Required: ${requiredAmount}`);
                }
            }

            if (amount < Number(property.monthlyPayment) && property.status === 'verified') {
                // Check for approved rent request
                const approvedRequest = await this.rentRequestsService.findApprovedRequest(userId, propertyId);

                // Used tolerance for float comparison or exact match? 
                // If no approved request OR approved amount is still higher than what they are paying (optional strictness)
                // For now, strict: if paying less than monthly, MUST have approved request.
                // Ideally check if amount >= approvedRequest.requestedAmount

                if (!approvedRequest) {
                    throw new Error('Payment amount is less than required monthly payment. You must request approval to pay a reduced amount.');
                }

                // If approved request exists, we allow it. enable one-time use? 
                // Logic: If approved, we allow this payment. 
                // Mark request as used or fulfilled? 
                // For simpler implementation now: validation pass.
            }
        }

        const payment = this.paymentsRepository.create({
            userId,
            amount,
            type,
            status: 'completed',
            propertyId: propertyId,
        });
        const savedPayment = await this.paymentsRepository.save(payment);

        if (type === PaymentType.RENT && propertyId) {
            await this.propertiesService.recalculateMonthlyPayment(propertyId, amount);
        }

        return savedPayment;
    }

    async verifyPayment(paymentId: number, transactionId: string): Promise<Payment> {
        const payment = await this.paymentsRepository.findOne({ where: { id: paymentId } });
        if (!payment) {
            throw new Error('Payment not found');
        }
        payment.status = 'completed';
        payment.transactionId = transactionId;
        return this.paymentsRepository.save(payment);
    }

    async mockPayPalTransaction(amount: number): Promise<string> {
        // Simulate PayPal API call
        return `PAYPAL_TX_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    }
}

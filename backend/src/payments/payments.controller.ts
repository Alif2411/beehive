import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { AuthGuard } from '@nestjs/passport';
import { PaymentType } from './payment.entity';

@Controller('payments')
export class PaymentsController {
    constructor(private readonly paymentsService: PaymentsService) { }

    @UseGuards(AuthGuard('jwt'))
    @Post()
    async create(@Body() body: { amount: number; type: 'RENT' | 'INVESTMENT'; propertyId?: number }, @Request() req) {
        const paymentType = body.type === 'RENT' ? PaymentType.RENT : PaymentType.INVESTMENT;
        return this.paymentsService.createPayment(req.user.userId, body.amount, paymentType, body.propertyId);
    }

    @UseGuards(AuthGuard('jwt'))
    @Post('verify')
    async verify(@Body() body: { paymentId: number; transactionId: string }) {
        return this.paymentsService.verifyPayment(body.paymentId, body.transactionId);
    }
}

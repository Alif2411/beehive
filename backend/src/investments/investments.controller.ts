import { Controller, Get, Post, Body, UseGuards, Request, Param } from '@nestjs/common';
import { InvestmentsService } from './investments.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('investments')
export class InvestmentsController {
    constructor(private readonly investmentsService: InvestmentsService) { }

    @UseGuards(AuthGuard('jwt'))
    @Post('commit')
    async commit(@Body() body: { totalAmount: number; type: 'one_time' | 'monthly' }, @Request() req) {
        return this.investmentsService.commit(req.user.userId, body.totalAmount, body.type);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get()
    findAll(@Request() req) {
        return this.investmentsService.findAll(req.user.userId);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get('all')
    async findAllInvestments() {
        return this.investmentsService.findAllAdmin();
    }

    @UseGuards(AuthGuard('jwt'))
    @UseGuards(AuthGuard('jwt'))
    @Post(':id/allocate')
    allocate(@Param('id') id: string, @Body() body: { propertyId: number; amount: number }) {
        return this.investmentsService.allocate(+id, body.propertyId, body.amount);
    }
}

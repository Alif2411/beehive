import { Controller, Get, Post, Body, Param, Patch, UseGuards, Request } from '@nestjs/common';
import { RentRequestsService } from './rent-requests.service';
import { AuthGuard } from '@nestjs/passport';
import { RentRequestStatus } from './rent-request.entity';

@Controller('rent-requests')
export class RentRequestsController {
    constructor(private readonly rentRequestsService: RentRequestsService) { }

    @UseGuards(AuthGuard('jwt'))
    @Post()
    create(@Body() body: { propertyId: number; amount: number; reason: string }, @Request() req) {
        return this.rentRequestsService.create(req.user.userId, body.propertyId, body.amount, body.reason);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get()
    findAll(@Request() req) {
        // If admin (check roles if implemented, or assumed for now), show all pending. 
        // For simple role check we'll return user's requests.
        // TODO: Add proper role check. Assuming standard user for now.
        return this.rentRequestsService.findAll(req.user.userId);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get('admin/pending')
    findAllPending() {
        // Ideally secured by Admin Guard
        return this.rentRequestsService.findAllPending();
    }

    @UseGuards(AuthGuard('jwt'))
    @Patch(':id/status')
    updateStatus(@Param('id') id: string, @Body() body: { status: string }) {
        // Ideally secured by Admin Guard
        const status = body.status === 'approved' ? RentRequestStatus.APPROVED : RentRequestStatus.REJECTED;
        return this.rentRequestsService.updateStatus(+id, status);
    }
}

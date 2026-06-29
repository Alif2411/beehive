import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RentRequest, RentRequestStatus } from './rent-request.entity';

@Injectable()
export class RentRequestsService {
    constructor(
        @InjectRepository(RentRequest)
        private rentRequestsRepository: Repository<RentRequest>,
    ) { }

    async create(userId: number, propertyId: number, requestedAmount: number, reason: string): Promise<RentRequest> {
        const rentRequest = this.rentRequestsRepository.create({
            userId,
            propertyId,
            requestedAmount,
            reason,
        });
        return this.rentRequestsRepository.save(rentRequest);
    }

    async findAll(userId: number): Promise<RentRequest[]> {
        return this.rentRequestsRepository.find({
            where: { userId },
            relations: ['property'],
            order: { createdAt: 'DESC' },
        });
    }

    async findAllPending(): Promise<RentRequest[]> {
        return this.rentRequestsRepository.find({
            where: { status: RentRequestStatus.PENDING },
            relations: ['user', 'property'],
            order: { createdAt: 'ASC' },
        });
    }

    async updateStatus(id: number, status: RentRequestStatus): Promise<RentRequest> {
        const request = await this.rentRequestsRepository.findOne({ where: { id } });
        if (!request) {
            throw new NotFoundException('Rent request not found');
        }
        request.status = status;
        return this.rentRequestsRepository.save(request);
    }

    async findApprovedRequest(userId: number, propertyId: number): Promise<RentRequest | null> {
        // Find latest approved request
        return this.rentRequestsRepository.findOne({
            where: {
                userId,
                propertyId,
                status: RentRequestStatus.APPROVED,
            },
            order: { createdAt: 'DESC' },
        });
    }
}

import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';
import { InvestmentAllocation } from '../investments/investment-allocation.entity';
import { RentRequest } from '../rent-requests/rent-request.entity';
import { Investment } from '../investments/investment.entity';

export enum PropertyStatus {
    PENDING = 'pending',
    VERIFIED = 'verified',
    WAITING_FOR_ADVANCE = 'waiting_for_advance',
    BOUGHT = 'bought',
    REJECTED = 'rejected',
    FORFEITED = 'forfeited',
}

@Entity()
export class Property {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    address: string;

    @Column('decimal')
    price: number;

    @Column()
    realtorLicense: string;

    @Column({
        type: 'enum',
        enum: PropertyStatus,
        default: PropertyStatus.PENDING,
    })
    status: PropertyStatus;

    @Column('decimal', { nullable: true })
    monthlyPayment: number;

    @Column('decimal', { default: 0 })
    totalPaidAmount: number;

    @Column({ nullable: true })
    advancePaymentMonths: number;

    @ManyToOne(() => User, (user) => user.properties)
    user: User;

    @Column()
    userId: number;

    @CreateDateColumn()
    createdAt: Date;

    @OneToMany(() => RentRequest, (rentRequest) => rentRequest.property)
    rentRequests: RentRequest[];

    @OneToMany(() => InvestmentAllocation, (allocation) => allocation.property)
    allocations: InvestmentAllocation[];
}

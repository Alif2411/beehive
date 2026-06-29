import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity';
import { Property } from '../properties/property.entity';

export enum RentRequestStatus {
    PENDING = 'pending',
    APPROVED = 'approved',
    REJECTED = 'rejected',
}

@Entity()
export class RentRequest {
    @PrimaryGeneratedColumn()
    id: number;

    @Column('decimal')
    requestedAmount: number;

    @Column({
        type: 'enum',
        enum: RentRequestStatus,
        default: RentRequestStatus.PENDING,
    })
    status: RentRequestStatus;

    @Column({ nullable: true })
    reason: string;

    @ManyToOne(() => User, (user) => user.rentRequests)
    user: User;

    @Column()
    userId: number;

    @ManyToOne(() => Property, (property) => property.rentRequests)
    property: Property;

    @Column()
    propertyId: number;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}

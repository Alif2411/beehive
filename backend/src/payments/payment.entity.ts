import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity';
import { Property } from '../properties/property.entity';

export enum PaymentType {
    RENT = 'rent',
    INVESTMENT = 'investment',
}

@Entity()
export class Payment {
    @PrimaryGeneratedColumn()
    id: number;

    @Column('decimal')
    amount: number;

    @Column({
        type: 'enum',
        enum: PaymentType,
    })
    type: PaymentType;

    @Column({ default: 'pending' })
    status: string; // pending, completed, failed

    @Column({ nullable: true })
    transactionId: string; // PayPal transaction ID

    @ManyToOne(() => User, (user) => user.payments)
    user: User;

    @Column()
    userId: number;

    @CreateDateColumn()
    createdAt: Date;

    @ManyToOne(() => Property, { nullable: true })
    property: Property;

    @Column({ nullable: true })
    propertyId: number;
}

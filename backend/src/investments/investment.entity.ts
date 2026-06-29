import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';
import { Property } from '../properties/property.entity';
import { InvestmentAllocation } from './investment-allocation.entity';

@Entity()
export class Investment {
    @PrimaryGeneratedColumn()
    id: number;

    @Column('decimal')
    totalCommittedAmount: number;

    @Column({
        type: 'text', // Using text for simplicity, or could use enum
        default: 'monthly'
    })
    type: 'one_time' | 'monthly';

    @Column('decimal', { nullable: true })
    expectedReturn: number;

    @Column('decimal')
    monthlyContributionAmount: number;

    @ManyToOne(() => User, (user) => user.investments)
    user: User;

    @Column()
    userId: number;

    @CreateDateColumn()
    createdAt: Date;

    @OneToMany(() => InvestmentAllocation, (allocation) => allocation.investment)
    allocations: InvestmentAllocation[];
}

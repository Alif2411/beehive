import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Investment } from './investment.entity';
import { Property } from '../properties/property.entity';

@Entity()
export class InvestmentAllocation {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Investment, (investment) => investment.allocations)
    investment: Investment;

    @Column()
    investmentId: number;

    @ManyToOne(() => Property, (property) => property.allocations)
    property: Property;

    @Column()
    propertyId: number;

    @Column('decimal')
    amount: number;

    @CreateDateColumn()
    createdAt: Date;
}

import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Property } from '../properties/property.entity';
import { Investment } from '../investments/investment.entity';
import { Payment } from '../payments/payment.entity';
import { RentRequest } from '../rent-requests/rent-request.entity';

export enum UserRole {
  CUSTOMER = 'customer',
  INVESTOR = 'investor',
  ADMIN = 'admin',
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  passwordHash: string;

  @Column()
  name: string;

  // Enhanced Profile Fields
  @Column({ nullable: true })
  legalName: string;

  @Column({ nullable: true })
  ssn: string;

  @Column({ nullable: true })
  dob: string;

  @Column({ nullable: true })
  currentAddress: string;

  @Column({ nullable: true })
  previousAddress: string;

  @Column({ nullable: true })
  ficoScore: number;

  @Column({ type: 'simple-array', default: [UserRole.CUSTOMER] })
  roles: UserRole[];

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => Property, (property) => property.user)
  properties: Property[];

  @OneToMany(() => Investment, (investment) => investment.user)
  investments: Investment[];

  @OneToMany(() => Payment, (payment) => payment.user)
  payments: Payment[];

  @OneToMany(() => RentRequest, (rentRequest) => rentRequest.user)
  rentRequests: RentRequest[];
}

import {Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, type Relation} from 'typeorm';
import {Seat} from '../../trips/entities/seat.entity.js';

@Entity()
export class Ticket {
    @PrimaryGeneratedColumn('uuid')
    ticketId: string;

    // OneToOne = un asiento solo puede venderse una vez (lo garantiza la base de datos)
    @OneToOne(() => Seat, {eager: true})
    @JoinColumn({name: 'seatId'})
    seat: Relation<Seat>;

    @Column('uuid')
    userId: string;

    @Column('float')
    ticketPrice: number;

    @CreateDateColumn({type: 'timestamptz'})
    ticketCreatedAt: Date;
}

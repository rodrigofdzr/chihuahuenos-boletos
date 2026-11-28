import {Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, type Relation} from 'typeorm';
import {Trip} from './trip.entity.js';

export enum SEAT_STATUS {
    AVAILABLE = 'available',
    RESERVED = 'reserved', // apartado temporalmente mientras el cliente paga
    SOLD = 'sold',
}

// Lo que ve el cliente en el mapa de asientos
export type SeatState = 'available' | 'mine' | 'taken';

@Entity()
export class Seat {
    @PrimaryGeneratedColumn('increment')
    seatId: number;

    @Column('int')
    seatNumber: number;

    @Column('text', {default: SEAT_STATUS.AVAILABLE})
    seatStatus: SEAT_STATUS;

    // Quién lo apartó y hasta cuándo
    @Column('uuid', {nullable: true})
    reservedBy: string | null;

    @Column('timestamptz', {nullable: true})
    reservedUntil: Date | null;

    @Column('int')
    tripId: number;

    @ManyToOne(() => Trip, (trip) => trip.seats, {onDelete: 'CASCADE'})
    @JoinColumn({name: 'tripId'})
    trip: Relation<Trip>;

    isReservationActive(now = new Date()) {
        return this.seatStatus === SEAT_STATUS.RESERVED && !!this.reservedUntil && this.reservedUntil > now;
    }

    stateFor(userId: string): SeatState {
        if (this.seatStatus === SEAT_STATUS.SOLD) return 'taken';
        if (this.isReservationActive()) return this.reservedBy === userId ? 'mine' : 'taken';
        return 'available';
    }
}

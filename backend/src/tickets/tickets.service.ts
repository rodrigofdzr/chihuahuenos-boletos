import {ConflictException, Injectable, NotFoundException} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {DataSource, EntityManager, In, Repository} from 'typeorm';
import {Ticket} from './entities/ticket.entity.js';
import {Seat, SEAT_STATUS} from '../trips/entities/seat.entity.js';
import {Trip} from '../trips/entities/trip.entity.js';

// Tiempo que un asiento queda apartado mientras el cliente termina su compra
const RESERVATION_MINUTES = 5;

/*
 * ¿Cómo evitamos que dos personas tomen el mismo asiento?
 *
 * Cada operación corre en una transacción y lee los asientos con
 * "SELECT ... FOR UPDATE" (lock pessimistic_write). Si dos usuarios
 * piden el mismo asiento al mismo tiempo, Postgres hace que el segundo
 * espere a que el primero termine; cuando por fin lo lee, el asiento ya
 * aparece apartado y recibe un error 409.
 */
@Injectable()
export class TicketsService {
    constructor(
        @InjectRepository(Ticket) private ticketRepository: Repository<Ticket>,
        @InjectRepository(Seat) private seatRepository: Repository<Seat>,
        private dataSource: DataSource,
    ) {}

    reserve(seatIds: number[], userId: string) {
        return this.dataSource.transaction(async (manager) => {
            const seats = await this.lockSeats(manager, seatIds);

            const taken = seats.filter((seat) => seat.stateFor(userId) === 'taken');
            if (taken.length > 0) {
                const numbers = taken.map((seat) => seat.seatNumber).join(', ');
                throw new ConflictException(`El asiento ${numbers} ya fue tomado por otra persona`);
            }

            const reservedUntil = new Date(Date.now() + RESERVATION_MINUTES * 60 * 1000);
            for (const seat of seats) {
                seat.seatStatus = SEAT_STATUS.RESERVED;
                seat.reservedBy = userId;
                seat.reservedUntil = reservedUntil;
            }
            await manager.save(seats);
            return {reservedUntil};
        });
    }

    async release(seatIds: number[], userId: string) {
        // Solo libera asientos apartados por este mismo usuario
        await this.seatRepository.update(
            {
                seatId: In(seatIds),
                reservedBy: userId,
                seatStatus: SEAT_STATUS.RESERVED,
            },
            {
                seatStatus: SEAT_STATUS.AVAILABLE,
                reservedBy: null,
                reservedUntil: null,
            },
        );
        return {released: seatIds};
    }

    purchase(seatIds: number[], userId: string) {
        return this.dataSource.transaction(async (manager) => {
            const seats = await this.lockSeats(manager, seatIds);

            if (seats.some((seat) => seat.stateFor(userId) !== 'mine')) {
                throw new ConflictException(
                    'Estos asientos ya no están apartados a tu nombre. Vuelve a seleccionarlos',
                );
            }

            const trip = await manager.findOneByOrFail(Trip, {
                tripId: seats[0].tripId,
            });
            for (const seat of seats) {
                seat.seatStatus = SEAT_STATUS.SOLD;
                seat.reservedUntil = null;
            }
            await manager.save(seats);

            const tickets = seats.map((seat) =>
                manager.create(Ticket, {
                    seat,
                    userId,
                    ticketPrice: trip.route.routePrice,
                }),
            );
            return manager.save(tickets);
        });
    }

    findMine(userId: string) {
        return this.ticketRepository.find({
            where: {userId},
            relations: {seat: {trip: true}},
            order: {ticketCreatedAt: 'DESC'},
        });
    }

    // Lee y bloquea los asientos hasta que termine la transacción
    private async lockSeats(manager: EntityManager, seatIds: number[]) {
        const uniqueIds = [...new Set(seatIds)];
        const seats = await manager.find(Seat, {
            where: {seatId: In(uniqueIds)},
            order: {seatId: 'ASC'},
            lock: {mode: 'pessimistic_write'},
        });
        if (seats.length !== uniqueIds.length) throw new NotFoundException('Algún asiento no existe');
        if (new Set(seats.map((seat) => seat.tripId)).size > 1) {
            throw new ConflictException('Todos los asientos deben ser del mismo viaje');
        }
        return seats;
    }
}

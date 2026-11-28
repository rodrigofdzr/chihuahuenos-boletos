import {ConflictException, Injectable, NotFoundException} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {MoreThan, Repository} from 'typeorm';
import {Trip} from './entities/trip.entity.js';
import {SEAT_STATUS} from './entities/seat.entity.js';
import {CreateTripDto} from './dto/create-trip.dto.js';
import {RoutesService} from '../routes/routes.service.js';

@Injectable()
export class TripsService {
    constructor(
        @InjectRepository(Trip) private tripRepository: Repository<Trip>,
        private routesService: RoutesService,
    ) {}

    async create({routeId, tripDeparture, tripSeats}: CreateTripDto) {
        const route = await this.routesService.findOne(routeId);
        const trip = await this.tripRepository.save({
            route,
            tripDeparture: new Date(tripDeparture),
            // Se crean todos los asientos del camión junto con el viaje
            seats: Array.from({length: tripSeats}, (_, index) => ({
                seatNumber: index + 1,
            })),
        });
        return {tripId: trip.tripId, tripDeparture: trip.tripDeparture, route};
    }

    // Próximos viajes de una ruta, con cuántos asientos quedan libres
    async findByRoute(routeId: number) {
        const trips = await this.tripRepository.find({
            where: {route: {routeId}, tripDeparture: MoreThan(new Date())},
            relations: {seats: true},
            order: {tripDeparture: 'ASC'},
        });
        return trips.map(({seats, ...trip}) => ({
            ...trip,
            totalSeats: seats.length,
            availableSeats: seats.filter((seat) => seat.stateFor('') === 'available').length,
        }));
    }

    // Detalle del viaje con el mapa de asientos visto por el usuario actual
    async findOne(tripId: number, userId: string) {
        const trip = await this.tripRepository.findOne({
            where: {tripId},
            relations: {seats: true},
            order: {seats: {seatNumber: 'ASC'}},
        });
        if (!trip) throw new NotFoundException(`Viaje ${tripId} no encontrado`);

        return {
            ...trip,
            seats: trip.seats.map((seat) => ({
                seatId: seat.seatId,
                seatNumber: seat.seatNumber,
                seatState: seat.stateFor(userId),
                reservedUntil: seat.reservedBy === userId ? seat.reservedUntil : null,
            })),
        };
    }

    async remove(tripId: number) {
        const trip = await this.tripRepository.findOne({
            where: {tripId},
            relations: {seats: true},
        });
        if (!trip) throw new NotFoundException(`Viaje ${tripId} no encontrado`);
        if (trip.seats.some((seat) => seat.seatStatus === SEAT_STATUS.SOLD)) {
            throw new ConflictException('No se puede borrar un viaje con boletos vendidos');
        }
        return this.tripRepository.remove(trip);
    }
}

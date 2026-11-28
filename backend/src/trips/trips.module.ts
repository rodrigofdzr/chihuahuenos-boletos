import {Module} from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm';
import {TripsService} from './trips.service.js';
import {TripsController} from './trips.controller.js';
import {Trip} from './entities/trip.entity.js';
import {Seat} from './entities/seat.entity.js';
import {RoutesModule} from '../routes/routes.module.js';

@Module({
    imports: [TypeOrmModule.forFeature([Trip, Seat]), RoutesModule],
    controllers: [TripsController],
    providers: [TripsService],
    exports: [TripsService],
})
export class TripsModule {}

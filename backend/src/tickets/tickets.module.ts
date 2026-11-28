import {Module} from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm';
import {TicketsService} from './tickets.service.js';
import {TicketsController} from './tickets.controller.js';
import {Ticket} from './entities/ticket.entity.js';
import {Seat} from '../trips/entities/seat.entity.js';

@Module({
    imports: [TypeOrmModule.forFeature([Ticket, Seat])],
    controllers: [TicketsController],
    providers: [TicketsService],
})
export class TicketsModule {}

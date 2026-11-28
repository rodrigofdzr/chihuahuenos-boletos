import {Body, Controller, Get, HttpCode, Post} from '@nestjs/common';
import {ApiTags} from '@nestjs/swagger';
import {ApiAuth} from '../auth/decorators/api.decorator.js';
import {TicketsService} from './tickets.service.js';
import {SeatsDto} from './dto/seats.dto.js';
import {Auth} from '../auth/decorators/auth.decorator.js';
import {type JwtPayload, UserData} from '../auth/decorators/user.decorator.js';
import {ROLES} from '../auth/constants/roles.constants.js';

@ApiAuth()
@ApiTags('Tickets')
@Controller('tickets')
export class TicketsController {
    constructor(private readonly ticketsService: TicketsService) {}

    // Aparta asientos por unos minutos para que nadie más los pueda elegir
    @Auth(ROLES.CUSTOMER)
    @Post('reserve')
    @HttpCode(200)
    reserve(@Body() {seatIds}: SeatsDto, @UserData() user: JwtPayload) {
        return this.ticketsService.reserve(seatIds, user.userId);
    }

    @Auth(ROLES.CUSTOMER)
    @Post('release')
    @HttpCode(200)
    release(@Body() {seatIds}: SeatsDto, @UserData() user: JwtPayload) {
        return this.ticketsService.release(seatIds, user.userId);
    }

    @Auth(ROLES.CUSTOMER)
    @Post('purchase')
    purchase(@Body() {seatIds}: SeatsDto, @UserData() user: JwtPayload) {
        return this.ticketsService.purchase(seatIds, user.userId);
    }

    @Auth(ROLES.CUSTOMER)
    @Get('me')
    findMine(@UserData() user: JwtPayload) {
        return this.ticketsService.findMine(user.userId);
    }
}

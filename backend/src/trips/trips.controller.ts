import {Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Query} from '@nestjs/common';
import {ApiTags} from '@nestjs/swagger';
import {ApiAuth} from '../auth/decorators/api.decorator.js';
import {TripsService} from './trips.service.js';
import {CreateTripDto} from './dto/create-trip.dto.js';
import {Auth} from '../auth/decorators/auth.decorator.js';
import {type JwtPayload, UserData} from '../auth/decorators/user.decorator.js';
import {ROLES} from '../auth/constants/roles.constants.js';

@ApiAuth()
@ApiTags('Trips')
@Controller('trips')
export class TripsController {
    constructor(private readonly tripsService: TripsService) {}

    @Auth()
    @Post()
    create(@Body() createTripDto: CreateTripDto) {
        return this.tripsService.create(createTripDto);
    }

    @Get()
    findByRoute(@Query('routeId', ParseIntPipe) routeId: number) {
        return this.tripsService.findByRoute(routeId);
    }

    @Auth(ROLES.CUSTOMER)
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number, @UserData() user: JwtPayload) {
        return this.tripsService.findOne(id, user.userId);
    }

    @Auth()
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.tripsService.remove(id);
    }
}

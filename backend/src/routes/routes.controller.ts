import {Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post} from '@nestjs/common';
import {ApiTags} from '@nestjs/swagger';
import {ApiAuth} from '../auth/decorators/api.decorator.js';
import {RoutesService} from './routes.service.js';
import {CreateRouteDto} from './dto/create-route.dto.js';
import {UpdateRouteDto} from './dto/update-route.dto.js';
import {Auth} from '../auth/decorators/auth.decorator.js';

@ApiAuth()
@ApiTags('Routes')
@Controller('routes')
export class RoutesController {
    constructor(private readonly routesService: RoutesService) {}

    @Auth()
    @Post()
    create(@Body() createRouteDto: CreateRouteDto) {
        return this.routesService.create(createRouteDto);
    }

    @Get()
    findAll() {
        return this.routesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.routesService.findOne(id);
    }

    @Auth()
    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() updateRouteDto: UpdateRouteDto) {
        return this.routesService.update(id, updateRouteDto);
    }

    @Auth()
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.routesService.remove(id);
    }
}

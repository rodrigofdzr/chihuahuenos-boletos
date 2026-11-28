import {ConflictException, Injectable, NotFoundException} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Repository} from 'typeorm';
import {Route} from './entities/route.entity.js';
import {CreateRouteDto} from './dto/create-route.dto.js';
import {UpdateRouteDto} from './dto/update-route.dto.js';

@Injectable()
export class RoutesService {
    constructor(@InjectRepository(Route) private routeRepository: Repository<Route>) {}

    create(createRouteDto: CreateRouteDto) {
        return this.routeRepository.save(createRouteDto);
    }

    findAll() {
        return this.routeRepository.find({order: {routeId: 'ASC'}});
    }

    async findOne(routeId: number) {
        const route = await this.routeRepository.findOneBy({routeId});
        if (!route) throw new NotFoundException(`Ruta ${routeId} no encontrada`);
        return route;
    }

    async update(routeId: number, updateRouteDto: UpdateRouteDto) {
        const route = await this.routeRepository.preload({
            routeId,
            ...updateRouteDto,
        });
        if (!route) throw new NotFoundException(`Ruta ${routeId} no encontrada`);
        return this.routeRepository.save(route);
    }

    async remove(routeId: number) {
        const route = await this.routeRepository.findOne({
            where: {routeId},
            relations: {trips: true},
        });
        if (!route) throw new NotFoundException(`Ruta ${routeId} no encontrada`);
        if (route.trips.length > 0) throw new ConflictException('No se puede borrar una ruta que tiene viajes');
        return this.routeRepository.remove(route);
    }
}

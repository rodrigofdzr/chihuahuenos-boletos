import {Column, Entity, OneToMany, PrimaryGeneratedColumn, type Relation} from 'typeorm';
import {Trip} from '../../trips/entities/trip.entity.js';

@Entity()
export class Route {
    @PrimaryGeneratedColumn('increment')
    routeId: number;

    @Column('text')
    routeOrigin: string;

    @Column('text')
    routeDestination: string;

    @Column('float')
    routePrice: number;

    @OneToMany(() => Trip, (trip) => trip.route)
    trips: Relation<Trip[]>;
}

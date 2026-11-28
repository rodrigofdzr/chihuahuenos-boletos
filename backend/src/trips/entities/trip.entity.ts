import {Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, type Relation} from 'typeorm';
import {Route} from '../../routes/entities/route.entity.js';
import {Seat} from './seat.entity.js';

@Entity()
export class Trip {
    @PrimaryGeneratedColumn('increment')
    tripId: number;

    @Column('timestamptz')
    tripDeparture: Date;

    @ManyToOne(() => Route, (route) => route.trips, {eager: true})
    @JoinColumn({name: 'routeId'})
    route: Relation<Route>;

    @OneToMany(() => Seat, (seat) => seat.trip, {cascade: ['insert']})
    seats: Relation<Seat[]>;
}

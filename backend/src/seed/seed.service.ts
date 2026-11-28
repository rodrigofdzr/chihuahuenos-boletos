import {Injectable, Logger, OnApplicationBootstrap} from '@nestjs/common';
import {RoutesService} from '../routes/routes.service.js';
import {TripsService} from '../trips/trips.service.js';
import {AuthService} from '../auth/auth.service.js';
import {ROLES} from '../auth/constants/roles.constants.js';

const INITIAL_ROUTES = [
    {routeOrigin: 'Oaxaca', routeDestination: 'Puebla', routePrice: 650},
    {
        routeOrigin: 'Chihuahua',
        routeDestination: 'Nuevo León',
        routePrice: 1200,
    },
    {
        routeOrigin: 'Baja California Norte',
        routeDestination: 'Baja California Sur',
        routePrice: 1500,
    },
    {routeOrigin: 'Chihuahua', routeDestination: 'CDMX', routePrice: 1800},
];

// Llena la base de datos la primera vez que se levanta el proyecto
@Injectable()
export class SeedService implements OnApplicationBootstrap {
    private readonly logger = new Logger(SeedService.name);

    constructor(
        private routesService: RoutesService,
        private tripsService: TripsService,
        private authService: AuthService,
    ) {}

    async onApplicationBootstrap() {
        await this.seedAdmin();
        await this.seedRoutes();
    }

    private async seedAdmin() {
        const userEmail = process.env.ADMIN_EMAIL ?? 'admin@chihuahuenos.com';
        const userPassword = process.env.ADMIN_PASSWORD ?? 'admin12345';
        try {
            await this.authService.registerUser({userEmail, userPassword, userFullName: 'Administrador'}, [
                ROLES.ADMIN,
            ]);
            this.logger.log(`Admin creado: ${userEmail}`);
        } catch {
            // Ya existía
        }
    }

    private async seedRoutes() {
        const routes = await this.routesService.findAll();
        if (routes.length > 0) return;

        for (const initialRoute of INITIAL_ROUTES) {
            const route = await this.routesService.create(initialRoute);
            // Tres salidas por ruta: mañana, pasado mañana y en tres días a las 8:00
            for (let day = 1; day <= 3; day++) {
                const departure = new Date();
                departure.setDate(departure.getDate() + day);
                departure.setHours(8, 0, 0, 0);
                await this.tripsService.create({
                    routeId: route.routeId,
                    tripDeparture: departure.toISOString(),
                    tripSeats: 40,
                });
            }
        }
        this.logger.log('Rutas y viajes iniciales creados');
    }
}

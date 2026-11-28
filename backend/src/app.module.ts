import {Module} from '@nestjs/common';
import {ConfigModule} from '@nestjs/config';
import {TypeOrmModule} from '@nestjs/typeorm';
import {AuthModule} from './auth/auth.module.js';
import {RoutesModule} from './routes/routes.module.js';
import {TripsModule} from './trips/trips.module.js';
import {TicketsModule} from './tickets/tickets.module.js';
import {SeedModule} from './seed/seed.module.js';

@Module({
    imports: [
        ConfigModule.forRoot(),
        TypeOrmModule.forRoot({
            type: 'postgres',
            host: process.env.DB_HOST ?? 'localhost',
            port: +(process.env.DB_PORT ?? '5432'),
            username: process.env.DB_USER ?? 'postgres',
            password: process.env.DB_PASSWORD ?? 'postgres',
            database: process.env.DB_NAME ?? 'chihuahuenos',
            autoLoadEntities: true,
            synchronize: true,
        }),
        AuthModule,
        RoutesModule,
        TripsModule,
        TicketsModule,
        SeedModule,
    ],
})
export class AppModule {}

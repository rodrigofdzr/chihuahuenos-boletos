import {Module} from '@nestjs/common';
import {SeedService} from './seed.service.js';
import {RoutesModule} from '../routes/routes.module.js';
import {TripsModule} from '../trips/trips.module.js';
import {AuthModule} from '../auth/auth.module.js';

@Module({
    imports: [RoutesModule, TripsModule, AuthModule],
    providers: [SeedService],
})
export class SeedModule {}

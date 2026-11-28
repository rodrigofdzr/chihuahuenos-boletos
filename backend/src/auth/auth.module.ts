import {Module} from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm';
import {JwtModule} from '@nestjs/jwt';
import {AuthService} from './auth.service.js';
import {AuthController} from './auth.controller.js';
import {User} from './entities/user.entity.js';
import {AwsModule} from '../aws/aws.module.js';
import {JWT_EXPIRATION, JWT_KEY} from './constants/jwt.constants.js';

@Module({
    imports: [
        TypeOrmModule.forFeature([User]),
        AwsModule,
        JwtModule.register({
            global: true,
            secret: JWT_KEY,
            signOptions: {expiresIn: JWT_EXPIRATION},
        }),
    ],
    controllers: [AuthController],
    providers: [AuthService],
    exports: [AuthService],
})
export class AuthModule {}

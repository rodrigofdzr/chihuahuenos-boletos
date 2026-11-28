import {applyDecorators, UseGuards} from '@nestjs/common';
import {Roles} from './roles.decorator.js';
import {AuthGuard} from '../guards/auth.guard.js';
import {RolesGuard} from '../guards/roles.guard.js';
import {ROLES} from '../constants/roles.constants.js';

// @Auth()                -> solo Admin
// @Auth(ROLES.CUSTOMER)  -> Customer y Admin
export const Auth = (...roles: ROLES[]) => {
    roles.push(ROLES.ADMIN);
    return applyDecorators(Roles(roles), UseGuards(AuthGuard, RolesGuard));
};

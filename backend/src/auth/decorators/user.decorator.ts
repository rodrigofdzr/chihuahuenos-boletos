import {createParamDecorator, ExecutionContext} from '@nestjs/common';

export interface JwtPayload {
    userId: string;
    userEmail: string;
    userRoles: string[];
}

export const UserData = createParamDecorator((data: unknown, ctx: ExecutionContext): JwtPayload => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
});

import {applyDecorators} from '@nestjs/common';
import {ApiBearerAuth, ApiResponse} from '@nestjs/swagger';

export const ApiAuth = () => {
    return applyDecorators(
        ApiBearerAuth(),
        ApiResponse({
            status: 401,
            description: 'Missing or invalid token',
        }),
        ApiResponse({
            status: 403,
            description: 'Missing role',
        }),
        ApiResponse({
            status: 500,
            description: 'Server error',
        }),
    );
};

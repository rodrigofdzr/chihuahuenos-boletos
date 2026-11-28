import {IsNumber, IsPositive, IsString, MaxLength} from 'class-validator';
import {ApiProperty} from '@nestjs/swagger';

export class CreateRouteDto {
    @ApiProperty({default: 'Oaxaca'})
    @IsString()
    @MaxLength(60)
    routeOrigin: string;

    @ApiProperty({default: 'Puebla'})
    @IsString()
    @MaxLength(60)
    routeDestination: string;

    @ApiProperty({default: 650})
    @IsNumber()
    @IsPositive()
    routePrice: number;
}

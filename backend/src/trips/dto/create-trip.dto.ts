import {IsDateString, IsInt, Max, Min} from 'class-validator';
import {ApiProperty} from '@nestjs/swagger';

export class CreateTripDto {
    @ApiProperty({default: 1})
    @IsInt()
    routeId: number;

    @ApiProperty({default: '2026-12-24T08:00:00-06:00'})
    @IsDateString()
    tripDeparture: string;

    @ApiProperty({default: 40})
    @IsInt()
    @Min(1)
    @Max(60)
    tripSeats: number;
}

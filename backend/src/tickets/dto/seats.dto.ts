import {ArrayMaxSize, ArrayNotEmpty, IsArray, IsInt} from 'class-validator';
import {ApiProperty} from '@nestjs/swagger';

export class SeatsDto {
    @ApiProperty({default: [1, 2]})
    @IsArray()
    @ArrayNotEmpty()
    @ArrayMaxSize(10)
    @IsInt({each: true})
    seatIds: number[];
}

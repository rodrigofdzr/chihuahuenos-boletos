import {IsEmail, IsString, MaxLength, MinLength} from 'class-validator';
import {ApiProperty} from '@nestjs/swagger';

export class CreateUserDto {
    @ApiProperty({default: 'cliente@gmail.com'})
    @IsEmail()
    userEmail: string;

    @ApiProperty({default: 'password123'})
    @IsString()
    @MinLength(8)
    userPassword: string;

    @ApiProperty({default: 'Juan Pérez'})
    @IsString()
    @MaxLength(80)
    userFullName: string;
}

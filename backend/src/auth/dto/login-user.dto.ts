import {IsEmail, IsString} from 'class-validator';
import {ApiProperty} from '@nestjs/swagger';

export class LoginUserDto {
    @ApiProperty({default: 'cliente@gmail.com'})
    @IsEmail()
    userEmail: string;

    @ApiProperty({default: 'password123'})
    @IsString()
    userPassword: string;
}

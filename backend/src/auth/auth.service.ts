import {ConflictException, Injectable, NotFoundException, UnauthorizedException} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {JwtService} from '@nestjs/jwt';
import {IsNull, Not, Repository} from 'typeorm';
import bcrypt from 'bcrypt';
import {User} from './entities/user.entity.js';
import {CreateUserDto} from './dto/create-user.dto.js';
import {LoginUserDto} from './dto/login-user.dto.js';
import {JwtPayload} from './decorators/user.decorator.js';
import {ROLES} from './constants/roles.constants.js';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User) private userRepository: Repository<User>,
        private jwtService: JwtService,
    ) {}

    async registerUser(createUserDto: CreateUserDto, roles: ROLES[] = [ROLES.CUSTOMER]) {
        const exists = await this.userRepository.findOneBy({
            userEmail: createUserDto.userEmail,
        });
        if (exists) throw new ConflictException('Ese correo ya está registrado');

        const user = await this.userRepository.save({
            ...createUserDto,
            userPassword: bcrypt.hashSync(createUserDto.userPassword, 10),
            userRoles: roles,
        });
        return this.findOne(user.userId);
    }

    async loginUser(loginUserDto: LoginUserDto) {
        const user = await this.userRepository.findOne({
            where: {userEmail: loginUserDto.userEmail},
            select: {
                userId: true,
                userEmail: true,
                userPassword: true,
                userRoles: true,
            },
        });
        if (!user || !bcrypt.compareSync(loginUserDto.userPassword, user.userPassword)) {
            throw new UnauthorizedException('Correo o contraseña incorrectos');
        }

        const payload: JwtPayload = {
            userId: user.userId,
            userEmail: user.userEmail,
            userRoles: user.userRoles,
        };
        return {token: this.jwtService.sign(payload)};
    }

    async findOne(userId: string) {
        const user = await this.userRepository.findOneBy({userId});
        if (!user) throw new NotFoundException('Usuario no encontrado');
        return user;
    }

    // ---------- BONUS: verificación de identidad ----------

    async saveIdentityDocument(userId: string, fileName: string) {
        const user = await this.findOne(userId);
        user.identityDocument = fileName;
        user.identityVerified = false;
        return this.userRepository.save(user);
    }

    findPendingIdentities() {
        return this.userRepository.find({
            where: {identityDocument: Not(IsNull()), identityVerified: false},
        });
    }

    async verifyIdentity(userId: string) {
        const user = await this.findOne(userId);
        if (!user.identityDocument) throw new NotFoundException('El usuario no ha subido documento');
        user.identityVerified = true;
        return this.userRepository.save(user);
    }
}

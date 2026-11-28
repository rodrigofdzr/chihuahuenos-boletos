import {
    BadRequestException,
    Body,
    Controller,
    Get,
    NotFoundException,
    Param,
    ParseUUIDPipe,
    Patch,
    Post,
    UploadedFile,
    UseInterceptors,
} from '@nestjs/common';
import {FileInterceptor} from '@nestjs/platform-express';
import {ApiTags} from '@nestjs/swagger';
import {ApiAuth} from './decorators/api.decorator.js';
import {ALLOWED_FILE_TYPES, IDENTITIES_FOLDER, MAX_FILE_SIZE} from './constants/uploads.constants.js';
import {AwsService} from '../aws/aws.service.js';
import {AuthService} from './auth.service.js';
import {CreateUserDto} from './dto/create-user.dto.js';
import {LoginUserDto} from './dto/login-user.dto.js';
import {Auth} from './decorators/auth.decorator.js';
import {type JwtPayload, UserData} from './decorators/user.decorator.js';
import {ROLES} from './constants/roles.constants.js';

@ApiAuth()
@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly awsService: AwsService,
    ) {}

    @Post('signup')
    signup(@Body() createUserDto: CreateUserDto) {
        return this.authService.registerUser(createUserDto);
    }

    @Post('login')
    login(@Body() loginUserDto: LoginUserDto) {
        return this.authService.loginUser(loginUserDto);
    }

    @Auth(ROLES.CUSTOMER)
    @Get('me')
    me(@UserData() user: JwtPayload) {
        return this.authService.findOne(user.userId);
    }

    // ---------- BONUS: verificación de identidad ----------

    @Auth(ROLES.CUSTOMER)
    @Post('identity')
    @UseInterceptors(
        FileInterceptor('file', {
            limits: {fileSize: MAX_FILE_SIZE},
            fileFilter: (req, file, callback) => {
                if (!ALLOWED_FILE_TYPES.includes(file.mimetype)) {
                    return callback(new BadRequestException('Solo se aceptan JPG, PNG o PDF'), false);
                }
                callback(null, true);
            },
        }),
    )
    async uploadIdentity(@UserData() user: JwtPayload, @UploadedFile() file: Express.Multer.File) {
        if (!file) throw new BadRequestException('Falta el archivo');
        const key = await this.awsService.uploadFile(file, IDENTITIES_FOLDER);
        return this.authService.saveIdentityDocument(user.userId, key);
    }

    @Auth()
    @Get('identity/pending')
    findPendingIdentities() {
        return this.authService.findPendingIdentities();
    }

    @Auth()
    @Get('identity/:userId')
    async getIdentityDocument(@Param('userId', ParseUUIDPipe) userId: string) {
        const user = await this.authService.findOne(userId);
        if (!user.identityDocument) throw new NotFoundException('El usuario no ha subido documento');
        return {url: await this.awsService.getFileUrl(user.identityDocument)};
    }

    @Auth()
    @Patch('identity/:userId/verify')
    verifyIdentity(@Param('userId', ParseUUIDPipe) userId: string) {
        return this.authService.verifyIdentity(userId);
    }
}

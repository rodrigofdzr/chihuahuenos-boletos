import {Injectable} from '@nestjs/common';
import {GetObjectCommand, PutObjectCommand, S3Client} from '@aws-sdk/client-s3';
import {getSignedUrl} from '@aws-sdk/s3-request-presigner';
import {extname} from 'path';

@Injectable()
export class AwsService {
    private bucket = process.env.AWS_BUCKET ?? '';
    private s3 = new S3Client({
        region: process.env.AWS_REGION ?? 'us-east-2',
        credentials: {
            accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? '',
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? '',
        },
    });

    // Sube el archivo al bucket y regresa su llave (ej. "identities/1732212345.pdf")
    async uploadFile(file: Express.Multer.File, folder: string) {
        const key = `${folder}/${Date.now()}${extname(file.originalname)}`;
        await this.s3.send(
            new PutObjectCommand({
                Bucket: this.bucket,
                Key: key,
                Body: file.buffer,
                ContentType: file.mimetype,
            }),
        );
        return key;
    }

    // Las identificaciones son privadas: en lugar de una URL pública
    // generamos un enlace que solo funciona durante 5 minutos
    getFileUrl(key: string) {
        return getSignedUrl(this.s3, new GetObjectCommand({Bucket: this.bucket, Key: key}), {expiresIn: 60 * 5});
    }
}

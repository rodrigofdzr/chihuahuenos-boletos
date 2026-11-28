import {Column, Entity, PrimaryGeneratedColumn} from 'typeorm';
import {ROLES} from '../constants/roles.constants.js';

@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid')
    userId: string;

    @Column('text', {unique: true})
    userEmail: string;

    @Column('text', {select: false})
    userPassword: string;

    @Column('text')
    userFullName: string;

    @Column('simple-array', {default: ROLES.CUSTOMER})
    userRoles: string[];

    // BONUS: documento de identidad (llave del archivo en el bucket de S3)
    @Column('text', {nullable: true})
    identityDocument: string | null;

    @Column('boolean', {default: false})
    identityVerified: boolean;
}

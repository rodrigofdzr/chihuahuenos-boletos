'use server';
import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {TOKEN_NAME} from '@/constants';

export async function logout() {
    cookies().delete(TOKEN_NAME);
    redirect('/login');
}

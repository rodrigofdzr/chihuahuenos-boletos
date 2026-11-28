'use server';
import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {API_URL, TOKEN_NAME} from '@/constants';
import {getErrorMessage} from '@/helpers/api';
import {FormState} from '@/entities';

export async function login(formData: FormData): Promise<FormState> {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            userEmail: formData.get('userEmail'),
            userPassword: formData.get('userPassword'),
        }),
        cache: 'no-store',
    });
    if (!response.ok) return {error: await getErrorMessage(response)};

    const {token} = await response.json();
    cookies().set(TOKEN_NAME, token, {
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7,
    });
    redirect('/dashboard');
}

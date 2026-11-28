'use server';
import {API_URL} from '@/constants';
import {getErrorMessage} from '@/helpers/api';
import {FormState} from '@/entities';
import {login} from './login';

export async function signup(formData: FormData): Promise<FormState> {
    if (formData.get('userPassword') !== formData.get('confirmPassword')) {
        return {error: 'Las contraseñas no coinciden'};
    }
    const response = await fetch(`${API_URL}/auth/signup`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            userFullName: formData.get('userFullName'),
            userEmail: formData.get('userEmail'),
            userPassword: formData.get('userPassword'),
        }),
        cache: 'no-store',
    });
    if (!response.ok) return {error: await getErrorMessage(response)};

    // Si se registró bien, iniciamos sesión de una vez
    return login(formData);
}

'use server';
import {revalidatePath} from 'next/cache';
import {apiFetch, getErrorMessage} from '@/helpers/api';
import {FormState} from '@/entities';

export async function createRoute(formData: FormData): Promise<FormState> {
    const response = await apiFetch('/routes', {
        method: 'POST',
        body: JSON.stringify({
            routeOrigin: formData.get('routeOrigin'),
            routeDestination: formData.get('routeDestination'),
            routePrice: Number(formData.get('routePrice')),
        }),
    });
    if (!response.ok) return {error: await getErrorMessage(response)};

    revalidatePath('/dashboard', 'layout');
    return {success: 'Ruta creada'};
}

'use server';
import {revalidatePath} from 'next/cache';
import {apiFetch, getErrorMessage} from '@/helpers/api';
import {FormState} from '@/entities';

export async function createTrip(formData: FormData): Promise<FormState> {
    const departure = formData.get('tripDeparture');
    if (!departure) return {error: 'Indica la fecha y hora de salida'};

    const response = await apiFetch('/trips', {
        method: 'POST',
        body: JSON.stringify({
            routeId: Number(formData.get('routeId')),
            // El input datetime-local no trae zona horaria: usamos la del centro de México
            tripDeparture: `${departure}:00-06:00`,
            tripSeats: Number(formData.get('tripSeats')),
        }),
    });
    if (!response.ok) return {error: await getErrorMessage(response)};

    revalidatePath('/dashboard', 'layout');
    return {success: 'Viaje creado'};
}

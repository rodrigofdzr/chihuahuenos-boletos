'use server';
import {revalidatePath} from 'next/cache';
import {apiFetch, getErrorMessage} from '@/helpers/api';
import {FormState} from '@/entities';

// Aparta el asiento en cuanto el cliente lo selecciona, así nadie más puede tomarlo
export async function reserveSeat(tripId: number, seatId: number): Promise<FormState> {
    const response = await apiFetch('/tickets/reserve', {
        method: 'POST',
        body: JSON.stringify({seatIds: [seatId]}),
    });
    revalidatePath(`/dashboard/viajes/${tripId}`);
    if (!response.ok) return {error: await getErrorMessage(response)};
    return {};
}

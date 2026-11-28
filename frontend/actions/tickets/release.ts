'use server';
import {revalidatePath} from 'next/cache';
import {apiFetch, getErrorMessage} from '@/helpers/api';
import {FormState} from '@/entities';

export async function releaseSeat(tripId: number, seatId: number): Promise<FormState> {
    const response = await apiFetch('/tickets/release', {
        method: 'POST',
        body: JSON.stringify({seatIds: [seatId]}),
    });
    revalidatePath(`/dashboard/viajes/${tripId}`);
    if (!response.ok) return {error: await getErrorMessage(response)};
    return {};
}

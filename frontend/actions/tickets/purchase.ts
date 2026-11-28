'use server';
import {revalidatePath} from 'next/cache';
import {redirect} from 'next/navigation';
import {apiFetch, getErrorMessage} from '@/helpers/api';
import {FormState} from '@/entities';

export async function purchaseSeats(tripId: number, seatIds: number[]): Promise<FormState> {
    const response = await apiFetch('/tickets/purchase', {
        method: 'POST',
        body: JSON.stringify({seatIds}),
    });
    revalidatePath(`/dashboard/viajes/${tripId}`);
    if (!response.ok) return {error: await getErrorMessage(response)};
    redirect('/dashboard/boletos?compra=ok');
}

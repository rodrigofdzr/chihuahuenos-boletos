'use server';
import {revalidatePath} from 'next/cache';
import {apiFetch} from '@/helpers/api';

export async function verifyIdentity(formData: FormData) {
    await apiFetch(`/auth/identity/${formData.get('userId')}/verify`, {method: 'PATCH'});
    revalidatePath('/dashboard/admin');
}

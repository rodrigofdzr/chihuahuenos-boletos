'use server';
import {revalidatePath} from 'next/cache';
import {apiFetch, getErrorMessage} from '@/helpers/api';
import {FormState} from '@/entities';

export async function uploadIdentity(formData: FormData): Promise<FormState> {
    const file = formData.get('file');
    if (!(file instanceof File) || file.size === 0) return {error: 'Selecciona un archivo'};

    const body = new FormData();
    body.append('file', file);
    const response = await apiFetch('/auth/identity', {method: 'POST', body});
    if (!response.ok) return {error: await getErrorMessage(response)};

    revalidatePath('/dashboard/perfil');
    return {success: 'Documento enviado. Un administrador lo revisará pronto.'};
}

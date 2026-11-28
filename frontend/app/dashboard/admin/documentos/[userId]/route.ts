import {redirect} from 'next/navigation';
import {apiFetch} from '@/helpers/api';

// La API nos da un enlace temporal de S3 (dura 5 minutos) y mandamos al admin ahí
export async function GET(request: Request, {params}: {params: {userId: string}}) {
    const response = await apiFetch(`/auth/identity/${params.userId}`);
    if (!response.ok) return new Response('No se encontró el documento', {status: response.status});
    const {url} = await response.json();
    redirect(url);
}

import {API_URL} from '@/constants';
import {AuthHeaders} from '@/helpers/authHeaders';

// fetch al backend con el token del usuario y sin caché (los asientos cambian todo el tiempo)
export function apiFetch(path: string, init: RequestInit = {}) {
    return fetch(`${API_URL}${path}`, {
        ...init,
        cache: 'no-store',
        headers: {
            ...AuthHeaders(),
            ...(init.body && !(init.body instanceof FormData) ? {'Content-Type': 'application/json'} : {}),
            ...init.headers,
        },
    });
}

// Nest regresa {message: string | string[]} cuando algo falla
export async function getErrorMessage(response: Response) {
    try {
        const {message} = await response.json();
        return Array.isArray(message) ? message.join(', ') : message;
    } catch {
        return 'Ocurrió un error, intenta de nuevo';
    }
}

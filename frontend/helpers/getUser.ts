import {cache} from 'react';
import {apiFetch} from '@/helpers/api';
import {User} from '@/entities';

export const getUser = cache(async (): Promise<User | null> => {
    const response = await apiFetch('/auth/me');
    if (!response.ok) return null;
    return response.json();
});

export const isAdmin = (user: User | null) => !!user?.userRoles.includes('Admin');

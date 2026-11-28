'use client';
import {Button} from '@nextui-org/react';

export default function DashboardError({reset}: {reset: () => void}) {
    return (
        <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 text-center">
            <h2 className="text-2xl font-semibold">No pudimos cargar esta página</h2>
            <p className="text-stone-500">Revisa que la API esté encendida e intenta de nuevo.</p>
            <Button color="primary" onPress={reset}>Reintentar</Button>
        </div>
    );
}

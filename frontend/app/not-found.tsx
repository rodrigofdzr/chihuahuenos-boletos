import Link from 'next/link';

export default function NotFound() {
    return (
        <main className="grid min-h-[60vh] place-items-center text-center">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold">No encontramos esa página</h1>
                <Link href="/dashboard" className="text-amber-700 hover:underline">Volver a las rutas</Link>
            </div>
        </main>
    );
}

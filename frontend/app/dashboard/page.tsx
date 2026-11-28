import Link from 'next/link';
import {Card, CardBody} from '@nextui-org/react';
import {FaArrowRight} from 'react-icons/fa';
import {apiFetch} from '@/helpers/api';
import {formatMoney} from '@/helpers/format';
import {Route} from '@/entities';

export default async function RoutesPage() {
    const routes: Route[] = await (await apiFetch('/routes')).json();

    return (
        <section className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold">¿A dónde viajas?</h1>
                <p className="text-stone-500">Elige una ruta para ver las próximas salidas.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
                {routes.map((route) => (
                    <Link key={route.routeId} href={`/dashboard/rutas/${route.routeId}`}>
                        <Card isHoverable className="h-full">
                            <CardBody className="flex flex-row items-center justify-between gap-4 p-6">
                                <div className="flex flex-col gap-1">
                                    <span className="text-xs uppercase tracking-wide text-stone-400">Origen</span>
                                    <span className="font-semibold">{route.routeOrigin}</span>
                                </div>
                                <FaArrowRight className="shrink-0 text-amber-600" />
                                <div className="flex flex-col gap-1 text-right">
                                    <span className="text-xs uppercase tracking-wide text-stone-400">Destino</span>
                                    <span className="font-semibold">{route.routeDestination}</span>
                                </div>
                            </CardBody>
                            <div className="border-t border-stone-100 px-6 py-3 text-sm text-stone-500">
                                Desde <b className="text-stone-800">{formatMoney(route.routePrice)}</b>
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>
        </section>
    );
}

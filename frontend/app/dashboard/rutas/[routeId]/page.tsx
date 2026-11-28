import Link from 'next/link';
import {notFound} from 'next/navigation';
import {Button, Card, CardBody, Chip} from '@nextui-org/react';
import {apiFetch} from '@/helpers/api';
import {formatDate, formatMoney} from '@/helpers/format';
import {Route, Trip} from '@/entities';

export default async function RouteTripsPage({params}: {params: {routeId: string}}) {
    const routeResponse = await apiFetch(`/routes/${params.routeId}`);
    if (!routeResponse.ok) notFound();
    const route: Route = await routeResponse.json();
    const trips: Trip[] = await (await apiFetch(`/trips?routeId=${route.routeId}`)).json();

    return (
        <section className="flex flex-col gap-6">
            <div>
                <Link href="/dashboard" className="text-sm text-amber-700 hover:underline">← Todas las rutas</Link>
                <h1 className="text-3xl font-bold">{route.routeOrigin} → {route.routeDestination}</h1>
                <p className="text-stone-500">{formatMoney(route.routePrice)} por asiento</p>
            </div>

            {trips.length === 0 && <p className="text-stone-500">No hay salidas programadas para esta ruta.</p>}

            <div className="flex flex-col gap-3">
                {trips.map((trip) => (
                    <Card key={trip.tripId}>
                        <CardBody className="flex flex-row flex-wrap items-center justify-between gap-4 p-5">
                            <div>
                                <p className="font-semibold first-letter:uppercase">{formatDate(trip.tripDeparture)}</p>
                                <Chip size="sm" variant="flat" color={trip.availableSeats > 0 ? 'success' : 'danger'}>
                                    {trip.availableSeats} de {trip.totalSeats} asientos libres
                                </Chip>
                            </div>
                            <Button
                                as={Link}
                                href={`/dashboard/viajes/${trip.tripId}`}
                                color="primary"
                                isDisabled={trip.availableSeats === 0}
                            >
                                Elegir asientos
                            </Button>
                        </CardBody>
                    </Card>
                ))}
            </div>
        </section>
    );
}

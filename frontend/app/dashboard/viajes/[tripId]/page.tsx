import Link from 'next/link';
import {notFound} from 'next/navigation';
import {apiFetch} from '@/helpers/api';
import {formatDate} from '@/helpers/format';
import {TripDetail} from '@/entities';
import SeatPicker from './_components/SeatPicker';

export default async function TripPage({params}: {params: {tripId: string}}) {
    const response = await apiFetch(`/trips/${params.tripId}`);
    if (!response.ok) notFound();
    const trip: TripDetail = await response.json();

    return (
        <section className="flex flex-col gap-6">
            <div>
                <Link href={`/dashboard/rutas/${trip.route.routeId}`} className="text-sm text-amber-700 hover:underline">
                    ← Otras salidas
                </Link>
                <h1 className="text-3xl font-bold">{trip.route.routeOrigin} → {trip.route.routeDestination}</h1>
                <p className="first-letter:uppercase text-stone-500">{formatDate(trip.tripDeparture)}</p>
            </div>
            <SeatPicker trip={trip} />
        </section>
    );
}

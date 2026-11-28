'use client';
import {useEffect, useState, useTransition} from 'react';
import {useRouter} from 'next/navigation';
import {Button, Card, CardBody, CardHeader, Divider} from '@nextui-org/react';
import {reserveSeat} from '@/actions/tickets/reserve';
import {releaseSeat} from '@/actions/tickets/release';
import {purchaseSeats} from '@/actions/tickets/purchase';
import {formatMoney, formatTime} from '@/helpers/format';
import {FormState, Seat, TripDetail} from '@/entities';

const REFRESH_EVERY_MS = 5000;
const SEATS_PER_ROW = 4;

const seatStyles = {
    available: 'bg-white border-stone-300 hover:border-amber-500 hover:bg-amber-50',
    mine: 'bg-amber-600 border-amber-700 text-white',
    taken: 'bg-stone-200 border-stone-200 text-stone-400 cursor-not-allowed',
};

export default function SeatPicker({trip}: {trip: TripDetail}) {
    const router = useRouter();
    const [pending, startTransition] = useTransition();
    const [error, setError] = useState('');

    // Recarga el mapa cada pocos segundos para ver los asientos que apartan otras personas
    useEffect(() => {
        const interval = setInterval(() => router.refresh(), REFRESH_EVERY_MS);
        return () => clearInterval(interval);
    }, [router]);

    const mySeats = trip.seats.filter((seat) => seat.seatState === 'mine');
    const total = mySeats.length * trip.route.routePrice;
    const expiresAt = mySeats.map((seat) => seat.reservedUntil!).sort()[0];

    const run = (action: () => Promise<FormState>) => {
        setError('');
        startTransition(async () => {
            const result = await action();
            if (result?.error) setError(result.error);
        });
    };

    const handleSeatClick = (seat: Seat) => {
        if (seat.seatState === 'available') run(() => reserveSeat(trip.tripId, seat.seatId));
        if (seat.seatState === 'mine') run(() => releaseSeat(trip.tripId, seat.seatId));
    };

    const rows: Seat[][] = [];
    for (let i = 0; i < trip.seats.length; i += SEATS_PER_ROW) {
        rows.push(trip.seats.slice(i, i + SEATS_PER_ROW));
    }

    return (
        <div className="grid gap-6 md:grid-cols-[auto_1fr]">
            <Card className="w-fit justify-self-center">
                <CardHeader className="justify-center text-sm text-stone-500">Frente del autobús</CardHeader>
                <Divider />
                <CardBody className="flex flex-col gap-2 p-5">
                    {rows.map((row, index) => (
                        <div key={index} className="flex gap-2">
                            {row.map((seat, seatIndex) => (
                                <button
                                    key={seat.seatId}
                                    type="button"
                                    disabled={pending || seat.seatState === 'taken'}
                                    onClick={() => handleSeatClick(seat)}
                                    aria-label={`Asiento ${seat.seatNumber}`}
                                    className={`h-11 w-11 rounded-lg border-2 text-sm font-medium transition ${seatStyles[seat.seatState]} ${seatIndex === 2 ? 'ml-6' : ''}`}
                                >
                                    {seat.seatNumber}
                                </button>
                            ))}
                        </div>
                    ))}
                </CardBody>
                <Divider />
                <div className="flex justify-center gap-4 p-3 text-xs text-stone-500">
                    <Legend className={seatStyles.available} label="Libre" />
                    <Legend className={seatStyles.mine} label="Tuyo" />
                    <Legend className={seatStyles.taken} label="Ocupado" />
                </div>
            </Card>

            <Card className="h-fit md:sticky md:top-6">
                <CardHeader className="text-lg font-semibold">Tu selección</CardHeader>
                <Divider />
                <CardBody className="flex flex-col gap-4">
                    {mySeats.length === 0 ? (
                        <p className="text-stone-500">Toca un asiento libre para apartarlo.</p>
                    ) : (
                        <>
                            <p>
                                Asientos: <b>{mySeats.map((seat) => seat.seatNumber).join(', ')}</b>
                            </p>
                            <p className="text-sm text-stone-500">
                                Apartados a tu nombre hasta las <b>{formatTime(expiresAt)}</b>; nadie más puede
                                elegirlos mientras tanto
                            </p>
                            <p className="text-2xl font-bold">{formatMoney(total)}</p>
                        </>
                    )}
                    {error && <p className="text-sm text-danger">{error}</p>}
                    <Button
                        color="primary"
                        size="lg"
                        isDisabled={mySeats.length === 0}
                        isLoading={pending}
                        onPress={() => run(() => purchaseSeats(trip.tripId, mySeats.map((seat) => seat.seatId)))}
                    >
                        Comprar {mySeats.length > 0 && `${mySeats.length} boleto${mySeats.length > 1 ? 's' : ''}`}
                    </Button>
                </CardBody>
            </Card>
        </div>
    );
}

function Legend({className, label}: {className: string; label: string}) {
    return (
        <span className="flex items-center gap-1">
            <span className={`h-4 w-4 rounded border-2 ${className}`} /> {label}
        </span>
    );
}

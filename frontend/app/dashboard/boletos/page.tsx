import {Card, CardBody, Chip} from '@nextui-org/react';
import {FaTicketAlt} from 'react-icons/fa';
import {apiFetch} from '@/helpers/api';
import {formatDate, formatMoney} from '@/helpers/format';
import {Ticket} from '@/entities';

export default async function TicketsPage({searchParams}: {searchParams: {compra?: string}}) {
    const tickets: Ticket[] = await (await apiFetch('/tickets/me')).json();

    return (
        <section className="flex flex-col gap-6">
            <h1 className="text-3xl font-bold">Mis boletos</h1>
            {searchParams.compra === 'ok' && (
                <p className="rounded-lg bg-success-50 p-4 text-success-700">¡Compra realizada! Aquí están tus boletos.</p>
            )}
            {tickets.length === 0 && <p className="text-stone-500">Todavía no has comprado boletos.</p>}

            <div className="grid gap-4 sm:grid-cols-2">
                {tickets.map((ticket) => {
                    const {route} = ticket.seat.trip;
                    return (
                        <Card key={ticket.ticketId}>
                            <CardBody className="flex flex-col gap-2 p-5">
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 font-semibold">
                                        <FaTicketAlt className="text-amber-600" />
                                        {route.routeOrigin} → {route.routeDestination}
                                    </span>
                                    <Chip size="sm" color="primary">Asiento {ticket.seat.seatNumber}</Chip>
                                </div>
                                <p className="first-letter:uppercase text-stone-600">{formatDate(ticket.seat.trip.tripDeparture)}</p>
                                <div className="flex justify-between text-sm text-stone-500">
                                    <span>Folio: {ticket.ticketId.slice(0, 8).toUpperCase()}</span>
                                    <span>{formatMoney(ticket.ticketPrice)}</span>
                                </div>
                            </CardBody>
                        </Card>
                    );
                })}
            </div>
        </section>
    );
}

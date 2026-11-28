export interface User {
    userId: string;
    userEmail: string;
    userFullName: string;
    userRoles: string[];
    identityDocument: string | null;
    identityVerified: boolean;
}

export interface Route {
    routeId: number;
    routeOrigin: string;
    routeDestination: string;
    routePrice: number;
}

export interface Trip {
    tripId: number;
    tripDeparture: string;
    route: Route;
    totalSeats: number;
    availableSeats: number;
}

export type SeatState = 'available' | 'mine' | 'taken';

export interface Seat {
    seatId: number;
    seatNumber: number;
    seatState: SeatState;
    reservedUntil: string | null;
}

export interface TripDetail {
    tripId: number;
    tripDeparture: string;
    route: Route;
    seats: Seat[];
}

export interface Ticket {
    ticketId: string;
    ticketPrice: number;
    ticketCreatedAt: string;
    seat: {
        seatNumber: number;
        trip: {tripId: number; tripDeparture: string; route: Route};
    };
}

// Lo que regresan las server actions para mostrar mensajes en los formularios
export interface FormState {
    error?: string;
    success?: string;
}

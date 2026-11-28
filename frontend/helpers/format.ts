const TIME_ZONE = 'America/Mexico_City';

export const formatMoney = (amount: number) =>
    amount.toLocaleString('es-MX', {style: 'currency', currency: 'MXN'});

export const formatDate = (date: string) =>
    new Date(date).toLocaleString('es-MX', {
        timeZone: TIME_ZONE,
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        hour: '2-digit',
        minute: '2-digit',
    });

export const formatTime = (date: string) =>
    new Date(date).toLocaleTimeString('es-MX', {timeZone: TIME_ZONE, hour: '2-digit', minute: '2-digit'});

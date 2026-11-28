'use client';
import {Select, SelectItem} from '@nextui-org/react';
import {Route} from '@/entities';

export default function RouteSelect({routes}: {routes: Route[]}) {
    return (
        <Select label="Ruta" name="routeId" isRequired>
            {routes.map((route) => (
                <SelectItem key={route.routeId}>{`${route.routeOrigin} → ${route.routeDestination}`}</SelectItem>
            ))}
        </Select>
    );
}

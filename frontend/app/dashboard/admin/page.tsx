import {redirect} from 'next/navigation';
import {Button, Card, CardBody, CardHeader, Divider, Input} from '@nextui-org/react';
import ActionForm from '@/components/ActionForm';
import RouteSelect from './_components/RouteSelect';
import {createRoute} from '@/actions/admin/createRoute';
import {createTrip} from '@/actions/admin/createTrip';
import {verifyIdentity} from '@/actions/admin/verifyIdentity';
import {apiFetch} from '@/helpers/api';
import {getUser, isAdmin} from '@/helpers/getUser';
import {Route, User} from '@/entities';

export default async function AdminPage() {
    if (!isAdmin(await getUser())) redirect('/dashboard');

    const routes: Route[] = await (await apiFetch('/routes')).json();
    const pendingUsers: User[] = await (await apiFetch('/auth/identity/pending')).json();

    return (
        <section className="flex flex-col gap-6">
            <h1 className="text-3xl font-bold">Administración</h1>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader className="font-semibold">Nueva ruta</CardHeader>
                    <Divider />
                    <CardBody>
                        <ActionForm action={createRoute}>
                            <Input label="Origen" name="routeOrigin" isRequired />
                            <Input label="Destino" name="routeDestination" isRequired />
                            <Input label="Precio por asiento" name="routePrice" type="number" min={1} step="0.01" isRequired startContent="$" />
                            <Button type="submit" color="primary">Crear ruta</Button>
                        </ActionForm>
                    </CardBody>
                </Card>

                <Card>
                    <CardHeader className="font-semibold">Nueva salida</CardHeader>
                    <Divider />
                    <CardBody>
                        <ActionForm action={createTrip}>
                            <RouteSelect routes={routes} />
                            <Input label="Fecha y hora de salida" name="tripDeparture" type="datetime-local" placeholder=" " isRequired />
                            <Input label="Número de asientos" name="tripSeats" type="number" min={1} max={60} defaultValue="40" isRequired />
                            <Button type="submit" color="primary">Crear salida</Button>
                        </ActionForm>
                    </CardBody>
                </Card>
            </div>

            <Card>
                <CardHeader className="font-semibold">Identidades por verificar</CardHeader>
                <Divider />
                <CardBody className="flex flex-col gap-3">
                    {pendingUsers.length === 0 && <p className="text-stone-500">No hay documentos pendientes.</p>}
                    {pendingUsers.map((user) => (
                        <div key={user.userId} className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-stone-50 p-3">
                            <div>
                                <p className="font-medium">{user.userFullName}</p>
                                <p className="text-sm text-stone-500">{user.userEmail}</p>
                            </div>
                            <div className="flex gap-2">
                                <Button as="a" href={`/dashboard/admin/documentos/${user.userId}`} target="_blank" size="sm" variant="flat">
                                    Ver documento
                                </Button>
                                <form action={verifyIdentity}>
                                    <input type="hidden" name="userId" value={user.userId} />
                                    <Button type="submit" size="sm" color="success">Verificar</Button>
                                </form>
                            </div>
                        </div>
                    ))}
                </CardBody>
            </Card>
        </section>
    );
}

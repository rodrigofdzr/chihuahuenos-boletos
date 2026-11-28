import {Button, Card, CardBody, CardHeader, Chip, Divider} from '@nextui-org/react';
import ActionForm from '@/components/ActionForm';
import {uploadIdentity} from '@/actions/identity/upload';
import {getUser} from '@/helpers/getUser';

export default async function ProfilePage() {
    const user = (await getUser())!;

    const status = user.identityVerified
        ? {color: 'success' as const, label: 'Identidad verificada'}
        : user.identityDocument
          ? {color: 'warning' as const, label: 'En revisión'}
          : {color: 'default' as const, label: 'Sin documento'};

    return (
        <section className="flex max-w-xl flex-col gap-6">
            <h1 className="text-3xl font-bold">Mi perfil</h1>
            <Card>
                <CardBody className="gap-1">
                    <p className="text-lg font-semibold">{user.userFullName}</p>
                    <p className="text-stone-500">{user.userEmail}</p>
                </CardBody>
            </Card>

            <Card>
                <CardHeader className="flex justify-between">
                    <span className="font-semibold">Verificación de identidad</span>
                    <Chip color={status.color} variant="flat">{status.label}</Chip>
                </CardHeader>
                <Divider />
                <CardBody>
                    <ActionForm action={uploadIdentity}>
                        <p className="text-sm text-stone-500">
                            Sube una foto o PDF de tu INE o pasaporte (JPG, PNG o PDF, máximo 5 MB).
                        </p>
                        <input
                            type="file"
                            name="file"
                            accept="image/jpeg,image/png,application/pdf"
                            required
                            className="text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-amber-100 file:px-4 file:py-2 file:text-amber-800"
                        />
                        <Button type="submit" color="primary" className="self-start">
                            {user.identityDocument ? 'Reemplazar documento' : 'Enviar documento'}
                        </Button>
                    </ActionForm>
                </CardBody>
            </Card>
        </section>
    );
}

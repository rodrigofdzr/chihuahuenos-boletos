import {Button, Input, Link} from '@nextui-org/react';
import ActionForm from '@/components/ActionForm';
import {login} from '@/actions/auth/login';

export default function LoginPage() {
    return (
        <ActionForm action={login}>
            <h1 className="text-2xl font-semibold">Iniciar sesión</h1>
            <Input label="Correo" name="userEmail" type="email" isRequired />
            <Input label="Contraseña" name="userPassword" type="password" isRequired />
            <Button color="primary" type="submit">Entrar</Button>
            <p className="text-center text-sm">
                ¿No tienes cuenta? <Link href="/signup" size="sm">Regístrate</Link>
            </p>
        </ActionForm>
    );
}

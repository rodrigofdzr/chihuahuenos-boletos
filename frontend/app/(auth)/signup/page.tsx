import {Button, Input, Link} from '@nextui-org/react';
import ActionForm from '@/components/ActionForm';
import {signup} from '@/actions/auth/signup';

export default function SignupPage() {
    return (
        <ActionForm action={signup}>
            <h1 className="text-2xl font-semibold">Crear cuenta</h1>
            <Input label="Nombre completo" name="userFullName" isRequired />
            <Input label="Correo" name="userEmail" type="email" isRequired />
            <Input label="Contraseña" name="userPassword" type="password" minLength={8} isRequired description="Mínimo 8 caracteres" />
            <Input label="Confirmar contraseña" name="confirmPassword" type="password" isRequired />
            <Button color="primary" type="submit">Registrarme</Button>
            <p className="text-center text-sm">
                ¿Ya tienes cuenta? <Link href="/login" size="sm">Inicia sesión</Link>
            </p>
        </ActionForm>
    );
}

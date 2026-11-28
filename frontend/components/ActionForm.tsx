'use client';
import {ReactNode, useRef, useState, useTransition} from 'react';
import {FormState} from '@/entities';

// Formulario que llama a una server action y muestra el error o el éxito que regrese
export default function ActionForm({
    action,
    children,
    className = 'flex flex-col gap-4',
}: {
    action: (formData: FormData) => Promise<FormState>;
    children: ReactNode;
    className?: string;
}) {
    const [state, setState] = useState<FormState>({});
    const [pending, startTransition] = useTransition();
    const formRef = useRef<HTMLFormElement>(null);

    const handleAction = (formData: FormData) => {
        startTransition(async () => {
            const result = await action(formData);
            setState(result ?? {});
            if (result?.success) formRef.current?.reset();
        });
    };

    return (
        <form ref={formRef} action={handleAction} className={className}>
            <fieldset disabled={pending} className="contents">
                {children}
            </fieldset>
            {state.error && <p className="text-sm text-danger">{state.error}</p>}
            {state.success && <p className="text-sm text-success">{state.success}</p>}
        </form>
    );
}

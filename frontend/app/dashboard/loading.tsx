import {Spinner} from '@nextui-org/react';

export default function Loading() {
    return (
        <div className="grid min-h-[40vh] place-items-center">
            <Spinner color="primary" label="Cargando..." />
        </div>
    );
}

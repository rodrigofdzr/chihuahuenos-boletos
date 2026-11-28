import Link from 'next/link';
import {Button} from '@nextui-org/react';
import Logo from '@/components/Logo';
import {logout} from '@/actions/auth/logout';
import {User} from '@/entities';
import {isAdmin} from '@/helpers/getUser';

export default function Header({user}: {user: User}) {
    const links = [
        {href: '/dashboard', label: 'Rutas'},
        {href: '/dashboard/boletos', label: 'Mis boletos'},
        {href: '/dashboard/perfil', label: 'Mi perfil'},
        ...(isAdmin(user) ? [{href: '/dashboard/admin', label: 'Administración'}] : []),
    ];

    return (
        <header className="bg-stone-900 text-white">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
                <Link href="/dashboard">
                    <Logo className="text-xl" />
                </Link>
                {/* En celular el menú baja a su propio renglón */}
                <nav className="order-last flex w-full flex-wrap gap-4 text-sm md:order-none md:w-auto md:flex-1">
                    {links.map((link) => (
                        <Link key={link.href} href={link.href} className="text-stone-300 hover:text-white">
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <span className="ml-auto hidden text-sm text-stone-400 sm:inline">{user.userFullName}</span>
                <form action={logout} className="ml-auto sm:ml-0">
                    <Button type="submit" size="sm" variant="bordered" className="border-stone-600 text-white">
                        Salir
                    </Button>
                </form>
            </div>
        </header>
    );
}

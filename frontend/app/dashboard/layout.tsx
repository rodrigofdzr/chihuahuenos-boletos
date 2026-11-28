import {redirect} from 'next/navigation';
import Header from '@/app/dashboard/_components/Header';
import {getUser} from '@/helpers/getUser';

export default async function DashboardLayout({children}: Readonly<{children: React.ReactNode}>) {
    const user = await getUser();
    // Token vencido o inválido
    if (!user) redirect('/login');

    return (
        <>
            <Header user={user} />
            <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        </>
    );
}

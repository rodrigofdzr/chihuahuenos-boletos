import Logo from '@/components/Logo';

export default function AuthLayout({children}: Readonly<{children: React.ReactNode}>) {
    return (
        <main className="grid min-h-screen place-items-center bg-gradient-to-br from-stone-900 via-stone-800 to-amber-900 px-4">
            <div className="flex w-full max-w-sm flex-col items-center gap-6">
                <Logo className="text-3xl text-white" />
                <div className="w-full rounded-2xl bg-white p-8 shadow-xl">{children}</div>
            </div>
        </main>
    );
}

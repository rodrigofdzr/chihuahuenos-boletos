import type {Metadata} from 'next';
import Providers from '@/provider';
import './globals.css';

export const metadata: Metadata = {
    title: 'Chihuahueños | Boletos de autobús',
    description: 'Compra tus boletos de autobús entre estados',
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
    return (
        <html lang="es">
            <body className="min-h-screen bg-stone-100 text-stone-800 antialiased">
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}

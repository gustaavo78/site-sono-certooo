import type {Metadata} from 'next';
import { Toaster } from "@/components/ui/toaster";
import './globals.css';
import { Inter, Lexend_Deca } from 'next/font/google'
import Header from '@/components/layout/Header';
import DisableCopy from '@/components/DisableCopy';

const primaryFont = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '700']
});

const headlineFont = Lexend_Deca({
  subsets: ['latin'],
  variable: '--font-headline',
  weight: ['400', '700'],
})


export const metadata: Metadata = {
  title: 'Sono Sereno',
  description: 'Sua jornada para um sono reparador começa aqui.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`dark ${primaryFont.variable} ${headlineFont.variable}`}>
      <body className="font-body antialiased">
        <DisableCopy />
        <Header />
        {children}
        <Toaster />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { UserProvider } from '@/context/UserContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Toast } from '@/components/Toast';
import { RedeemModal } from '@/components/RedeemModal';
import { EarnPointsModal } from '@/components/EarnPointsModal';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Thina+ | One Membership. Cinema & Real Deals.',
  description: 'Sri Lanka’s premier platform combining Sinhala movie streaming with exclusive local deals and rewards.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-slate-950 text-slate-100 min-h-screen flex flex-col antialiased selection:bg-rose-500 selection:text-white`}>
        <UserProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toast />
          <RedeemModal />
          <EarnPointsModal />
        </UserProvider>
      </body>
    </html>
  );
}

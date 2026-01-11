import type { Metadata } from 'next';
import { Navbar } from '@/components/Layout/Navbar';
import { Footer } from '@/components/Layout/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'MedSync – Secure Prescriptions & Medicine',
  description: 'Verified prescriptions, zero fraud, instant delivery',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 font-sans">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

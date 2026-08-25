import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { SyncProvider } from '@/context/SyncContext';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  title: 'LHW Digital Maternal & Child Health Toolkit — Pakistan',
  description:
    'From pregnancy registration and risk screening to referral and follow-up — an offline-first digital maternal & child health toolkit for Pakistan’s Lady Health Workers and District Health Systems.',
  keywords: [
    'Pakistan maternal health technology',
    'Digital health Pakistan',
    'LHW digital platform',
    'Maternal health technology Pakistan',
    'Lady Health Workers app',
    'IRMNCH Pakistan',
    'Antenatal care tracking',
    'EmONC referral tracking',
  ],
  authors: [{ name: 'Pakistan Frontline Digital Health Initiative' }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-slate-50 font-sans text-slate-900 min-h-screen flex flex-col">
        <AuthProvider>
          <LanguageProvider>
            <SyncProvider>
              {children}
            </SyncProvider>
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

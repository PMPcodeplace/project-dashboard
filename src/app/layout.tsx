import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { DataProvider } from '@/context/DataContext';
import { Sidebar } from '@/components/Sidebar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Project Dashboard - James\'s Business Hub',
  description: 'Track and manage all your business projects in one place',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-slate-50 dark:bg-slate-950 min-h-screen`}>
        <DataProvider>
          <div className="flex">
            <Sidebar />
            <main className="flex-1 ml-64 p-6 transition-all duration-300">
              {children}
            </main>
          </div>
        </DataProvider>
      </body>
    </html>
  );
}

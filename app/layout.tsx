import './globals.css';
import { Toaster } from '@/components/ui/sonner';

export const metadata = {
  title: 'Admin Dashboard with Turso',
  description:
    'A user admin dashboard configured with Next.js, Turso SQLite, Tailwind CSS, and TypeScript.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen w-full flex-col">
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}

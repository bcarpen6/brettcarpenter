import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Brett Carpenter',
  description: 'Personal site of Brett Carpenter.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

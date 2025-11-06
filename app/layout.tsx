import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dory Youness Marketing Agent',
  description:
    'Autonomous marketing agent for Dory Youness Interior Architecture & Design with campaign planning, content generation, and publishing workflows.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-brand-light text-brand">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-10">{children}</div>
      </body>
    </html>
  );
}

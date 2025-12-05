import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Grocery Delivery',
  description: 'Grocery delivery MVP'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-b from-white to-slate-50 min-h-screen">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </body>
    </html>
  );
}

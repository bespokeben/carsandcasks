import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Cars & Casks | Whisky Menu',
  description: 'An elegant whisky menu featuring rare and exceptional whiskies from around the world',
  keywords: ['whisky', 'whiskey', 'scotch', 'Japanese whisky', 'bourbon', 'menu', 'collection'],
  authors: [{ name: 'Cars & Casks' }],
  openGraph: {
    title: 'Cars & Casks | Whisky Menu',
    description: 'An elegant whisky menu featuring rare and exceptional whiskies from around the world',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

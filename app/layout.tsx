import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Sistem Penjadwalan Ruangan Multimedia | SMA - SMP IT ALBASHIROH TUREN',
  description: 'Aplikasi Sistem Penjadwalan Ruangan Multimedia Sekolah SMA - SMP IT Albashiroh Turen Malang',
  openGraph: {
    title: 'Sistem Penjadwalan Ruangan Multimedia | SMA - SMP IT ALBASHIROH TUREN',
    description: 'Aplikasi Sistem Penjadwalan Ruangan Multimedia Sekolah SMA - SMP IT Albashiroh Turen Malang',
    type: 'website',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

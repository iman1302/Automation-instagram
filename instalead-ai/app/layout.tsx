import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'InstaLead AI', description: 'AI-assisted Instagram lead discovery and engagement workspace' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }

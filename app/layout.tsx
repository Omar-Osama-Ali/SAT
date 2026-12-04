import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ServiceWorkerRegistration } from './ServiceWorkerRegistration';
export const metadata: Metadata = {
 title: { default: 'SATPilot — Your Path to SAT Success', template: '%s | SATPilot' },
 description: 'A focused Digital SAT preparation prototype for practice, study planning, and progress review.',
 manifest: '/manifest.webmanifest',
 icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }, { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { url: '/icon-512.png', sizes: '512x512', type: 'image/png' }], apple: '/icon-512.png' },
 appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'SATPilot' }
};
export const viewport: Viewport = { width:'device-width', initialScale:1, maximumScale:5, viewportFit:'cover', themeColor:'#111827' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}<ServiceWorkerRegistration /></body></html>; }

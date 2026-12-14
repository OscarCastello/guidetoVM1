import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'AEA2 Assistant | Sistemas Informáticos',
  description: 'Guía interactiva y gestor de evidencias para la práctica AEA2-PT1.',
  applicationName: 'AEA2 Assistant',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}

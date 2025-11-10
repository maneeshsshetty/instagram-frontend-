import './globals.css';
import type { Metadata, Viewport } from 'next';
import ErrorBoundary from '@/components/ErrorBoundary';

export const metadata: Metadata = {
  metadataBase: new URL('https://instagram-stories-demo.vercel.app'), // ← change when deploying
  title: {
    default: 'Instagram Stories • Share Your Moments',
    template: '%s | Instagram Stories',
  },
  description: 'Experience Instagram-like Stories with tap navigation, autoplay, and real-time view tracking. Built with Next.js 16, TypeScript, and server-side rendering for optimal SEO.',
  keywords: ['instagram', 'stories', 'social media', 'nextjs', 'typescript', 'ssr', 'seo', 'web app'],
  authors: [{ name: 'Instagram Stories Demo' }],
  creator: 'Instagram Stories Demo',
  publisher: 'Instagram Stories Demo',
  applicationName: 'Instagram Stories',
  openGraph: {
    title: 'Instagram Stories • Share Your Moments',
    description: 'Experience Instagram-like Stories with tap navigation, autoplay, and real-time view tracking.',
    url: 'https://instagram-stories-demo.vercel.app',
    siteName: 'Instagram Stories',
    images: [{
      url: '/og-default.png',
      width: 1200,
      height: 630,
      alt: 'Instagram Stories Demo',
      type: 'image/png',
    }],
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Instagram Stories • Share Your Moments',
    description: 'Experience Instagram-like Stories with tap navigation, autoplay, and real-time view tracking.',
    images: ['/og-default.png'],
    creator: '@instagram_stories',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import HomePage from '@/components/HomePage';

export const metadata: Metadata = {
  title: 'Instagram',
  description: 'Create an account or log in to Instagram - A simple, fun & creative way to capture, edit & share photos, videos & messages with friends & family.',
  keywords: ['instagram', 'stories', 'social media', 'photos', 'videos', 'friends'],
  openGraph: {
    title: 'Instagram',
    description: 'Create an account or log in to Instagram',
    type: 'website',
    siteName: 'Instagram',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Instagram',
    description: 'Create an account or log in to Instagram',
  },
};

export default function Page() {
  return <HomePage />;
}

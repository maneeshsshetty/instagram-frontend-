import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import StoryViewer from '@/components/StoryViewer';
import { getStoriesData, findStorySetByUserId } from '@/lib/storiesdata';

type Params = { params: Promise<{ userId: string }>, searchParams: Promise<{ [key: string]: string | string[] | undefined }> };

export async function generateStaticParams() {
  const data = getStoriesData();
  return data.storySets.map((storySet) => ({
    userId: storySet.user.id,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ userId: string }> }): Promise<Metadata> {
  const { userId } = await params;
  const set = findStorySetByUserId(userId);
  if (!set) return {};
  const first = set.items[0];
  const title = `${set.user.username}'s Story`;
  const description = first?.caption || `View ${set.user.username}'s story on Instagram Stories`;
  const ogImage = first?.thumb || first?.url || '/og-default.png';
  const storyCount = set.items.length;
  const timeAgo = (() => {
    const diff = Date.now() - new Date(first.timestamp).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins} minutes ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs} hours ago`;
    return 'recently';
  })();

  return {
    title,
    description: `${description} • Posted ${timeAgo} • ${storyCount} ${storyCount === 1 ? 'story' : 'stories'}`,
    keywords: ['instagram', 'stories', 'social media', set.user.username, 'photos', 'videos'],
    authors: [{ name: set.user.username }],
    creator: set.user.username,
    publisher: 'Instagram Stories Demo',
    openGraph: {
      title,
      description,
      url: `/stories/${userId}`,
      siteName: 'Instagram Stories',
      images: [
        {
          url: ogImage,
          width: 1080,
          height: 1920,
          alt: `${set.user.username}'s story`,
          type: 'image/jpeg',
        }
      ],
      type: 'article',
      publishedTime: first.timestamp,
      authors: [set.user.username],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
      creator: `@${set.user.username}`,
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
}

export default async function StoryUserPage({ params }: Params) {
  const { userId } = await params;
  const data = getStoriesData();
  const set = findStorySetByUserId(userId);
  if (!set) return notFound();

  // JSON-LD structured data for SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SocialMediaPosting',
    headline: `${set.user.username}'s Story`,
    author: {
      '@type': 'Person',
      name: set.user.username,
      image: set.user.avatar,
      url: `/stories/${userId}`,
    },
    datePublished: set.items[0]?.timestamp,
    image: set.items.map(item => ({
      '@type': 'ImageObject',
      url: item.url,
      caption: item.caption,
    })),
    interactionStatistic: {
      '@type': 'InteractionCounter',
      interactionType: 'https://schema.org/ViewAction',
      userInteractionCount: 0, // Would be dynamic in real app
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StoryViewer
        allStorySets={data.storySets}
        currentUserId={userId}
        initialIndex={0}
        currentViewer={data.currentViewer}
        autoplayMs={5000}
      />
    </>
  );
}

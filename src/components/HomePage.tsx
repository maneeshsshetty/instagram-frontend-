'use client';

import { useState } from 'react';
import { getStoriesData, getActiveStateMap } from '@/lib/storiesdata';
import InstagramHeader from '@/components/InstagramHeader';
import StoryStrip from '@/components/StoryStrip';
import PostCard from '@/components/PostCard';

export default function HomePage() {
  const { users, storySets, currentViewer } = getStoriesData();
  const activeMap = getActiveStateMap(storySets);
  const [tempStories, setTempStories] = useState<string[]>([]);

  const handleAddStory = (file: File) => {
    const url = URL.createObjectURL(file);
    setTempStories(prev => [...prev, url]);
    console.log('Added story:', file.name);
  };

  const posts = [
    {
      username: 'alex_wanderlust',
      location: 'Mountain View, CA',
      avatarUrl: 'https://picsum.photos/id/64/200/200',
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200&auto=format&fit=crop',
      likes: 1234,
      caption: 'Amazing mountain views today! 🏔️ #nature #mountains',
      commentsCount: 42,
      timestamp: '2 hours ago',
    },
    {
      username: 'sam_creative',
      location: 'New York, NY',
      avatarUrl: 'https://picsum.photos/id/65/200/200',
      imageUrl: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1200&auto=format&fit=crop',
      likes: 892,
      caption: 'Working on something special ✨ #design #creative',
      commentsCount: 28,
      timestamp: '5 hours ago',
    },
    {
      username: 'maya_fitness',
      location: 'Los Angeles, CA',
      avatarUrl: 'https://picsum.photos/id/177/200/200',
      imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop',
      likes: 2156,
      caption: 'Morning workout done! 💪 Who else is crushing their fitness goals?',
      commentsCount: 67,
      timestamp: '8 hours ago',
    },
  ];

  return (
    <>
      <InstagramHeader />

      <main className="instagram-main">
        <div className="instagram-feed-container">
          <div className="instagram-stories-section">
            <StoryStrip 
              users={users} 
              activeMap={activeMap} 
              currentUser={currentViewer} 
              showYourStory={true}
              onAddStory={handleAddStory}
            />
          </div>

          <div className="instagram-posts-feed">
            {posts.map((post, index) => (
              <PostCard key={index} {...post} />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
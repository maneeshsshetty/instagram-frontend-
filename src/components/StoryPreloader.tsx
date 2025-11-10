'use client';

import { useEffect } from 'react';
import type { StorySet } from '@/lib/storiesdata';

type Props = {
  allStorySets: StorySet[];
  currentUserId: string;
  currentItemIndex: number;
};

export default function StoryPreloader({ allStorySets, currentUserId, currentItemIndex }: Props) {
  useEffect(() => {
    const userIndex = allStorySets.findIndex((s) => s.user.id === currentUserId);
    if (userIndex < 0) return;

    const currentSet = allStorySets[userIndex];
    const imagesToPreload: string[] = [];

    // Preload next story in current set
    if (currentItemIndex < currentSet.items.length - 1) {
      const nextItem = currentSet.items[currentItemIndex + 1];
      if (nextItem.type === 'image') {
        imagesToPreload.push(nextItem.url);
      }
    }

    // Preload first story of next user
    if (userIndex < allStorySets.length - 1) {
      const nextSet = allStorySets[userIndex + 1];
      const firstItem = nextSet.items[0];
      if (firstItem && firstItem.type === 'image') {
        imagesToPreload.push(firstItem.url);
      }
    }

    // Preload previous story in current set
    if (currentItemIndex > 0) {
      const prevItem = currentSet.items[currentItemIndex - 1];
      if (prevItem.type === 'image') {
        imagesToPreload.push(prevItem.url);
      }
    }

    // Preload last story of previous user
    if (userIndex > 0) {
      const prevSet = allStorySets[userIndex - 1];
      const lastItem = prevSet.items[prevSet.items.length - 1];
      if (lastItem && lastItem.type === 'image') {
        imagesToPreload.push(lastItem.url);
      }
    }

    // Create image elements to trigger browser preloading
    imagesToPreload.forEach((url) => {
      const img = new Image();
      img.src = url;
    });
  }, [allStorySets, currentUserId, currentItemIndex]);

  return null;
}
import type { User } from './storiesdata';

const STORAGE_KEY = 'storyViews_v1';

export type Viewer = { id: string; username: string; avatar: string; at: number };

// Hardcoded viewers for "Your Story"
const hardcodedViewers: Record<string, Viewer[]> = {
  'my-s1': [
    { id: 'u1', username: 'alex_wanderlust', avatar: 'https://picsum.photos/id/64/200/200', at: Date.now() - 12 * 60 * 1000 },
    { id: 'u2', username: 'sam_creative', avatar: 'https://picsum.photos/id/65/200/200', at: Date.now() - 18 * 60 * 1000 },
    { id: 'u3', username: 'jules_adventures', avatar: 'https://picsum.photos/id/66/200/200', at: Date.now() - 25 * 60 * 1000 },
    { id: 'u4', username: 'maya_fitness', avatar: 'https://picsum.photos/id/177/200/200', at: Date.now() - 30 * 60 * 1000 },
    { id: 'u5', username: 'chris_foodie', avatar: 'https://picsum.photos/id/91/200/200', at: Date.now() - 35 * 60 * 1000 },
    { id: 'u6', username: 'emma_design', avatar: 'https://picsum.photos/id/203/200/200', at: Date.now() - 40 * 60 * 1000 },
  ],
  'my-s2': [
    { id: 'u1', username: 'alex_wanderlust', avatar: 'https://picsum.photos/id/64/200/200', at: Date.now() - 10 * 60 * 1000 },
    { id: 'u2', username: 'sam_creative', avatar: 'https://picsum.photos/id/65/200/200', at: Date.now() - 15 * 60 * 1000 },
    { id: 'u3', username: 'jules_adventures', avatar: 'https://picsum.photos/id/66/200/200', at: Date.now() - 20 * 60 * 1000 },
    { id: 'u7', username: 'noah_tech', avatar: 'https://picsum.photos/id/342/200/200', at: Date.now() - 25 * 60 * 1000 },
    { id: 'u8', username: 'olivia_music', avatar: 'https://picsum.photos/id/431/200/200', at: Date.now() - 30 * 60 * 1000 },
  ],
  'my-s3': [
    { id: 'u1', username: 'alex_wanderlust', avatar: 'https://picsum.photos/id/64/200/200', at: Date.now() - 8 * 60 * 1000 },
    { id: 'u2', username: 'sam_creative', avatar: 'https://picsum.photos/id/65/200/200', at: Date.now() - 12 * 60 * 1000 },
    { id: 'u4', username: 'maya_fitness', avatar: 'https://picsum.photos/id/177/200/200', at: Date.now() - 18 * 60 * 1000 },
    { id: 'u5', username: 'chris_foodie', avatar: 'https://picsum.photos/id/91/200/200', at: Date.now() - 22 * 60 * 1000 },
    { id: 'u6', username: 'emma_design', avatar: 'https://picsum.photos/id/203/200/200', at: Date.now() - 28 * 60 * 1000 },
  ],
  'my-s4': [
    { id: 'u1', username: 'alex_wanderlust', avatar: 'https://picsum.photos/id/64/200/200', at: Date.now() - 6 * 60 * 1000 },
    { id: 'u3', username: 'jules_adventures', avatar: 'https://picsum.photos/id/66/200/200', at: Date.now() - 10 * 60 * 1000 },
    { id: 'u4', username: 'maya_fitness', avatar: 'https://picsum.photos/id/177/200/200', at: Date.now() - 15 * 60 * 1000 },
    { id: 'u8', username: 'olivia_music', avatar: 'https://picsum.photos/id/431/200/200', at: Date.now() - 20 * 60 * 1000 },
  ],
  'my-s5': [
    { id: 'u2', username: 'sam_creative', avatar: 'https://picsum.photos/id/65/200/200', at: Date.now() - 4 * 60 * 1000 },
    { id: 'u3', username: 'jules_adventures', avatar: 'https://picsum.photos/id/66/200/200', at: Date.now() - 8 * 60 * 1000 },
    { id: 'u5', username: 'chris_foodie', avatar: 'https://picsum.photos/id/91/200/200', at: Date.now() - 12 * 60 * 1000 },
    { id: 'u7', username: 'noah_tech', avatar: 'https://picsum.photos/id/342/200/200', at: Date.now() - 16 * 60 * 1000 },
  ],
  'my-s6': [
    { id: 'u1', username: 'alex_wanderlust', avatar: 'https://picsum.photos/id/64/200/200', at: Date.now() - 3 * 60 * 1000 },
    { id: 'u2', username: 'sam_creative', avatar: 'https://picsum.photos/id/65/200/200', at: Date.now() - 5 * 60 * 1000 },
    { id: 'u4', username: 'maya_fitness', avatar: 'https://picsum.photos/id/177/200/200', at: Date.now() - 8 * 60 * 1000 },
    { id: 'u6', username: 'emma_design', avatar: 'https://picsum.photos/id/203/200/200', at: Date.now() - 10 * 60 * 1000 },
  ],
  'my-s7': [
    { id: 'u1', username: 'alex_wanderlust', avatar: 'https://picsum.photos/id/64/200/200', at: Date.now() - 2 * 60 * 1000 },
    { id: 'u2', username: 'sam_creative', avatar: 'https://picsum.photos/id/65/200/200', at: Date.now() - 3 * 60 * 1000 },
    { id: 'u3', username: 'jules_adventures', avatar: 'https://picsum.photos/id/66/200/200', at: Date.now() - 4 * 60 * 1000 },
    { id: 'u5', username: 'chris_foodie', avatar: 'https://picsum.photos/id/91/200/200', at: Date.now() - 5 * 60 * 1000 },
    { id: 'u7', username: 'noah_tech', avatar: 'https://picsum.photos/id/342/200/200', at: Date.now() - 6 * 60 * 1000 },
    { id: 'u8', username: 'olivia_music', avatar: 'https://picsum.photos/id/431/200/200', at: Date.now() - 7 * 60 * 1000 },
  ],
};

function isBrowser() {
  return typeof window !== 'undefined' && typeof sessionStorage !== 'undefined';
}

function readStore(): Record<string, Viewer[]> {
  if (!isBrowser()) return {};
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, Viewer[]>) : {};
  } catch {
    return {};
  }
}

function writeStore(obj: Record<string, Viewer[]>) {
  if (!isBrowser()) return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
  } catch {}
}

/** Mark a story as viewed by a user (session-only). Only works for "Your Story" */
export function markViewed(storyId: string, viewer: User) {
  // Don't track views for other users' stories
  if (!storyId.startsWith('my-')) return;
  
  if (!isBrowser()) return;
  const store = readStore();
  const list = store[storyId] ?? [];
  if (!list.find((v) => v.id === viewer.id)) {
    list.push({ id: viewer.id, username: viewer.username, avatar: viewer.avatar, at: Date.now() });
    store[storyId] = list;
    writeStore(store);
  }
}

/** Get viewers for a story. Returns hardcoded viewers for "Your Story", empty for others */
export function getViewersForStory(storyId: string): Viewer[] {
  // Return hardcoded viewers for "Your Story"
  if (storyId.startsWith('my-')) {
    const hardcoded = hardcodedViewers[storyId] ?? [];
    // Sort by most recent first
    return hardcoded.sort((a, b) => b.at - a.at);
  }
  
  // Return empty array for other users' stories
  return [];
}

/** Get total view count across all stories for a user */
export function getTotalViewsForUser(userId: string, storyIds: string[]): number {
  if (!isBrowser()) return 0;
  const store = readStore();
  const uniqueViewers = new Set<string>();
  
  storyIds.forEach((storyId) => {
    const viewers = store[storyId] ?? [];
    viewers.forEach((v) => uniqueViewers.add(v.id));
  });
  
  return uniqueViewers.size;
}

/** Clear all view data (for testing/demo purposes) */
export function clearAllViews() {
  if (!isBrowser()) return;
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {}
}

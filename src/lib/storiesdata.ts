export type User = { 
  id: string; 
  username: string; 
  avatar: string;
  isCloseFriend?: boolean;
  isLive?: boolean;
};

export type StoryItem = {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumb?: string;
  caption?: string;
  timestamp: string; // ISO
};

export type StorySet = {
  user: User;
  items: StoryItem[];
  expiresAt: string; // ISO (used for active ring)
};

// demo users
const users: User[] = [
  { id: 'u1', username: 'alex_wanderlust',  avatar: 'https://picsum.photos/id/64/200/200', isCloseFriend: true },
  { id: 'u2', username: 'sam_creative',   avatar: 'https://picsum.photos/id/65/200/200', isLive: true },
  { id: 'u3', username: 'jules_adventures', avatar: 'https://picsum.photos/id/66/200/200' },
  { id: 'u4', username: 'maya_fitness', avatar: 'https://picsum.photos/id/177/200/200', isCloseFriend: true },
  { id: 'u5', username: 'chris_foodie', avatar: 'https://picsum.photos/id/91/200/200' },
  { id: 'u6', username: 'emma_design', avatar: 'https://picsum.photos/id/203/200/200' },
  { id: 'u7', username: 'noah_tech', avatar: 'https://picsum.photos/id/342/200/200' },
  { id: 'u8', username: 'olivia_music', avatar: 'https://picsum.photos/id/431/200/200' },
];

// current viewer (you)
const currentViewer: User = { id: 'you', username: 'you', avatar: 'https://picsum.photos/id/67/200/200' };

const inHours = (h: number) => new Date(Date.now() + h * 3600_000).toISOString();

const storySets: StorySet[] = [
  // Your Story (currentViewer's stories)
  {
    user: currentViewer,
    items: [
      {
        id: 'my-s1',
        type: 'video',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        thumb: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=400&auto=format&fit=crop',
        caption: 'Check out this view! 🔥',
        timestamp: new Date(Date.now() - 50 * 60 * 1000).toISOString(),
      },
      {
        id: 'my-s2',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop',
        caption: 'Nature walk this morning 🌲',
        timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
      },
      {
        id: 'my-s3',
        type: 'video',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
        thumb: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400&auto=format&fit=crop',
        caption: 'Adventure time! 🏔️',
        timestamp: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
      },
      {
        id: 'my-s4',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?q=80&w=1200&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?q=80&w=1200&auto=format&fit=crop',
        caption: 'Coffee break ☕',
        timestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
      },
      {
        id: 'my-s5',
        type: 'video',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
        thumb: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=400&auto=format&fit=crop',
        caption: 'Workout session 💪',
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      },
      {
        id: 'my-s6',
        type: 'video',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
        thumb: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=400&auto=format&fit=crop',
        caption: 'Feeling great! 🔥',
        timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
      },
      {
        id: 'my-s7',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?q=80&w=1200&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?q=80&w=1200&auto=format&fit=crop',
        caption: 'Sunset vibes 🌅',
        timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      },
    ],
    expiresAt: inHours(24),
  },
  {
    user: users[0],
    items: [
      {
        id: 's1-1',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb?q=80&w=1200&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb?q=80&w=1200&auto=format&fit=crop',
        caption: 'Golden hour magic ✨',
        timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
      },
      {
        id: 's1-2',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1552083375-1447ce886485?q=80&w=1200&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1552083375-1447ce886485?q=80&w=1200&auto=format&fit=crop',
        caption: 'Morning coffee ritual ☕',
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      },
      {
        id: 's1-3',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200&auto=format&fit=crop',
        caption: 'Mountain views 🏔️',
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      },
    ],
    expiresAt: inHours(23),
  },
  {
    user: users[1],
    items: [
      {
        id: 's2-1',
        type: 'video',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        thumb: 'https://images.unsplash.com/photo-1482192505345-5655af888cc4?q=80&w=400&auto=format&fit=crop',
        caption: 'City lights at night 🌃',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 's2-2',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1200&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1200&auto=format&fit=crop',
        caption: 'Creative workspace 🎨',
        timestamp: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
      },
      {
        id: 's2-3',
        type: 'video',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        thumb: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=400&auto=format&fit=crop',
        caption: 'Working on something cool 🎬',
        timestamp: new Date(Date.now() - 75 * 60 * 1000).toISOString(),
      },
    ],
    expiresAt: inHours(22),
  },
  {
    user: users[2],
    items: [
      {
        id: 's3-1',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop',
        caption: 'Beach day 🏖️',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 's3-2',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200&auto=format&fit=crop',
        caption: 'Sunset paradise 🌅',
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      },
    ],
    expiresAt: inHours(20),
  },
  {
    user: users[3],
    items: [
      {
        id: 's4-1',
        type: 'video',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
        thumb: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=400&auto=format&fit=crop',
        caption: 'Gym time 💪',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 's4-2',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop',
        caption: 'Healthy eating 🥗',
        timestamp: new Date(Date.now() - 4.5 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 's4-3',
        type: 'video',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
        thumb: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=400&auto=format&fit=crop',
        caption: 'Workout complete! 🔥',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      },
    ],
    expiresAt: inHours(19),
  },
  {
    user: users[4],
    items: [
      {
        id: 's5-1',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop',
        caption: 'Cooking adventures 🍳',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      },
    ],
    expiresAt: inHours(18),
  },
  {
    user: users[5],
    items: [
      {
        id: 's6-1',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1200&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1200&auto=format&fit=crop',
        caption: 'Design inspiration 🎨',
        timestamp: new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 's6-2',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop',
        caption: 'Color palette goals 🌈',
        timestamp: new Date(Date.now() - 6.5 * 60 * 60 * 1000).toISOString(),
      },
    ],
    expiresAt: inHours(17),
  },
  {
    user: users[6],
    items: [
      {
        id: 's7-1',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
        caption: 'Tech setup 💻',
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      },
    ],
    expiresAt: inHours(16),
  },
  {
    user: users[7],
    items: [
      {
        id: 's8-1',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop',
        caption: 'Studio vibes 🎵',
        timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 's8-2',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200&auto=format&fit=crop',
        caption: 'Concert night 🎸',
        timestamp: new Date(Date.now() - 9 * 60 * 60 * 1000).toISOString(),
      },
    ],
    expiresAt: inHours(14),
  },
];

export function getStoriesData() {
  return { users, storySets, currentViewer };
}

export function findStorySetByUserId(userId: string) {
  return storySets.find((s) => s.user.id === userId);
}

export function getActiveStateMap(list: StorySet[] = storySets) {
  const now = Date.now();
  const m: Record<string, boolean> = {};
  for (const s of list) m[s.user.id] = new Date(s.expiresAt).getTime() > now;
  return m;
}

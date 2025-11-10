# 📸 Instagram Stories - Next.js Implementation

A fully-featured Instagram-like Stories implementation built with **Next.js 16**, **TypeScript**, and **Server-Side Rendering**. This project replicates Instagram's web stories experience with tap navigation, autoplay, progress indicators, view tracking, and comprehensive SEO optimization.

![Instagram Stories Demo](https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop)

## ✨ Features

### Core Functionality
- ✅ **Tap Navigation** - Tap left to go back, tap right to advance
- ✅ **Swipe Gestures** - Swipe left/right on mobile devices for navigation
- ✅ **Autoplay** - Stories automatically advance after 5 seconds
- ✅ **Progress Indicators** - Visual progress bars for each story with glow effect
- ✅ **Pause on Hold** - Hold down to pause the current story
- ✅ **Keyboard Navigation** - Arrow keys, spacebar, and ESC support
- ✅ **Active/Inactive States** - Animated gradient rings for active stories, gray for expired
- ✅ **View Tracking** - Session-based viewer tracking with timestamps
- ✅ **Viewers Modal** - Detailed list of who viewed each story with smooth animations
- ✅ **Reply Input** - Send replies to stories (UI only)
- ✅ **Quick Reactions** - React with emojis (❤️😂😮😢👏🔥) to stories
- ✅ **Story Preloading** - Preload adjacent stories for seamless experience

### Technical Features
- 🚀 **Server-Side Rendering** - Full SSR with Next.js App Router
- 🔍 **SEO Optimized** - Open Graph tags, Twitter Cards, JSON-LD schema
- 📱 **Responsive Design** - Mobile-first, works on all devices
- 🎨 **Instagram UI** - Pixel-perfect recreation of Instagram's design with enhanced animations
- ⚡ **Performance** - Optimized images, smooth animations, image preloading
- 🎯 **TypeScript** - Fully typed for better DX
- 💾 **Session Storage** - Client-side view tracking
- ♿ **Accessibility** - ARIA labels, keyboard navigation, screen reader support
- 🛡️ **Error Boundaries** - Graceful error handling with custom error pages
- 🎭 **Loading States** - Skeleton screens and loading indicators
- 📊 **Scroll Navigation** - Story strip with arrow buttons for easy navigation

## 🏗️ Architecture

### Data Schema

```typescript
// User Schema
type User = {
  id: string;
  username: string;
  avatar: string;
};

// Story Item Schema
type StoryItem = {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumb?: string;
  caption?: string;
  timestamp: string; // ISO format
};

// Story Set Schema
type StorySet = {
  user: User;
  items: StoryItem[];
  expiresAt: string; // ISO format (24-hour expiry)
};

// Viewer Schema
type Viewer = {
  id: string;
  username: string;
  avatar: string;
  at: number; // timestamp
};
```

### Project Structure

```
instagram-stories-ts/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx            # Home page with story strip
│   │   ├── globals.css         # Global styles
│   │   └── stories/
│   │       └── [userId]/
│   │           └── page.tsx    # Story viewer page (SSR)
│   ├── components/
│   │   ├── StoryViewer.tsx     # Main story viewer component
│   │   ├── StoryStrip.tsx      # Story strip with scroll buttons
│   │   ├── StoryPreloader.tsx  # Image preloading component
│   │   └── ErrorBoundary.tsx   # Error boundary component
│   └── lib/
│       ├── storiesdata.ts      # Hardcoded story data
│       └── viewStorage.ts      # Session storage for views
├── public/                     # Static assets
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd instagram-stories-ts

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### Build for Production

```bash
npm run build
npm start
```

## 🎮 Usage

### Navigation Controls

| Action | Method |
|--------|--------|
| Next Story | Tap right side, Right Arrow key |
| Previous Story | Tap left side, Left Arrow key |
| Pause/Play | Hold down, Spacebar |
| Close | ESC key, X button |
| View Viewers | Click viewer count |

### Adding New Stories

Edit `src/lib/storiesdata.ts`:

```typescript
const storySets: StorySet[] = [
  {
    user: { id: 'u1', username: 'yourname', avatar: 'url' },
    items: [
      {
        id: 's1-1',
        type: 'image',
        url: 'https://your-image-url.jpg',
        caption: 'Your caption',
        timestamp: new Date().toISOString(),
      },
    ],
    expiresAt: new Date(Date.now() + 24 * 3600_000).toISOString(),
  },
];
```

## 🎨 Customization

### Styling
All styles are in `src/app/globals.css`. Key CSS variables:

```css
:root {
  --gradient-start: #f58529;    /* Instagram gradient */
  --gradient-middle: #dd2a7b;
  --gradient-end: #8134af;
  --accent: #0095f6;            /* Instagram blue */
}
```

### Autoplay Duration
Change in `src/app/stories/[userId]/page.tsx`:

```typescript
<StoryViewer autoplayMs={5000} /> // 5 seconds
```

## 📊 SEO Features

### Open Graph Tags
- Dynamic title, description, and images per story
- Proper og:type (article for stories)
- Twitter Card support

### JSON-LD Schema
- SocialMediaPosting schema
- Author information
- Image metadata
- Interaction statistics

### Meta Tags
- Keywords, authors, creator
- Robots directives
- Viewport configuration

## 🔧 Technologies Used

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: CSS (Custom, Instagram-inspired)
- **Images**: next/image (optimized)
- **Storage**: Session Storage API
- **Deployment**: Vercel-ready

## 📱 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Recent Enhancements (v2.0)

- ✅ **Swipe Gestures** - Added touch swipe support for mobile devices
- ✅ **Quick Reactions** - Emoji reactions with smooth animations
- ✅ **Story Preloading** - Preload adjacent stories for better performance
- ✅ **Scroll Buttons** - Navigate story strip with arrow buttons
- ✅ **Enhanced Animations** - Ring rotation, pulse effects, and smooth transitions
- ✅ **Loading States** - Skeleton screens and loading indicators
- ✅ **Error Boundaries** - Graceful error handling
- ✅ **Accessibility** - ARIA announcements and improved keyboard navigation
- ✅ **Better SEO** - Enhanced metadata and structured data

## 🚧 Future Enhancements

- [ ] Video story support with controls
- [ ] Story creation interface
- [ ] Backend integration (API routes)
- [ ] Real-time updates (WebSocket)
- [ ] Story highlights
- [ ] Story analytics dashboard
- [ ] Multi-media stories (polls, questions)
- [ ] Story sharing functionality

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js and TypeScript

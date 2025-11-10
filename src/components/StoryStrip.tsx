'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { User } from '@/lib/storiesdata';

type Props = {
  users: User[];
  activeMap: Record<string, boolean>;
  currentUser?: User;
  showYourStory?: boolean;
  onAddStory?: (file: File) => void;
};

export default function StoryStrip({ users, activeMap, currentUser, showYourStory = true, onAddStory }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll);
      return () => el.removeEventListener('scroll', checkScroll);
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = 300;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <div style={{ position: 'relative' }}>
      {canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className="story-scroll-btn left"
          aria-label="Scroll left"
        >
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
          </svg>
        </button>
      )}
      
      <div ref={scrollRef} className="story-strip">
        {/* Your Story Card */}
        {showYourStory && currentUser && (
          <>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file && onAddStory) {
                  onAddStory(file);
                }
              }}
            />
            <div className="story-avatar-wrapper-container">
              <Link href={`/stories/${currentUser.id}`} aria-label="View your story">
                <div className="story-avatar-wrapper your-story">
                  <div className="story-avatar-ring active">
                    <div className="story-avatar-inner">
                      <Image
                        className="story-avatar"
                        src={currentUser.avatar}
                        alt="Your story"
                        width={66}
                        height={66}
                      />
                    </div>
                  </div>
                  <div className="story-username">Your Story</div>
                </div>
              </Link>
              <button
                className="add-story-plus-btn"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Add to your story"
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
              </button>
            </div>
          </>
        )}
        
        {users.map((u) => {
          const inactive = !activeMap[u.id];
          const isCloseFriend = u.isCloseFriend;
          const isLive = u.isLive;
          
          return (
            <Link key={u.id} href={`/stories/${u.id}`} aria-label={`Open ${u.username}'s stories`}>
              <div className="story-avatar-wrapper">
                <div className={`story-avatar-ring ${inactive ? 'inactive' : ''} ${isCloseFriend ? 'close-friend' : ''} ${isLive ? 'live' : ''}`}>
                  <div className="story-avatar-inner">
                    <Image
                      className="story-avatar"
                      src={u.avatar}
                      alt={u.username}
                      width={66}
                      height={66}
                    />
                    {isLive && (
                      <div className="live-badge">LIVE</div>
                    )}
                  </div>
                </div>
                <div className="story-username">{u.username}</div>
              </div>
            </Link>
          );
        })}
      </div>

      {canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className="story-scroll-btn right"
          aria-label="Scroll right"
        >
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
          </svg>
        </button>
      )}
    </div>
  );
}
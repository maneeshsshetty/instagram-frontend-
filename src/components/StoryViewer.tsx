'use client';

import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import type { StorySet, User } from '@/lib/storiesdata';
import { markViewed, getViewersForStory, type Viewer } from '@/lib/viewStorage';
import StoryPreloader from './StoryPreloader';

type Props = {
  allStorySets: StorySet[];
  currentUserId: string;
  initialIndex?: number;
  currentViewer: User;   // “you” in demo
  autoplayMs?: number;   // default 5000
};

export default function StoryViewer({
  allStorySets,
  currentUserId,
  initialIndex = 0,
  currentViewer,
  autoplayMs = 5000,
}: Props) {
  const router = useRouter();
  const userIndex = allStorySets.findIndex((s) => s.user.id === currentUserId);
  const [itemIndex, setItemIndex] = useState<number>(() =>
    Math.max(0, Math.min(initialIndex, (allStorySets[userIndex]?.items?.length || 1) - 1))
  );
  const [isPaused, setIsPaused] = useState(false);
  const [showViewersModal, setShowViewersModal] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [showReactions, setShowReactions] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [announcement, setAnnouncement] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [showDoubleTapHeart, setShowDoubleTapHeart] = useState(false);
  const [lastTap, setLastTap] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showScreenshotNotif, setShowScreenshotNotif] = useState(false);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  if (userIndex < 0) return <div className="container">Story not found.</div>;

  const set = allStorySets[userIndex];
  const item = set.items[itemIndex];

  // progress state
  const [progress, setProgress] = useState<number>(0);
  const rafRef = useRef<number | null>(null);
  const startedRef = useRef<number>(0);
  const pausedAtRef = useRef<number>(0);

  const viewers: Viewer[] = useMemo(() => getViewersForStory(item.id), [item.id]);
  const isOwnStory = set.user.id === currentViewer.id;

  // mark viewed for this session
  useEffect(() => {
    markViewed(item.id, currentViewer);
  }, [item.id, currentViewer]);

  const goPrevSet = useCallback(() => {
    if (userIndex > 0) {
      const prev = allStorySets[userIndex - 1];
      router.push(`/stories/${prev.user.id}?i=${Math.max(0, prev.items.length - 1)}`);
    }
  }, [userIndex, allStorySets, router]);

  const goNextSet = useCallback(() => {
    if (userIndex < allStorySets.length - 1) {
      const next = allStorySets[userIndex + 1];
      router.push(`/stories/${next.user.id}?i=0`);
    } else {
      router.push('/');
    }
  }, [userIndex, allStorySets, router]);

  const goPrev = useCallback(() => {
    if (itemIndex === 0) {
      setAnnouncement('Moving to previous user stories');
      return goPrevSet();
    }
    setAnnouncement(`Story ${itemIndex} of ${set.items.length}`);
    setItemIndex((i) => Math.max(0, i - 1));
  }, [itemIndex, goPrevSet, set.items.length]);

  const goNext = useCallback(() => {
    if (itemIndex >= set.items.length - 1) {
      setAnnouncement('Moving to next user stories');
      return goNextSet();
    }
    setAnnouncement(`Story ${itemIndex + 2} of ${set.items.length}`);
    setItemIndex((i) => Math.min(set.items.length - 1, i + 1));
  }, [itemIndex, set.items.length, goNextSet]);

  // autoplay + progress animation frame
  useEffect(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setProgress(0);
    startedRef.current = performance.now();
    pausedAtRef.current = 0;

    const loop = (t: number) => {
      if (isPaused) {
        if (pausedAtRef.current === 0) {
          pausedAtRef.current = t;
        }
        rafRef.current = requestAnimationFrame(loop);
        return;
      }

      if (pausedAtRef.current > 0) {
        startedRef.current += t - pausedAtRef.current;
        pausedAtRef.current = 0;
      }

      const elapsed = t - startedRef.current;
      const p = Math.min(1, elapsed / autoplayMs);
      setProgress(p);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(loop);
      } else {
        goNext();
      }
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [item.id, autoplayMs, isPaused, goNext]);

  // reset when user changes through router
  useEffect(() => {
    setItemIndex(0);
  }, [currentUserId]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'Escape') {
        router.push('/');
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goPrev, goNext, router]);

  // Handle mouse/touch hold to pause
  const handlePointerDown = () => {
    setIsPaused(true);
  };

  const handlePointerUp = () => {
    setIsPaused(false);
  };

  const timeAgo = useMemo(() => {
    const diff = Date.now() - new Date(item.timestamp).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h`;
    const days = Math.floor(hrs / 24);
    return `${days}d`;
  }, [item.timestamp]);

  const handleSendReply = () => {
    if (replyText.trim()) {
      // In a real app, this would send the reply to the backend
      console.log('Reply sent:', replyText);
      setReplyText('');
    }
  };

  // Touch/swipe handlers with improved gesture detection
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
    setTouchStartY(e.touches[0].clientY);
    setIsDragging(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStart || touchStartY === null) return;
    
    const currentTouch = e.touches[0].clientX;
    const currentTouchY = e.touches[0].clientY;
    const diffX = touchStart - currentTouch;
    const diffY = touchStartY - currentTouchY;
    
    // Detect if it's a vertical swipe (for pull-down to close)
    if (Math.abs(diffY) > Math.abs(diffX) && Math.abs(diffY) > 30) {
      setIsDragging(true);
      // Pull down to close gesture
      if (diffY < -100) {
        router.push('/');
      }
      return;
    }
    
    // Horizontal swipe for navigation
    if (Math.abs(diffX) > 50 && !isDragging) {
      if (diffX > 0) {
        setSwipeDirection('right');
      } else {
        setSwipeDirection('left');
      }
    }
  };

  const handleTouchEnd = () => {
    if (!isDragging && swipeDirection === 'right') {
      goNext();
    } else if (!isDragging && swipeDirection === 'left') {
      goPrev();
    }
    setTouchStart(null);
    setTouchStartY(null);
    setSwipeDirection(null);
    setIsDragging(false);
  };

  const handleReaction = (emoji: string) => {
    console.log('Reaction:', emoji);
    setShowReactions(false);
    // In a real app, this would send the reaction to the backend
  };

  const handleDoubleTap = (e: React.MouseEvent | React.TouchEvent) => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;
    
    if (now - lastTap < DOUBLE_TAP_DELAY) {
      // Double tap detected
      e.preventDefault();
      setShowDoubleTapHeart(true);
      handleReaction('❤️');
      // Add haptic feedback on supported devices
      if ('vibrate' in navigator) {
        navigator.vibrate(50);
      }
      setTimeout(() => setShowDoubleTapHeart(false), 800);
    }
    setLastTap(now);
  };

  const handleStageClick = (e: React.MouseEvent) => {
    // Check if click is in the middle third (for double tap)
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const third = rect.width / 3;
    
    if (x > third && x < third * 2) {
      handleDoubleTap(e);
    }
  };

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
  };

  // Update video mute state when ref changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted, item.id]);

  // Screenshot detection (simulated - real implementation would use visibility API)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // Simulate screenshot detection
        const isScreenshot = Math.random() > 0.7; // 30% chance for demo
        if (isScreenshot) {
          setShowScreenshotNotif(true);
          setTimeout(() => setShowScreenshotNotif(false), 3000);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Reset loading state when item changes
  useEffect(() => {
    setIsLoading(true);
  }, [item.id]);

  return (
    <>
      <StoryPreloader 
        allStorySets={allStorySets} 
        currentUserId={currentUserId} 
        currentItemIndex={itemIndex} 
      />
      {/* Screen reader announcements */}
      <div 
        role="status" 
        aria-live="polite" 
        aria-atomic="true"
        style={{ 
          position: 'absolute', 
          left: '-10000px', 
          width: '1px', 
          height: '1px', 
          overflow: 'hidden' 
        }}
      >
        {announcement}
      </div>
      <div className="story-viewer-root" role="main" aria-label="Story viewer">
        {/* progress */}
        <div className="story-progress" aria-label="Story progress">
          {set.items.map((it, idx) => (
            <div key={it.id} className="progress-bar">
              <div
                className="progress-inner"
                style={{
                  width:
                    idx < itemIndex ? '100%' : idx > itemIndex ? '0%' : `${Math.round(progress * 100)}%`,
                }}
              />
            </div>
          ))}
        </div>

        {/* header */}
        <div className="story-header">
          <Image src={set.user.avatar} alt={set.user.username} width={32} height={32} />
          <div className="meta">
            <div className="username">{set.user.username}</div>
            <div className="time">{timeAgo}</div>
          </div>
          <div className="story-header-actions">
            <button className="story-header-btn" onClick={() => setIsPaused((p) => !p)} aria-label={isPaused ? 'Play' : 'Pause'}>
              {isPaused ? (
                <svg fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              ) : (
                <svg fill="currentColor" viewBox="0 0 24 24"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>
              )}
            </button>
            <button className="story-menu-btn" onClick={() => setShowMenu(!showMenu)} aria-label="More options">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="5" r="2"/>
                <circle cx="12" cy="12" r="2"/>
                <circle cx="12" cy="19" r="2"/>
              </svg>
            </button>
            <button className="story-header-btn" onClick={() => router.push('/')} aria-label="Close">
              <svg fill="currentColor" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
            </button>
          </div>
        </div>

        {/* stage */}
        <div 
          className="story-stage" 
          onPointerDown={handlePointerDown} 
          onPointerUp={handlePointerUp} 
          onPointerLeave={handlePointerUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onClick={handleStageClick}
        >
          {isLoading && <div className="story-media-loading" />}
          
          {item.type === 'image' ? (
            <Image
              priority
              className="story-media"
              src={item.url}
              alt={item.caption ?? 'story'}
              width={720}
              height={1280}
              onLoad={handleImageLoad}
              style={{ opacity: isLoading ? 0 : 1, transition: 'opacity 0.3s' }}
            />
          ) : (
            <>
              <video
                ref={videoRef}
                className="story-media"
                src={item.url}
                playsInline
                autoPlay
                muted={isMuted}
                onEnded={goNext}
                onLoadedData={handleImageLoad}
                controls={false}
                style={{ opacity: isLoading ? 0 : 1, transition: 'opacity 0.3s' }}
              />
              <button 
                className="mute-toggle-btn" 
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? (
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                  </svg>
                ) : (
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                  </svg>
                )}
              </button>
            </>
          )}

          {/* tap zones */}
          <div className="tap-zones" aria-hidden>
            <div className="tap-zone" onClick={goPrev} />
            <div className="tap-zone" onClick={goNext} />
          </div>

          {/* swipe indicators */}
          {swipeDirection && (
            <div className={`swipe-indicator ${swipeDirection} visible`}>
              {swipeDirection === 'left' ? '← Previous' : 'Next →'}
            </div>
          )}

          {/* pause indicator */}
          {isPaused && (
            <div className="pause-indicator">
              <svg fill="currentColor" viewBox="0 0 24 24"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>
            </div>
          )}

          {/* double tap heart */}
          {showDoubleTapHeart && (
            <div className="double-tap-heart">
              <svg fill="#fff" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </div>
          )}

          {/* Screenshot notification */}
          {showScreenshotNotif && (
            <div className="screenshot-notif">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
              </svg>
              <span>{set.user.username} took a screenshot</span>
            </div>
          )}

          {/* reactions */}
          <div className={`story-reactions ${showReactions ? 'visible' : ''}`}>
            <button className="reaction-btn" onClick={() => handleReaction('❤️')} aria-label="Heart">❤️</button>
            <button className="reaction-btn" onClick={() => handleReaction('😂')} aria-label="Laugh">😂</button>
            <button className="reaction-btn" onClick={() => handleReaction('😮')} aria-label="Wow">😮</button>
            <button className="reaction-btn" onClick={() => handleReaction('😢')} aria-label="Sad">😢</button>
            <button className="reaction-btn" onClick={() => handleReaction('👏')} aria-label="Clap">👏</button>
            <button className="reaction-btn" onClick={() => handleReaction('🔥')} aria-label="Fire">🔥</button>
          </div>
        </div>

        {/* footer */}
        <div className="story-footer">
          {!isOwnStory && (
            <div className="story-reply-box">
              <input
                type="text"
                className="story-reply-input"
                placeholder={`Reply to ${set.user.username}...`}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendReply()}
              />
              <button 
                className="story-action-btn" 
                onClick={() => setShowReactions(!showReactions)} 
                aria-label="React to story"
              >
                <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
              </button>
              <button className="story-action-btn" onClick={handleSendReply} aria-label="Send">
                <svg fill="currentColor" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
              </button>
            </div>
          )}

          {item.caption && <div className="story-caption">{item.caption}</div>}

          {isOwnStory && (
            <div className="viewers" onClick={() => setShowViewersModal(true)}>
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
              </svg>
              <strong>{viewers.length}</strong>
              {viewers.length > 0 && (
                <span>
                  {viewers.slice(0, 2).map((v) => v.username).join(', ')}
                  {viewers.length > 2 && ` +${viewers.length - 2}`}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Story Menu Dropdown */}
      {showMenu && (
        <div className="story-menu-dropdown">
          {isOwnStory ? (
            <>
              <button className="story-menu-item" onClick={() => { console.log('Save'); setShowMenu(false); }}>
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"/>
                </svg>
                Save Story
              </button>
              <button className="story-menu-item" onClick={() => { console.log('Share'); setShowMenu(false); }}>
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
                </svg>
                Share Story
              </button>
              <button className="story-menu-item" onClick={() => { console.log('Archive'); setShowMenu(false); }}>
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.54 5.23l-1.39-1.68C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27zM12 17.5L6.5 12H10v-2h4v2h3.5L12 17.5zM5.12 5l.81-1h12l.94 1H5.12z"/>
                </svg>
                Archive Story
              </button>
              <button className="story-menu-item danger" onClick={() => { console.log('Delete'); setShowMenu(false); }}>
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                </svg>
                Delete Story
              </button>
            </>
          ) : (
            <>
              <button className="story-menu-item" onClick={() => { console.log('Report'); setShowMenu(false); }}>
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                </svg>
                Report
              </button>
              <button className="story-menu-item" onClick={() => { console.log('Share'); setShowMenu(false); }}>
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
                </svg>
                Share Story
              </button>
              <button className="story-menu-item" onClick={() => { console.log('Copy link'); setShowMenu(false); }}>
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/>
                </svg>
                Copy Link
              </button>
              <button className="story-menu-item" onClick={() => { console.log('Mute'); setShowMenu(false); }}>
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                </svg>
                Mute Story
              </button>
              <button className="story-menu-item danger" onClick={() => { console.log('Unfollow'); setShowMenu(false); }}>
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11H7v-2h10v2z"/>
                </svg>
                Unfollow
              </button>
            </>
          )}
        </div>
      )}

      {/* Viewers Modal */}
      {showViewersModal && (
        <div className="viewers-modal-overlay" onClick={() => setShowViewersModal(false)}>
          <div className="viewers-modal" onClick={(e) => e.stopPropagation()}>
            <div className="viewers-modal-header">
              <div className="viewers-modal-title">Viewers ({viewers.length})</div>
              <button className="viewers-modal-close" onClick={() => setShowViewersModal(false)}>
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                </svg>
              </button>
            </div>
            <div className="viewers-modal-list">
              {viewers.length === 0 ? (
                <div style={{ padding: '40px 16px', textAlign: 'center', color: 'var(--muted)' }}>
                  No views yet
                </div>
              ) : (
                viewers.map((viewer) => (
                  <div key={viewer.id} className="viewer-item">
                    <Image
                      className="viewer-avatar"
                      src={viewer.avatar}
                      alt={viewer.username}
                      width={44}
                      height={44}
                    />
                    <div className="viewer-info">
                      <div className="viewer-username">{viewer.username}</div>
                      <div className="viewer-time">
                        {(() => {
                          const diff = Date.now() - viewer.at;
                          const mins = Math.floor(diff / 60000);
                          if (mins < 1) return 'Just now';
                          if (mins < 60) return `${mins}m ago`;
                          const hrs = Math.floor(mins / 60);
                          if (hrs < 24) return `${hrs}h ago`;
                          const days = Math.floor(hrs / 24);
                          return `${days}d ago`;
                        })()}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

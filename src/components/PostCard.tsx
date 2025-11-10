'use client';

import { useState } from 'react';
import Image from 'next/image';

type PostCardProps = {
  username: string;
  location?: string;
  avatarUrl: string;
  imageUrl: string;
  likes: number;
  caption: string;
  commentsCount: number;
  timestamp: string;
};

export default function PostCard({
  username,
  location,
  avatarUrl,
  imageUrl,
  likes,
  caption,
  commentsCount,
  timestamp,
}: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likesCount, setLikesCount] = useState(likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);
  };

  return (
    <article className="instagram-post">
      <div className="post-header">
        <div className="post-user-info">
          <Image
            src={avatarUrl}
            alt={username}
            width={32}
            height={32}
            className="post-avatar"
          />
          <div className="post-user-details">
            <span className="post-username">{username}</span>
            {location && <span className="post-location">{location}</span>}
          </div>
        </div>
        <button className="post-menu-btn" aria-label="More options">
          <svg fill="currentColor" viewBox="0 0 24 24" width="24" height="24">
            <circle cx="12" cy="5" r="2"/>
            <circle cx="12" cy="12" r="2"/>
            <circle cx="12" cy="19" r="2"/>
          </svg>
        </button>
      </div>
      
      <div className="post-image-container">
        <Image
          src={imageUrl}
          alt="Post"
          width={600}
          height={600}
          className="post-image"
        />
      </div>

      <div className="post-actions">
        <div className="post-actions-left">
          <button 
            className={`post-action-btn ${isLiked ? 'liked' : ''}`}
            onClick={handleLike}
            aria-label="Like"
          >
            {isLiked ? (
              <svg fill="#ed4956" viewBox="0 0 24 24" width="24" height="24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            ) : (
              <svg fill="currentColor" viewBox="0 0 24 24" width="24" height="24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            )}
          </button>
          <button className="post-action-btn" aria-label="Comment">
            <svg fill="currentColor" viewBox="0 0 24 24" width="24" height="24">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
            </svg>
          </button>
          <button className="post-action-btn" aria-label="Share">
            <svg fill="currentColor" viewBox="0 0 24 24" width="24" height="24">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          </button>
        </div>
        <button 
          className={`post-action-btn ${isSaved ? 'saved' : ''}`}
          onClick={() => setIsSaved(!isSaved)}
          aria-label="Save"
        >
          {isSaved ? (
            <svg fill="currentColor" viewBox="0 0 24 24" width="24" height="24">
              <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
            </svg>
          ) : (
            <svg fill="currentColor" viewBox="0 0 24 24" width="24" height="24">
              <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
            </svg>
          )}
        </button>
      </div>

      <div className="post-likes">
        <strong>{likesCount.toLocaleString()} likes</strong>
      </div>

      <div className="post-caption">
        <span className="post-caption-username">{username}</span>
        <span className="post-caption-text">{caption}</span>
      </div>

      <button className="post-view-comments">View all {commentsCount} comments</button>

      <div className="post-timestamp">{timestamp}</div>
    </article>
  );
}
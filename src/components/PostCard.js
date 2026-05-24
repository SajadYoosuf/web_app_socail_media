import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MessageCircle, Repeat, Heart, Share2 } from 'lucide-react';
import { UserAvatar } from './UserAvatar';
import styles from '../styles/components.module.css';

export function PostCard({ post, user }) {
  const router = useRouter();
  
  // Set deterministic mock counts based on post ID
  const commentCount = (post.id * 3) % 15 + 2;
  const initialLikes = (post.id * 7) % 120 + 5;
  const initialRetweets = (post.id * 2) % 45 + 1;

  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);
  const [retweets, setRetweets] = useState(initialRetweets);
  const [isRetweeted, setIsRetweeted] = useState(false);

  const authorName = user?.name || 'Loading Author...';
  const authorUsername = user?.username || 'username';

  const handleLike = (e) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleRetweet = (e) => {
    e.stopPropagation();
    setIsRetweeted(!isRetweeted);
    setRetweets(prev => isRetweeted ? prev - 1 : prev + 1);
  };

  const handleCardClick = () => {
    router.push(`/posts/${post.id}`);
  };

  return (
    <div className={`${styles.postCard} fade-in`} onClick={handleCardClick}>
      {/* User Avatar linking to Profile */}
      <div onClick={(e) => e.stopPropagation()}>
        <Link href={`/users/${post.userId}`} className={styles.avatarLink}>
          <UserAvatar name={authorName} username={authorUsername} />
        </Link>
      </div>

      <div className={styles.postBody}>
        {/* Author Header */}
        <div className={styles.postHeader} onClick={(e) => e.stopPropagation()}>
          <Link href={`/users/${post.userId}`} className={styles.authorName}>
            {authorName}
          </Link>
          <span className={styles.authorUsername}>@{authorUsername}</span>
          <span className={styles.postDot}>·</span>
          <span className={styles.postTime}>
            {post.isLocal ? 'Just now' : `${(post.id % 24) + 1}h`}
          </span>
        </div>

        {/* Content */}
        <h4 className={styles.postTitle}>{post.title}</h4>
        <p className={styles.postText}>{post.body}</p>

        {/* Actions bar */}
        <div className={styles.postActions} onClick={(e) => e.stopPropagation()}>
          {/* Comments Button */}
          <button 
            className={`${styles.actionButton} ${styles.comment}`}
            onClick={() => router.push(`/posts/${post.id}`)}
            title="Reply"
          >
            <span className={styles.actionIcon} style={{ display: 'flex', alignItems: 'center' }}>
              <MessageCircle size={16} />
            </span>
            <span className={styles.actionCount}>{commentCount}</span>
          </button>

          {/* Retweet Button */}
          <button 
            className={`${styles.actionButton} ${styles.retweet} ${isRetweeted ? styles.active : ''}`}
            onClick={handleRetweet}
            title="Repost"
          >
            <span className={styles.actionIcon} style={{ display: 'flex', alignItems: 'center' }}>
              <Repeat size={16} />
            </span>
            <span className={styles.actionCount}>{retweets}</span>
          </button>

          {/* Like Button */}
          <button 
            className={`${styles.actionButton} ${styles.like} ${isLiked ? styles.active : ''}`}
            onClick={handleLike}
            title="Like"
          >
            <span className={styles.actionIcon} style={{ display: 'flex', alignItems: 'center' }}>
              <Heart size={16} fill={isLiked ? "currentColor" : "none"} />
            </span>
            <span className={styles.actionCount}>{likes}</span>
          </button>

          {/* Share Button (Mock) */}
          <button 
            className={`${styles.actionButton} ${styles.share}`}
            onClick={() => alert('Post link copied to clipboard!')}
            title="Share"
          >
            <span className={styles.actionIcon} style={{ display: 'flex', alignItems: 'center' }}>
              <Share2 size={16} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

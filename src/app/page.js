'use client';

import React, { useState, useEffect } from 'react';
import { Image as ImageIcon, BarChart2, Smile, Calendar } from 'lucide-react';
import { useFeed } from '../hooks/useFeed';
import { PostCard } from '../components/PostCard';
import { ErrorState } from '../components/ErrorState';
import { UserAvatar } from '../components/UserAvatar';
import layoutStyles from '../styles/layout.module.css';
import pageStyles from '../styles/pages.module.css';

// Shimmer skeleton loading post card
function ShimmerPostCard() {
  return (
    <div className={pageStyles.shimmerCard}>
      <div className={`${pageStyles.shimmerAvatar} shimmer`} />
      <div className={pageStyles.shimmerContent}>
        <div className={pageStyles.shimmerHeader}>
          <div className={`${pageStyles.shimmerName} shimmer`} />
          <div className={`${pageStyles.shimmerUsername} shimmer`} />
        </div>
        <div className={`${pageStyles.shimmerTitle} shimmer`} />
        <div className={`${pageStyles.shimmerText} shimmer`} style={{ width: '80%' }} />
        <div className={`${pageStyles.shimmerText} shimmer`} style={{ width: '95%' }} />
        <div className={pageStyles.shimmerActions}>
          <div className={`${pageStyles.shimmerAction} shimmer`} />
          <div className={`${pageStyles.shimmerAction} shimmer`} />
          <div className={`${pageStyles.shimmerAction} shimmer`} />
        </div>
      </div>
    </div>
  );
}

import { useSearchParams } from 'next/navigation';

function FeedContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q') || '';

  const {
    posts,
    users,
    loading,
    error,
    refresh,
    addPost,
    setSearchQuery,
  } = useFeed();

  const [localTitle, setLocalTitle] = useState('');
  const [localBody, setLocalBody] = useState('');

  // Synchronize searchQuery from URL parameters
  useEffect(() => {
    setSearchQuery(searchQuery);
  }, [searchQuery, setSearchQuery]);

  // Hook into the layout's global composer trigger
  useEffect(() => {
    const handleGlobalPost = (e) => {
      const { title, body } = e.detail;
      addPost(title, body);
    };

    window.addEventListener('add-local-post', handleGlobalPost);
    return () => window.removeEventListener('add-local-post', handleGlobalPost);
  }, [addPost]);

  const handleInlineSubmit = (e) => {
    e.preventDefault();
    if (!localTitle.trim() || !localBody.trim()) return;

    addPost(localTitle, localBody);
    setLocalTitle('');
    setLocalBody('');
  };

  return (
    <div className="fade-in">
      {/* Sticky page header */}
      <header className={layoutStyles.header}>
        <span>Home</span>
      </header>

      {/* Inline composer widget at top of feed */}
      <div className={pageStyles.composerCard}>
        <UserAvatar name="Leanne Graham" username="Bret" size={40} />
        <form className={pageStyles.composerBody} onSubmit={handleInlineSubmit}>
          <input
            type="text"
            placeholder="Post Title..."
            value={localTitle}
            onChange={(e) => setLocalTitle(e.target.value)}
            className={pageStyles.composerInputTitle}
            required
          />
          <textarea
            placeholder="Share something interesting..."
            value={localBody}
            onChange={(e) => setLocalBody(e.target.value)}
            className={pageStyles.composerInputText}
            required
          />
          <div className={pageStyles.composerActions}>
            <div className={pageStyles.composerToolbar}>
              <span className={pageStyles.toolbarIcon} style={{ display: 'flex' }}><ImageIcon size={16} /></span>
              <span className={pageStyles.toolbarIcon} style={{ display: 'flex' }}><BarChart2 size={16} /></span>
              <span className={pageStyles.toolbarIcon} style={{ display: 'flex' }}><Smile size={16} /></span>
              <span className={pageStyles.toolbarIcon} style={{ display: 'flex' }}><Calendar size={16} /></span>
            </div>
            <button
              type="submit"
              className={pageStyles.publishButton}
              disabled={!localTitle.trim() || !localBody.trim()}
            >
              Post
            </button>
          </div>
        </form>
      </div>

      {/* Main post list area */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {loading ? (
          // Load 5 shimmers to simulate skeleton structure
          Array.from({ length: 5 }).map((_, idx) => <ShimmerPostCard key={idx} />)
        ) : error ? (
          <ErrorState message={error} onRetry={refresh} />
        ) : posts.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
            No posts found. Be the first to share something!
          </div>
        ) : (
          posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              user={users[post.userId] || { name: 'Leanne Graham', username: 'Bret' }}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <React.Suspense fallback={<div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>Loading feed...</div>}>
      <FeedContent />
    </React.Suspense>
  );
}

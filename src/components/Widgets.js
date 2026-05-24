'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import { UserAvatar } from './UserAvatar';
import { userService } from '../services/userService';
import styles from '../styles/components.module.css';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';

export function Widgets() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q') || '';

  const [users, setUsers] = useState([]);
  const [following, setFollowing] = useState({});

  useEffect(() => {
    async function loadUsers() {
      try {
        const fetchedUsers = await userService.getUsers();
        // Filter out Leanne Graham (ID 1) and keep 3 suggestions
        const filtered = fetchedUsers.filter(u => u.id !== 1).slice(0, 3);
        setUsers(filtered);
      } catch (err) {
        console.error('Failed to load user suggestions', err);
      }
    }
    loadUsers();
  }, []);

  const handleFollowToggle = (userId) => {
    setFollowing(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };

  const handleSearchChange = (value) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set('q', value);
    } else {
      params.delete('q');
    }
    
    // Smoothly route to the search query on the Home page feed
    if (pathname === '/' || pathname === '/explore') {
      router.push(`${pathname}?${params.toString()}`);
    } else {
      router.push(`/?${params.toString()}`);
    }
  };

  const trendTopics = [
    { category: 'Technology · Trending', topic: '#NextJS15', posts: '24.5K posts' },
    { category: 'Design · Trending', topic: 'Vanilla CSS Modules', posts: '12.8K posts' },
    { category: 'Flutter · Trending', topic: 'MVVM Architecture', posts: '45.1K posts' },
    { category: 'News · Trending', topic: 'JSONPlaceholder API', posts: '8.4K posts' },
  ];

  return (
    <div className={styles.widgetsWrapper}>
      {/* Search Bar */}
      <div className={styles.searchBar}>
        <span className={styles.searchIcon} style={{ display: 'flex', alignItems: 'center' }}>
          <Search size={18} />
        </span>
        <input
          type="text"
          placeholder="Search feed..."
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          className={styles.searchInput}
        />
        {searchQuery && (
          <button 
            className={styles.searchClear} 
            onClick={() => handleSearchChange('')}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}
          >
            <X size={12} />
          </button>
        )}
      </div>

      {/* Trending Topics */}
      <div className={styles.widgetCard}>
        <h3 className={styles.widgetTitle}>What's happening</h3>
        <div className={styles.trendsList}>
          {trendTopics.map((trend, idx) => (
            <div key={idx} className={styles.trendItem}>
              <span className={styles.trendCategory}>{trend.category}</span>
              <span className={styles.trendTopic}>{trend.topic}</span>
              <span className={styles.trendCount}>{trend.posts}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Who to Follow Suggestions */}
      {users.length > 0 && (
        <div className={styles.widgetCard}>
          <h3 className={styles.widgetTitle}>Who to follow</h3>
          <div className={styles.usersSuggestions}>
            {users.map((user) => (
              <div key={user.id} className={styles.userSuggestionCard}>
                <Link href={`/users/${user.id}`} className={styles.suggestionLink}>
                  <UserAvatar name={user.name} username={user.username} size={36} />
                  <div className={styles.suggestionMeta}>
                    <span className={styles.suggestionName}>{user.name}</span>
                    <span className={styles.suggestionUsername}>@{user.username}</span>
                  </div>
                </Link>
                <button
                  className={`${styles.followButton} ${
                    following[user.id] ? styles.following : ''
                  }`}
                  onClick={() => handleFollowToggle(user.id)}
                >
                  {following[user.id] ? 'Following' : 'Follow'}
                </button>
              </div>
            ))}
          </div>
          <Link href="/explore" className={styles.viewMore}>
            Show more
          </Link>
        </div>
      )}
    </div>
  );
}

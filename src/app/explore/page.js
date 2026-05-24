'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useUsers } from '../../hooks/useUsers';
import { UserAvatar } from '../../components/UserAvatar';
import { ErrorState } from '../../components/ErrorState';
import layoutStyles from '../../styles/layout.module.css';
import pageStyles from '../../styles/pages.module.css';

export default function Explore() {
  const { users, loading, error, refresh } = useUsers();
  const [followingStates, setFollowingStates] = useState({});

  const handleFollowToggle = (userId, e) => {
    e.preventDefault();
    e.stopPropagation();
    setFollowingStates((prev) => ({
      ...prev,
      [userId]: !prev[userId],
    }));
  };

  return (
    <div className="fade-in">
      {/* Sticky Header */}
      <header className={layoutStyles.header}>
        <span>Explore Users</span>
      </header>

      {loading ? (
        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Finding creators to follow...
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={refresh} />
      ) : users.length === 0 ? (
        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          No creators found.
        </div>
      ) : (
        /* Creator Cards Grid */
        <div className={pageStyles.exploreGrid}>
          {users.map((user) => {
            const isFollowing = followingStates[user.id];
            
            return (
              <Link href={`/users/${user.id}`} key={user.id} className={pageStyles.exploreCard}>
                <div className={pageStyles.exploreCardAvatar}>
                  <UserAvatar name={user.name} username={user.username} size={64} />
                </div>
                <h3 className={pageStyles.exploreCardName}>{user.name}</h3>
                <span className={pageStyles.exploreCardUsername}>@{user.username}</span>
                <span className={pageStyles.exploreCardEmail}>{user.email}</span>
                
                <button
                  onClick={(e) => handleFollowToggle(user.id, e)}
                  className={`${pageStyles.profileEditButton} ${pageStyles.exploreCardButton}`}
                  style={
                    isFollowing
                      ? {}
                      : { backgroundColor: '#ffffff', color: '#000000', border: 'none' }
                  }
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

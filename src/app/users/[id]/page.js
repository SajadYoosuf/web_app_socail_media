'use client';

import React, { use } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, MapPin, Link2, Mail, Phone, Briefcase } from 'lucide-react';
import { useUserProfile } from '../../../hooks/useUserProfile';
import { PostCard } from '../../../components/PostCard';
import { UserAvatar } from '../../../components/UserAvatar';
import { ErrorState } from '../../../components/ErrorState';
import layoutStyles from '../../../styles/layout.module.css';
import pageStyles from '../../../styles/pages.module.css';

export default function UserProfile({ params }) {
  const router = useRouter();
  const { id } = use(params);

  const {
    user,
    posts,
    loading,
    error,
    refresh,
  } = useUserProfile(id);

  // Generate generic profile stats based on ID
  const followersCount = (id * 143) % 2500 + 120;
  const followingCount = (id * 97) % 800 + 80;

  return (
    <div className="fade-in">
      {/* Sticky header */}
      <header className={layoutStyles.header}>
        <button onClick={() => router.back()} className={layoutStyles.backButton} title="Back" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ArrowLeft size={20} />
        </button>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '1.15rem', fontWeight: 800 }}>
            {loading ? 'Profile' : user?.name}
          </span>
          {!loading && !error && (
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 400 }}>
              {posts.length} Posts
            </span>
          )}
        </div>
      </header>

      {loading ? (
        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Loading profile...
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={refresh} />
      ) : !user ? (
        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          User not found.
        </div>
      ) : (
        <>
          {/* Header Card */}
          <div className={pageStyles.profileHeaderCard}>
            {/* Brand gradient banner */}
            <div className={pageStyles.profileBanner} />

            <div className={pageStyles.profileMetaSection}>
              {/* Overlapping Avatar */}
              <div className={pageStyles.profileAvatarWrapper}>
                <UserAvatar name={user.name} username={user.username} size={90} />
              </div>

              {/* Mock interactive actions */}
              <div className={pageStyles.profileActionRow}>
                {user.id === 1 ? (
                  <button className={pageStyles.profileEditButton} onClick={() => alert('Editing profile is mock!')}>
                    Edit profile
                  </button>
                ) : (
                  <button
                    className={pageStyles.profileEditButton}
                    style={{ backgroundColor: '#ffffff', color: '#000000', border: 'none' }}
                    onClick={() => alert(`Followed @${user.username}!`)}
                  >
                    Follow
                  </button>
                )}
              </div>

              {/* Title & Handles */}
              <h1 className={pageStyles.profileTitleName}>{user.name}</h1>
              <span className={pageStyles.profileTitleUsername}>@{user.username}</span>

              {/* Bio & Links */}
              <p className={pageStyles.profileBio} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Briefcase size={16} style={{ color: 'var(--text-secondary)' }} />
                <span>Working at <strong>{user.company.name}</strong>. {user.company.catchPhrase}.</span>
              </p>

              {/* Interactive Location/Contact Grid */}
              <div className={pageStyles.profileDetailsGrid}>
                <div className={pageStyles.profileDetailItem}>
                  <MapPin size={16} />
                  <span>{user.address.city}, {user.address.street}</span>
                </div>
                <div className={pageStyles.profileDetailItem}>
                  <Link2 size={16} />
                  <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>
                    {user.website}
                  </a>
                </div>
                <div className={pageStyles.profileDetailItem}>
                  <Mail size={16} />
                  <span>{user.email}</span>
                </div>
                <div className={pageStyles.profileDetailItem}>
                  <Phone size={16} />
                  <span>{user.phone}</span>
                </div>
              </div>

              {/* Followers/Following metrics */}
              <div className={pageStyles.profileStats}>
                <span>
                  <span className={pageStyles.profileStatNum}>{followingCount}</span> Following
                </span>
                <span>
                  <span className={pageStyles.profileStatNum}>{followersCount}</span> Followers
                </span>
              </div>
            </div>

            {/* Profile Tab Indicators */}
            <div className={pageStyles.profileTabs}>
              <div className={`${pageStyles.profileTab} ${pageStyles.active}`}>Posts</div>
              <div className={pageStyles.profileTab} onClick={() => alert('Replies tab is coming soon!')}>Replies</div>
              <div className={pageStyles.profileTab} onClick={() => alert('Media tab is coming soon!')}>Media</div>
            </div>
          </div>

          {/* User's Posts list feed */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {posts.length === 0 ? (
              <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                This user hasn't posted anything yet.
              </div>
            ) : (
              posts.map((post) => (
                <PostCard key={post.id} post={post} user={user} />
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}

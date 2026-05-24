'use client';

import React, { useState } from 'react';
import { Image as ImageIcon, BarChart2, Smile, MapPin, Feather } from 'lucide-react';
import { NetworkStatus } from '../components/NetworkStatus';
import { Sidebar } from '../components/Sidebar';
import { Widgets } from '../components/Widgets';
import styles from '../styles/layout.module.css';
import pageStyles from '../styles/pages.module.css';
import './globals.css';

export default function RootLayout({ children }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showComposer, setShowComposer] = useState(false);
  const [composerTitle, setComposerTitle] = useState('');
  const [composerBody, setComposerBody] = useState('');

  // Access the global addPost method by dispatching a custom event
  const handlePublish = (e) => {
    e.preventDefault();
    if (!composerTitle.trim() || !composerBody.trim()) return;

    // Dispatch custom event to let useFeed catch it
    const event = new CustomEvent('add-local-post', {
      detail: { title: composerTitle, body: composerBody }
    });
    window.dispatchEvent(event);

    // Reset composer
    setComposerTitle('');
    setComposerBody('');
    setShowComposer(false);
  };

  return (
    <html lang="en">
      <head>
        <title>Gravity — Connect & Share</title>
        <meta name="description" content="A modern professional social media platform built with Next.js." />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        {/* Network Status Toaster */}
        <NetworkStatus />

        <div className={styles.container}>
          {/* Left Column Sidebar */}
          <aside className={styles.sidebar}>
            <Sidebar onDraftClick={() => setShowComposer(true)} />
          </aside>

          {/* Center Column Main Content */}
          <main className={styles.mainContent}>
            {/* Overlay Dialog for Composer when Sidebar Draft button is clicked */}
            {showComposer && (
              <div className={`${pageStyles.composerCard} fade-in`}>
                <div className={pageStyles.composerBody}>
                  <input
                    type="text"
                    placeholder="Give your post a title..."
                    value={composerTitle}
                    onChange={(e) => setComposerTitle(e.target.value)}
                    className={pageStyles.composerInputTitle}
                  />
                  <textarea
                    placeholder="What is happening on your mind?"
                    value={composerBody}
                    onChange={(e) => setComposerBody(e.target.value)}
                    className={pageStyles.composerInputText}
                  />
                  <div className={pageStyles.composerActions}>
                    <div className={pageStyles.composerToolbar}>
                      <span className={pageStyles.toolbarIcon} style={{ display: 'flex' }}><ImageIcon size={16} /></span>
                      <span className={pageStyles.toolbarIcon} style={{ display: 'flex' }}><BarChart2 size={16} /></span>
                      <span className={pageStyles.toolbarIcon} style={{ display: 'flex' }}><Smile size={16} /></span>
                      <span className={pageStyles.toolbarIcon} style={{ display: 'flex' }}><MapPin size={16} /></span>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        className={pageStyles.profileEditButton}
                        style={{ padding: '6px 16px', fontSize: '0.85rem' }}
                        onClick={() => setShowComposer(false)}
                      >
                        Cancel
                      </button>
                      <button
                        className={pageStyles.publishButton}
                        onClick={handlePublish}
                        disabled={!composerTitle.trim() || !composerBody.trim()}
                      >
                        Publish
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Render children views (pages) */}
            {children}

            {/* Mobile Floating Action Button (FAB) */}
            <button
              className={styles.mobileFab}
              onClick={() => setShowComposer(true)}
              title="Draft Post"
            >
              <Feather size={22} />
            </button>
          </main>

          {/* Right Column Widgets */}
          <aside className={styles.widgets}>
            <React.Suspense fallback={<div style={{ color: 'var(--text-secondary)' }}>Loading suggestions...</div>}>
              <Widgets />
            </React.Suspense>
          </aside>
        </div>
      </body>
    </html>
  );
}

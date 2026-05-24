'use client';

import React, { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, MessageCircle, Repeat, Heart, Share2 } from 'lucide-react';
import { usePostDetail } from '../../../hooks/usePostDetail';
import { CommentTile } from '../../../components/CommentTile';
import { UserAvatar } from '../../../components/UserAvatar';
import { ErrorState } from '../../../components/ErrorState';
import layoutStyles from '../../../styles/layout.module.css';
import pageStyles from '../../../styles/pages.module.css';
import componentStyles from '../../../styles/components.module.css';

export default function PostDetail({ params }) {
  const router = useRouter();
  const { id } = use(params);
  
  const {
    post,
    author,
    comments,
    loading,
    error,
    refresh,
    addComment,
  } = usePostDetail(id);

  const [commentBody, setCommentBody] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [isRetweeted, setIsRetweeted] = useState(false);

  const initialLikes = post ? (post.id * 7) % 120 + 5 : 0;
  const initialRetweets = post ? (post.id * 2) % 45 + 1 : 0;

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (!commentBody.trim()) return;

    // Junior developer current user mock Leanne Graham
    addComment('Leanne Graham', 'Sincere@april.biz', commentBody);
    setCommentBody('');
  };

  return (
    <div className="fade-in">
      {/* Sticky header with back button */}
      <header className={layoutStyles.header}>
        <button onClick={() => router.back()} className={layoutStyles.backButton} title="Back" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ArrowLeft size={20} />
        </button>
        <span>Post</span>
      </header>

      {loading ? (
        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Loading post details...
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={refresh} />
      ) : !post ? (
        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Post not found.
        </div>
      ) : (
        <>
          {/* Main detailed post display */}
          <article className={pageStyles.detailPostSection}>
            <div className={pageStyles.detailAuthorHeader}>
              <Link href={`/users/${post.userId}`}>
                <UserAvatar name={author?.name} username={author?.username} size={48} />
              </Link>
              <div className={pageStyles.detailAuthorMeta}>
                <Link href={`/users/${post.userId}`} className={pageStyles.detailAuthorName}>
                  {author?.name}
                </Link>
                <span className={pageStyles.detailAuthorUsername}>@{author?.username}</span>
              </div>
            </div>

            <h2 className={pageStyles.detailTitle}>{post.title}</h2>
            <p className={pageStyles.detailText}>{post.body}</p>

            <div className={pageStyles.detailStatsBar}>
              <span>
                <span className={pageStyles.detailStatNum}>{comments.length}</span> Replies
              </span>
              <span>
                <span className={pageStyles.detailStatNum}>{isLiked ? initialLikes + 1 : initialLikes}</span> Likes
              </span>
              <span>
                <span className={pageStyles.detailStatNum}>{isRetweeted ? initialRetweets + 1 : initialRetweets}</span> Reposts
              </span>
            </div>

            <div className={pageStyles.detailActionsBar}>
              <button 
                className={`${componentStyles.actionButton} ${componentStyles.comment}`} 
                title="Reply"
                style={{ display: 'flex', alignItems: 'center' }}
              >
                <MessageCircle size={18} />
              </button>
              <button 
                className={`${componentStyles.actionButton} ${componentStyles.retweet} ${isRetweeted ? componentStyles.active : ''}`} 
                onClick={() => setIsRetweeted(!isRetweeted)}
                title="Repost"
                style={{ display: 'flex', alignItems: 'center' }}
              >
                <Repeat size={18} />
              </button>
              <button 
                className={`${componentStyles.actionButton} ${componentStyles.like} ${isLiked ? componentStyles.active : ''}`} 
                onClick={() => setIsLiked(!isLiked)}
                title="Like"
                style={{ display: 'flex', alignItems: 'center' }}
              >
                <Heart size={18} fill={isLiked ? "currentColor" : "none"} />
              </button>
              <button 
                className={`${componentStyles.actionButton} ${componentStyles.share}`} 
                onClick={() => alert('Post link copied to clipboard!')}
                title="Share"
                style={{ display: 'flex', alignItems: 'center' }}
              >
                <Share2 size={18} />
              </button>
            </div>
          </article>

          {/* Reply composer */}
          <div className={pageStyles.detailReplySection}>
            <UserAvatar name="Leanne Graham" username="Bret" size={36} />
            <form onSubmit={handleReplySubmit} style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '10px' }}>
              <textarea
                placeholder="Post your reply..."
                value={commentBody}
                onChange={(e) => setCommentBody(e.target.value)}
                className={pageStyles.replyInput}
                required
              />
              <button
                type="submit"
                className={pageStyles.replyButton}
                disabled={!commentBody.trim()}
              >
                Reply
              </button>
            </form>
          </div>

          {/* Comments Feed list */}
          <h3 className={pageStyles.commentsHeader}>Replies</h3>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {comments.length === 0 ? (
              <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                No replies yet. Start the conversation!
              </div>
            ) : (
              comments.map((comment) => (
                <CommentTile key={comment.id} comment={comment} />
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}

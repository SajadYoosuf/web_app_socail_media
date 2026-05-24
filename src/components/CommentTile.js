import React from 'react';
import { UserAvatar } from './UserAvatar';
import styles from '../styles/components.module.css';

export function CommentTile({ comment }) {
  // Generate random email-based username
  const emailUsername = comment.email.split('@')[0];
  
  // Format body by capitalizing first letter
  const formattedBody = comment.body.charAt(0).toUpperCase() + comment.body.slice(1);

  return (
    <div className={`${styles.commentTile} fade-in`}>
      <UserAvatar name={comment.name} username={emailUsername} size={36} />
      
      <div className={styles.commentContent}>
        <div className={styles.commentHeader}>
          <span className={styles.commentAuthor}>{comment.name}</span>
          <span className={styles.commentUsername}>@{emailUsername}</span>
          <span className={styles.commentDot}>·</span>
          <span className={styles.commentTime}>
            {comment.isLocal ? 'Just now' : `${(comment.id % 12) + 1}h ago`}
          </span>
        </div>
        <p className={styles.commentBody}>{formattedBody}</p>
      </div>
    </div>
  );
}

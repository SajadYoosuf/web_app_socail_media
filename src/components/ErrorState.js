import React from 'react';
import { AlertCircle } from 'lucide-react';
import styles from '../styles/components.module.css';

export function ErrorState({ message = 'An unexpected error occurred.', onRetry }) {
  return (
    <div className={`${styles.errorContainer} fade-in`}>
      <div className={styles.errorIcon} style={{ display: 'flex', color: 'var(--accent-pink)', marginBottom: '16px' }}>
        <AlertCircle size={48} />
      </div>
      <h3 className={styles.errorTitle}>Oops! Something went wrong</h3>
      <p className={styles.errorMessage}>{message}</p>
      {onRetry && (
        <button className={styles.retryButton} onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}

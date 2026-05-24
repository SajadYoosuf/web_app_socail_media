import React, { useState, useEffect } from 'react';
import { WifiOff, CheckCircle } from 'lucide-react';
import styles from '../styles/components.module.css';

export function NetworkStatus() {
  const [isOnline, setIsOnline] = useState(true);
  const [showNotification, setShowNotification] = useState(false);
  const [statusType, setStatusType] = useState('online'); // 'online' or 'offline'

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleOnline = () => {
      setIsOnline(true);
      setStatusType('online');
      setShowNotification(true);
      
      // Auto-hide online success toast after 3 seconds
      const timer = setTimeout(() => {
        setShowNotification(false);
      }, 3000);
      return () => clearTimeout(timer);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setStatusType('offline');
      setShowNotification(true);
    };

    // Set initial state
    setIsOnline(window.navigator.onLine);
    if (!window.navigator.onLine) {
      setStatusType('offline');
      setShowNotification(true);
    }

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!showNotification && isOnline) return null;

  return (
    <div
      className={`${styles.networkBanner} ${
        statusType === 'offline' ? styles.offline : styles.online
      } ${showNotification ? styles.show : ''}`}
    >
      <div className={styles.networkContent}>
        {statusType === 'offline' ? (
          <>
            <span className={styles.networkIcon} style={{ display: 'flex', alignItems: 'center' }}>
              <WifiOff size={18} />
            </span>
            <span>You are currently offline. Working with cached content.</span>
          </>
        ) : (
          <>
            <span className={styles.networkIcon} style={{ display: 'flex', alignItems: 'center' }}>
              <CheckCircle size={18} />
            </span>
            <span>Connection restored! Syncing live feeds...</span>
          </>
        )}
      </div>
    </div>
  );
}

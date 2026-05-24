import React from 'react';
import styles from '../styles/components.module.css';

// Generate deterministic background gradient based on username
function getAvatarGradient(username = '') {
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  const colors = [
    'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
    'linear-gradient(135deg, #4E65FF 0%, #92EFFD 100%)',
    'linear-gradient(135deg, #7F00FF 0%, #E100FF 100%)',
    'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    'linear-gradient(135deg, #F3904F 0%, #3B4371 100%)',
    'linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)',
    'linear-gradient(135deg, #fc00ff 0%, #00dbde 100%)',
    'linear-gradient(135deg, #f857a6 0%, #ff5858 100%)',
  ];
  
  const index = Math.abs(hash) % colors.length;
  return colors[index];
}

export function UserAvatar({ name = 'User', username = 'user', size = 40 }) {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  const gradient = getAvatarGradient(username);

  return (
    <div
      className={styles.avatar}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: gradient,
        fontSize: `${size * 0.4}px`,
      }}
      title={`${name} (@${username})`}
    >
      {initials}
    </div>
  );
}

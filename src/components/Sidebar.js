'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, User, Feather, Orbit } from 'lucide-react';
import { UserAvatar } from './UserAvatar';
import styles from '../styles/components.module.css';

export function Sidebar({ onDraftClick }) {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Home', path: '/', icon: <Home size={22} /> },
    { name: 'Explore', path: '/explore', icon: <Compass size={22} /> },
    { name: 'Profile', path: '/users/1', icon: <User size={22} /> }, // Mock current user Leanne Graham
  ];

  return (
    <div className={styles.sidebarWrapper}>
      {/* Platform Logo */}
      <Link href="/" className={styles.logo}>
        <span className={styles.logoIcon} style={{ display: 'flex', alignItems: 'center' }}>
          <Orbit size={28} />
        </span>
        <span className={styles.logoText}>Gravity</span>
      </Link>

      {/* Navigation Menu */}
      <nav className={styles.navMenu}>
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.name}
              href={item.path}
              className={`${styles.navItem} ${isActive ? styles.activeNavItem : ''}`}
            >
              <span className={styles.navIcon} style={{ display: 'flex', alignItems: 'center' }}>
                {item.icon}
              </span>
              <span className={styles.navText}>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Post Action Button */}
      {onDraftClick && (
        <button className={styles.postButton} onClick={onDraftClick} suppressHydrationWarning>
          <span className={styles.postButtonIcon} style={{ display: 'flex', alignItems: 'center' }}>
            <Feather size={20} />
          </span>
          <span className={styles.postButtonText}>Draft Post</span>
        </button>
      )}

      {/* Current Mock User Profile Card at Bottom */}
      <div className={styles.currentUserCard}>
        <UserAvatar name="Leanne Graham" username="Bret" size={38} />
        <div className={styles.currentUserInfo}>
          <span className={styles.currentUserName}>Leanne Graham</span>
          <span className={styles.currentUserUsername}>@Bret</span>
        </div>
      </div>
    </div>
  );
}

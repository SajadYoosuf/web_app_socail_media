import { useState, useEffect, useCallback } from 'react';
import { userService } from '../services/userService';
import { postService } from '../services/postService';

export function useUserProfile(userId) {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUserProfile = useCallback(async () => {
    if (!userId) return;

    setLoading(true);
    setError(null);
    try {
      const [fetchedUser, fetchedPosts] = await Promise.all([
        userService.getUserById(userId),
        postService.getPostsByUserId(userId),
      ]);

      setUser(fetchedUser);
      setPosts(fetchedPosts);
    } catch (err) {
      setError(err.message || 'Failed to load user profile.');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchUserProfile();
  }, [fetchUserProfile]);

  return {
    user,
    posts,
    loading,
    error,
    refresh: fetchUserProfile,
  };
}

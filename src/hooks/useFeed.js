import { useState, useEffect, useCallback } from 'react';
import { postService } from '../services/postService';
import { userService } from '../services/userService';

// Global cache/state for locally created posts so they persist across page transitions
let localPosts = [];

export function useFeed() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchFeedData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Run user and post fetching in parallel
      const [fetchedPosts, fetchedUsers] = await Promise.all([
        postService.getPosts(),
        userService.getUsers(),
      ]);

      // Convert users array to a dictionary lookup by ID for fast association
      const usersMap = {};
      fetchedUsers.forEach(user => {
        usersMap[user.id] = user;
      });
      
      setUsers(usersMap);

      // Merge API posts with any local drafts
      const mergedPosts = [...localPosts, ...fetchedPosts];
      setPosts(mergedPosts);
    } catch (err) {
      setError(err.message || 'Failed to fetch feed data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeedData();
  }, [fetchFeedData]);

  /**
   * Adds a new post locally to the top of the feed.
   */
  const addPost = useCallback((title, body) => {
    // Junior developer placeholder current user: Leanne Graham (userId: 1)
    const newPost = {
      userId: 1,
      id: Date.now(), // Generate unique temp ID
      title,
      body,
      isLocal: true, // Marker for styling/identification
    };

    localPosts = [newPost, ...localPosts];
    setPosts(prev => [newPost, ...prev]);
  }, []);

  // Filter posts based on search query
  const filteredPosts = posts.filter(post => {
    const user = users[post.userId] || { name: 'You', username: 'you' };
    const query = searchQuery.toLowerCase();
    
    return (
      post.title.toLowerCase().includes(query) ||
      post.body.toLowerCase().includes(query) ||
      user.name.toLowerCase().includes(query) ||
      user.username.toLowerCase().includes(query)
    );
  });

  return {
    posts: filteredPosts,
    users,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    refresh: fetchFeedData,
    addPost,
  };
}

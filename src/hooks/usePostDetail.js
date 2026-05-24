import { useState, useEffect, useCallback } from 'react';
import { postService } from '../services/postService';
import { userService } from '../services/userService';
import { commentService } from '../services/commentService';

export function usePostDetail(postId) {
  const [post, setPost] = useState(null);
  const [author, setAuthor] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPostDetail = useCallback(async () => {
    if (!postId) return;
    
    setLoading(true);
    setError(null);
    try {
      // 1. Fetch post detail
      const fetchedPost = await postService.getPostById(postId);
      setPost(fetchedPost);

      // 2. Fetch author and comments in parallel
      const [fetchedAuthor, fetchedComments] = await Promise.all([
        userService.getUserById(fetchedPost.userId),
        commentService.getCommentsByPostId(postId),
      ]);

      setAuthor(fetchedAuthor);
      setComments(fetchedComments);
    } catch (err) {
      setError(err.message || 'Failed to load post details.');
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    fetchPostDetail();
  }, [fetchPostDetail]);

  /**
   * Adds a comment locally to the comments list.
   */
  const addComment = useCallback((name, email, body) => {
    const newComment = {
      postId: Number(postId),
      id: Date.now(),
      name,
      email,
      body,
      isLocal: true,
    };
    setComments(prev => [newComment, ...prev]);
  }, [postId]);

  return {
    post,
    author,
    comments,
    loading,
    error,
    refresh: fetchPostDetail,
    addComment,
  };
}

import { request } from './api';

export const commentService = {
  /**
   * Fetches comments for a specific post
   */
  async getCommentsByPostId(postId) {
    return request(`/posts/${postId}/comments`);
  }
};

import { request } from './api';

export const postService = {
  /**
   * Fetches all posts
   */
  async getPosts() {
    return request('/posts');
  },

  /**
   * Fetches a single post by ID
   */
  async getPostById(postId) {
    return request(`/posts/${postId}`);
  },

  /**
   * Fetches posts created by a specific user
   */
  async getPostsByUserId(userId) {
    return request(`/posts?userId=${userId}`);
  }
};

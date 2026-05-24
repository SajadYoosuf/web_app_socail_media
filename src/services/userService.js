import { request } from './api';

export const userService = {
  /**
   * Fetches all users from JSONPlaceholder
   */
  async getUsers() {
    return request('/users');
  },

  /**
   * Fetches a single user by ID
   */
  async getUserById(userId) {
    return request(`/users/${userId}`);
  }
};

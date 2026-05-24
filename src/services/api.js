const BASE_URL = 'https://jsonplaceholder.typicode.com';
const TIMEOUT_MS = 10000;

export class AppError extends Error {
  constructor(message, status) {
    super(message);
    this.name = this.constructor.name;
    this.status = status;
  }
}

export class NetworkError extends AppError {
  constructor(message = 'No Internet Connection. Please check your network.') {
    super(message, 0);
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Requested resource not found.') {
    super(message, 404);
  }
}

export class ServerError extends AppError {
  constructor(message = 'Internal server error occurred.') {
    super(message, 500);
  }
}

export async function request(endpoint, options = {}) {
  // Check if browser environment is offline
  if (typeof window !== 'undefined' && !window.navigator.onLine) {
    throw new NetworkError();
  }

  const url = `${BASE_URL}${endpoint}`;
  
  // Setup timeout
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

  const fetchOptions = {
    ...options,
    signal: controller.signal,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, fetchOptions);
    clearTimeout(timeoutId);

    if (!response.ok) {
      if (response.status === 404) {
        throw new NotFoundError();
      } else if (response.status >= 500) {
        throw new ServerError();
      } else {
        throw new AppError(`HTTP Error: ${response.statusText}`, response.status);
      }
    }

    return await response.json();
  } catch (error) {
    clearTimeout(timeoutId);

    if (error instanceof AppError) {
      throw error;
    }

    if (error.name === 'AbortError') {
      throw new AppError('Request timed out. Please try again.', 408);
    }

    // Default network or network socket exception
    throw new NetworkError();
  }
}

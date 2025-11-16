// API configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || '';

// Helper function to build API URLs
export const getApiUrl = (path: string): string => {
  // In development, use relative paths (proxy handles it)
  // In production, use the full API URL
  if (import.meta.env.DEV) {
    return path;
  }
  return `${API_BASE_URL}${path}`;
};

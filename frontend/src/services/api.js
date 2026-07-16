import axios from 'axios';

// The api client is pointing to the backend URL.
// When running locally in dev, Vite proxies /api to http://localhost:5000,
// but for production deployment (e.g. Vercel), we can read the API URL from environment variables.
const baseURL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL,
  timeout: 30000, // Strict 30 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Sends request to generate a recipe from a list of ingredients.
 * Supporting AbortController via signal parameter to prevent race conditions.
 * 
 * @param {string} ingredients - comma or newline separated ingredients.
 * @param {AbortSignal} signal - AbortController signal.
 * @returns {Promise} - Axios response promise.
 */
export const generateRecipeAPI = (ingredients, signal) => {
  return api.post('/recipe', { ingredients }, { signal });
};

export default api;

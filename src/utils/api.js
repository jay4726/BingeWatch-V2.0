import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://server-production-f59c.up.railway.app/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Add token to all requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle responses and errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('authToken');
      localStorage.removeItem('name');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (email, password) => apiClient.post('/login', { email, password }),
  signup: (userData) => apiClient.post('/signup', userData),
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('name');
  },
};

export const movieAPI = {
  getMovies: () => apiClient.get('/movies'),
  getMovieDetails: (id) => apiClient.get(`/movies/${id}`),
  getTrailers: () => apiClient.get('/trailers'),
};

export const subscriptionAPI = {
  getPlans: () => apiClient.get('/subscriptions'),
  createPayment: (planId) => apiClient.post('/payments', { planId }),
};

export default apiClient;

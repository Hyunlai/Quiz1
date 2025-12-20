import axios from 'axios';

/**
 * API Service for Mr. Mango Backend
 * 
 * This file handles all communication with the Django backend API.
 */

const API_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

const apiService = {
  getAllProducts: async () => {
    try {
      const response = await apiClient.get('/products/');
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  getProductDetail: async (productId) => {
    try {
      const response = await apiClient.get(`/products/${productId}/`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching product ${productId}:`, error);
      throw error;
    }
  },

  getApiRoutes: async () => {
    try {
      const response = await apiClient.get('/');
      return response.data;
    } catch (error) {
      console.error('Error fetching API routes:', error);
      throw error;
    }
  },

  submitRating: async (ratingData) => {
    try {
      const response = await apiClient.post('/ratings/submit/', ratingData);
      return response.data;
    } catch (error) {
      console.error('Error submitting rating:', error);
      throw error;
    }
  },

  getProductRatings: async (productId) => {
    try {
      const response = await apiClient.get(`/products/${productId}/ratings/`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching ratings for product ${productId}:`, error);
      throw error;
    }
  },

  createProduct: async (productData) => {
    try {
      const response = await apiClient.post('/products/create/', productData);
      return response.data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  },

  // Delete a product (admin only)
  deleteProduct: async (productId, adminKey) => {
    try {
      const response = await apiClient.delete(`/products/${productId}/delete/`, {
        params: { admin_key: adminKey }
      });
      return response.data;
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  }
};

export default apiService;

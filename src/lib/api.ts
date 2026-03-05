import axios, { AxiosError } from 'axios';
import { ApiResponse, RegisterRequest, LoginResponse, LoginRequest, User, UpdateProfileRequest, ChangePasswordRequest, ProductSearchParams, PaginatedResult, ProductListItem, Product, Category, Brand } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://localhost:7001/api/v1';

// Create axios instance
export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  // Important: Allow HTTPS with self-signed certificate in development
  httpsAgent: process.env.NODE_ENV === 'development' ? {
    rejectUnauthorized: false
  } : undefined
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiResponse<any>>) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ============================================
// API Functions
// ============================================

// Auth endpoints
export const authApi = {
  register: async (data: RegisterRequest) => {
    const response = await api.post<ApiResponse<LoginResponse>>('/auth/register', data);
    return response.data;
  },

  login: async (data: LoginRequest) => {
    const response = await api.post<ApiResponse<LoginResponse>>('/auth/login', data);
    return response.data;
  },

  verifyEmail: async (token: string) => {
    const response = await api.post<ApiResponse<string>>('/auth/verify-email', { token });
    return response.data;
  },

  forgotPassword: async (email: string) => {
    const response = await api.post<ApiResponse<string>>('/auth/forgot-password', { email });
    return response.data;
  },

  resetPassword: async (token: string, newPassword: string) => {
    const response = await api.post<ApiResponse<string>>('/auth/reset-password', {
      token,
      newPassword,
    });
    return response.data;
  },

  resendVerification: async (email: string) => {
    const response = await api.post<ApiResponse<string>>('/auth/resend-verification', { email });
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get<ApiResponse<User>>('/auth/profile');
    return response.data;
  },

  updateProfile: async (data: UpdateProfileRequest) => {
    const response = await api.put<ApiResponse<User>>('/auth/profile', data);
    return response.data;
  },

  changePassword: async (data: ChangePasswordRequest) => {
    const response = await api.post<ApiResponse<string>>('/auth/change-password', data);
    return response.data;
  },

  logout: async () => {
    const response = await api.post<ApiResponse<string>>('/auth/logout');
    return response.data;
  },
};
// Product endpoints
export const productApi = {
  searchProducts: async (params: ProductSearchParams) => {
    const queryParams = new URLSearchParams();
    
    if (params.searchTerm) queryParams.append('searchTerm', params.searchTerm);
    if (params.categoryId) queryParams.append('categoryId', params.categoryId.toString());
    if (params.brandId) queryParams.append('brandId', params.brandId.toString());
    if (params.minPrice) queryParams.append('minPrice', params.minPrice.toString());
    if (params.maxPrice) queryParams.append('maxPrice', params.maxPrice.toString());
    if (params.inStock !== undefined) queryParams.append('inStock', params.inStock.toString());
    if (params.isFeatured !== undefined) queryParams.append('isFeatured', params.isFeatured.toString());
    if (params.sortBy) queryParams.append('sortBy', params.sortBy);
    if (params.page) queryParams.append('page', params.page.toString());
    if (params.pageSize) queryParams.append('pageSize', params.pageSize.toString());

    const response = await api.get<ApiResponse<PaginatedResult<ProductListItem>>>(
      `/products/search?${queryParams.toString()}`
    );
    return response.data;
  },

  getProductById: async (id: number) => {
    const response = await api.get<ApiResponse<Product>>(`/products/${id}`);
    return response.data;
  },

  getProductBySlug: async (slug: string) => {
    const response = await api.get<ApiResponse<Product>>(`/products/slug/${slug}`);
    return response.data;
  },

  getAllCategories: async () => {
    const response = await api.get<ApiResponse<Category[]>>('/products/categories');
    return response.data;
  },

  getAllBrands: async () => {
    const response = await api.get<ApiResponse<Brand[]>>('/products/brands');
    return response.data;
  },

  getFeaturedProducts: async (count: number = 8) => {
    const response = await api.get<ApiResponse<ProductListItem[]>>(
      `/products/featured?count=${count}`
    );
    return response.data;
  },

  getRelatedProducts: async (productId: number, count: number = 6) => {
    const response = await api.get<ApiResponse<ProductListItem[]>>(
      `/products/${productId}/related?count=${count}`
    );
    return response.data;
  },
};



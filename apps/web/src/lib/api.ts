import axios, { type AxiosError, type AxiosInstance } from 'axios';
import type { ApiResponse, AuthResponse, AuthTokens } from '@freezia/shared';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

class ApiClient {
  private client: AxiosInstance;
  private refreshPromise: Promise<AuthTokens> | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
      withCredentials: true,
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor
    this.client.interceptors.request.use(
      config => {
        const accessToken = this.getAccessToken();
        if (accessToken) {
          config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
      },
      error => Promise.reject(error)
    );

    // Response interceptor
    this.client.interceptors.response.use(
      response => response,
      async (error: AxiosError<ApiResponse>) => {
        const originalRequest = error.config;

        // If 401 and not a refresh request, try to refresh token
        if (
          error.response?.status === 401 &&
          originalRequest &&
          !originalRequest.url?.includes('/auth/refresh')
        ) {
          try {
            const tokens = await this.refreshToken();
            this.setTokens(tokens);
            originalRequest.headers.Authorization = `Bearer ${tokens.accessToken}`;
            return this.client(originalRequest);
          } catch (refreshError) {
            this.clearTokens();
            window.location.href = '/auth/login';
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  private async refreshToken(): Promise<AuthTokens> {
    // Prevent multiple refresh requests
    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token');
    }

    this.refreshPromise = this.client
      .post<ApiResponse<AuthTokens>>('/auth/refresh', { refreshToken })
      .then(response => {
        if (!response.data.data) {
          throw new Error('Failed to refresh token');
        }
        return response.data.data;
      })
      .finally(() => {
        this.refreshPromise = null;
      });

    return this.refreshPromise;
  }

  private getAccessToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('accessToken');
  }

  private getRefreshToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('refreshToken');
  }

  setTokens(tokens: AuthTokens) {
    if (typeof window === 'undefined') return;
    localStorage.setItem('accessToken', tokens.accessToken);
    localStorage.setItem('refreshToken', tokens.refreshToken);
  }

  clearTokens() {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }

  // Auth methods
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.client.post<ApiResponse<AuthResponse>>('/auth/login', {
      email,
      password,
    });
    if (!response.data.data) {
      throw new Error('Login failed');
    }
    this.setTokens(response.data.data.tokens);
    return response.data.data;
  }

  async register(data: {
    email: string;
    password: string;
    name: string;
    role: string;
  }): Promise<AuthResponse> {
    const response = await this.client.post<ApiResponse<AuthResponse>>('/auth/register', data);
    if (!response.data.data) {
      throw new Error('Registration failed');
    }
    return response.data.data;
  }

  async logout(): Promise<void> {
    await this.client.post('/auth/logout');
    this.clearTokens();
  }

  async getMe() {
    const response = await this.client.get<ApiResponse<AuthResponse['user']>>('/auth/me');
    return response.data.data;
  }

  // Generic request methods
  async get<T>(url: string, params?: Record<string, unknown>): Promise<T> {
    const response = await this.client.get<ApiResponse<T>>(url, { params });
    if (!response.data.data) {
      throw new Error('Request failed');
    }
    return response.data.data;
  }

  // Get with pagination meta
  async getWithMeta<T>(url: string, params?: Record<string, unknown>): Promise<{ data: T; meta: { total: number; page: number; limit: number; totalPages: number; hasNext: boolean; hasPrev: boolean } }> {
    const response = await this.client.get<ApiResponse<T> & { meta: { total: number; page: number; limit: number; totalPages: number; hasNext: boolean; hasPrev: boolean } }>(url, { params });
    if (!response.data.data) {
      throw new Error('Request failed');
    }
    return { data: response.data.data, meta: response.data.meta };
  }

  async post<T>(url: string, data?: unknown): Promise<T> {
    const response = await this.client.post<ApiResponse<T>>(url, data);
    if (!response.data.data) {
      throw new Error('Request failed');
    }
    return response.data.data;
  }

  async put<T>(url: string, data?: unknown): Promise<T> {
    const response = await this.client.put<ApiResponse<T>>(url, data);
    if (!response.data.data) {
      throw new Error('Request failed');
    }
    return response.data.data;
  }

  async patch<T>(url: string, data?: unknown): Promise<T> {
    const response = await this.client.patch<ApiResponse<T>>(url, data);
    if (!response.data.data) {
      throw new Error('Request failed');
    }
    return response.data.data;
  }

  async delete<T>(url: string): Promise<T> {
    const response = await this.client.delete<ApiResponse<T>>(url);
    if (!response.data.data) {
      throw new Error('Request failed');
    }
    return response.data.data;
  }
}

export const api = new ApiClient();

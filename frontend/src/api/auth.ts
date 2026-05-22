import axios from 'axios';
import type { User, AuthResponse, ValidationResponse } from '../types/index';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1';

const api = axios.create({ baseURL: BASE_URL });

export const register = (name: string, lastname: string, email: string, password: string): Promise<User> =>
  api.post('/auth/register', { name, lastname, email, password }).then(r => r.data);

export const login = (email: string, password: string): Promise<AuthResponse> =>
  api.post('/auth/login', { email, password }).then(r => r.data);

export const getCurrentUser = (token: string): Promise<User> =>
  api.get('/auth/me', { headers: { Authorization: `Bearer ${token}` } }).then(r => r.data);

export const validateToken = (token: string): Promise<ValidationResponse> =>
  api.post('/auth/validate', {}, { headers: { Authorization: `Bearer ${token}` } }).then(r => r.data);

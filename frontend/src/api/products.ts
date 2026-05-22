import axios from 'axios';
import type { Product, ProductRequest, Page } from '../types';

const BASE_URL = (import.meta.env.VITE_API_URL as string) || '/api/v1';

const api = axios.create({ baseURL: BASE_URL });

export const getRandomProducts = (): Promise<Product[]> =>
  api.get<Product[]>('/products/random').then(r => r.data);

export const getAllProducts = (page = 0, size = 10): Promise<Page<Product>> =>
  api.get<Page<Product>>(`/products?page=${page}&size=${size}`).then(r => r.data);

export const getProductById = (id: number): Promise<Product> =>
  api.get<Product>(`/products/${id}`).then(r => r.data);

export const createProduct = (dto: ProductRequest): Promise<Product> =>
  api.post<Product>('/products', dto).then(r => r.data);

export const deleteProduct = (id: number): Promise<void> =>
  api.delete(`/products/${id}`).then(() => undefined);

export interface Product {
  id: number;
  name: string;
  description: string;
  country: string;
  altitudeM: number;
  difficulty: 'Facil' | 'Moderado' | 'Dificil' | 'Experto';
  price: number;
  primaryImageUrl: string | null;
  imageUrls: string[];
}

export interface ProductRequest {
  name: string;
  description: string;
  country: string;
  altitudeM: number;
  difficulty: 'Facil' | 'Moderado' | 'Dificil' | 'Experto';
  price: number;
  imageUrls: string[];
}

export interface Page<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  number: number;
}

export interface User {
  id: number;
  name: string;
  lastname: string;
  email: string;
  role: 'USER' | 'ADMIN';
  createdAt: number;
}

export interface AuthResponse {
  token: string;
}

export interface ValidationResponse {
  valid: boolean;
}

import { useState, useEffect, useCallback } from 'react';
import { getRandomProducts, getAllProducts } from '../api/products';
import type { Product, Page } from '../types';

export function useRandomProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getRandomProducts()
      .then(setProducts)
      .catch(() => setError('Error al cargar los productos'))
      .finally(() => setLoading(false));
  }, []);

  return { products, loading, error };
}

export function usePaginatedProducts(page: number, size = 10) {
  const [data, setData] = useState<Page<Product> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    getAllProducts(page, size)
      .then(setData)
      .catch(() => setError('Error al cargar los productos'))
      .finally(() => setLoading(false));
  }, [page, size]);

  useEffect(() => { load(); }, [load]);

  return { data, loading, error, reload: load };
}

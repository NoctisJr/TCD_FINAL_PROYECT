import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../api/products';
import { ImageGallery } from '../components/product/ImageGallery';
import type { Product } from '../types';
import styles from './ProductDetailPage.module.css';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getProductById(Number(id))
      .then(setProduct)
      .catch(() => navigate('/'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <div className={styles.state}>Cargando...</div>;
  if (!product) return null;

  return (
    <main className={styles.main}>
      <div className={styles.detailHeader}>
        <h1 className={styles.title}>{product.name}</h1>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>← Volver</button>
      </div>
      <div className={styles.content}>
        <ImageGallery images={product.imageUrls} name={product.name} />
        <div className={styles.info}>
          <div className={styles.meta}>
            <span className={styles.badge}>📍 {product.country}</span>
            <span className={styles.badge}>⛰️ {product.altitudeM.toLocaleString()} m</span>
            <span className={styles.badge}>🎯 {product.difficulty}</span>
            <span className={`${styles.badge} ${styles.price}`}>USD {Number(product.price).toFixed(2)}</span>
          </div>
          <p className={styles.description}>{product.description}</p>
          <button className={styles.reserveBtn}>Reservar ahora</button>
        </div>
      </div>
    </main>
  );
}

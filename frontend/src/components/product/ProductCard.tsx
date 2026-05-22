import { useNavigate } from 'react-router-dom';
import type { Product } from '../../types';
import styles from './ProductCard.module.css';

const DIFFICULTY_COLOR: Record<string, string> = {
  Facil: '#4A7A3A',
  Moderado: '#E8A050',
  Dificil: '#C94A1A',
  Experto: '#1A0A00',
};

interface Props {
  product: Product;
}

export function ProductCard({ product }: Props) {
  const navigate = useNavigate();

  return (
    <article className={styles.card} onClick={() => navigate(`/producto/${product.id}`)}>
      <div className={styles.imageWrapper}>
        <img
          src={product.primaryImageUrl ?? 'https://picsum.photos/seed/volcano/400/300'}
          alt={product.name}
          className={styles.image}
          loading="lazy"
        />
        <span
          className={styles.difficulty}
          style={{ backgroundColor: DIFFICULTY_COLOR[product.difficulty] }}
        >
          {product.difficulty}
        </span>
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.country}>📍 {product.country} · {product.altitudeM.toLocaleString()} m</p>
        <p className={styles.price}>desde <strong>USD {Number(product.price).toFixed(2)}</strong></p>
      </div>
    </article>
  );
}

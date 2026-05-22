import { useState } from 'react';
import styles from './ImageGallery.module.css';

interface Props {
  images: string[];
  name: string;
}

export function ImageGallery({ images, name }: Props) {
  const [showAll, setShowAll] = useState(false);
  const primary = images[0] ?? 'https://picsum.photos/seed/volcano/800/600';
  const secondary = images.slice(1, 5);

  return (
    <div className={styles.wrapper}>
      {showAll ? (
        <div className={styles.allImages}>
          <button className={styles.closeBtn} onClick={() => setShowAll(false)}>✕ Cerrar</button>
          <div className={styles.allGrid}>
            {images.map((url, i) => (
              <img key={i} src={url} alt={`${name} ${i + 1}`} className={styles.allImage} />
            ))}
          </div>
        </div>
      ) : (
        <div className={styles.gallery}>
          <div className={styles.primaryWrapper}>
            <img src={primary} alt={name} className={styles.primaryImage} />
          </div>
          <div className={styles.secondaryWrapper}>
            {secondary.map((url, i) => (
              <img key={i} src={url} alt={`${name} ${i + 2}`} className={styles.secondaryImage} />
            ))}
            <button className={styles.viewMore} onClick={() => setShowAll(true)}>
              Ver más
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

import styles from './Pagination.module.css';

interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: Props) {
  if (totalPages <= 1) return null;

  return (
    <div className={styles.pagination}>
      <button
        className={styles.btn}
        onClick={() => onPageChange(0)}
        disabled={currentPage === 0}
        title="Primera página"
      >|◀</button>
      <button
        className={styles.btn}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 0}
        title="Anterior"
      >◀</button>
      <span className={styles.info}>Página {currentPage + 1} de {totalPages}</span>
      <button
        className={styles.btn}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages - 1}
        title="Siguiente"
      >▶</button>
    </div>
  );
}

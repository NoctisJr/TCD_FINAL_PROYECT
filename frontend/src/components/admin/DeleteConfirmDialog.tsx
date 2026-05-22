import styles from './DeleteConfirmDialog.module.css';

interface Props {
  productName: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteConfirmDialog({ productName, onConfirm, onCancel }: Props) {
  return (
    <div className={styles.overlay}>
      <div className={styles.dialog}>
        <h3 className={styles.title}>Eliminar producto</h3>
        <p className={styles.message}>
          ¿Estás seguro que deseas eliminar <strong>{productName}</strong>?
          Esta acción no se puede deshacer.
        </p>
        <div className={styles.actions}>
          <button className={styles.cancelBtn} onClick={onCancel}>Cancelar</button>
          <button className={styles.confirmBtn} onClick={onConfirm}>Eliminar</button>
        </div>
      </div>
    </div>
  );
}

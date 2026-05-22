import { useState } from 'react';
import { usePaginatedProducts } from '../../hooks/useProducts';
import { deleteProduct } from '../../api/products';
import { Pagination } from '../product/Pagination';
import { DeleteConfirmDialog } from './DeleteConfirmDialog';
import styles from './ProductList.module.css';

export function ProductList() {
  const [page, setPage] = useState(0);
  const { data, loading, error, reload } = usePaginatedProducts(page, 10);
  const [toDelete, setToDelete] = useState<{ id: number; name: string } | null>(null);

  const handleDelete = async () => {
    if (!toDelete) return;
    await deleteProduct(toDelete.id);
    setToDelete(null);
    reload();
  };

  if (loading) return <div className={styles.state}>Cargando...</div>;
  if (error) return <div className={styles.state}>{error}</div>;

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Lista de productos</h1>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Nombre</th>
            <th>País</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {data?.content.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.country}</td>
              <td>USD {Number(p.price).toFixed(2)}</td>
              <td>
                <button
                  className={styles.deleteBtn}
                  onClick={() => setToDelete({ id: p.id, name: p.name })}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {data && (
        <Pagination
          currentPage={data.number}
          totalPages={data.totalPages}
          onPageChange={setPage}
        />
      )}
      {toDelete && (
        <DeleteConfirmDialog
          productName={toDelete.name}
          onConfirm={handleDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}

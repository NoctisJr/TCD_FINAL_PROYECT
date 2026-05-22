import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createProduct } from '../../api/products';
import type { ProductRequest } from '../../types';
import styles from './ProductForm.module.css';

const DIFFICULTIES = ['Facil', 'Moderado', 'Dificil', 'Experto'] as const;

export function ProductForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState<ProductRequest>({
    name: '',
    description: '',
    country: '',
    altitudeM: 0,
    difficulty: 'Moderado',
    price: 0,
    imageUrls: [''],
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === 'altitudeM' || name === 'price' ? Number(value) : value }));
  };

  const handleImageChange = (index: number, value: string) => {
    setForm(prev => {
      const urls = [...prev.imageUrls];
      urls[index] = value;
      return { ...prev, imageUrls: urls };
    });
  };

  const addImageField = () => setForm(prev => ({ ...prev, imageUrls: [...prev.imageUrls, ''] }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await createProduct({ ...form, imageUrls: form.imageUrls.filter(u => u.trim() !== '') });
      navigate('/administracion/productos');
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'response' in err) {
        const axiosErr = err as { response?: { status?: number; data?: { error?: string } } };
        if (axiosErr.response?.status === 409) {
          setError(axiosErr.response.data?.error ?? 'Ya existe un producto con ese nombre.');
        } else {
          setError('Error al guardar el producto.');
        }
      } else {
        setError('Error al guardar el producto.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Agregar producto</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        {error && <div className={styles.errorMsg}>{error}</div>}
        <div className={styles.field}>
          <label>Nombre *</label>
          <input name="name" value={form.name} onChange={handleChange} required />
        </div>
        <div className={styles.field}>
          <label>Descripción *</label>
          <textarea name="description" value={form.description} onChange={handleChange} rows={4} required />
        </div>
        <div className={styles.row}>
          <div className={styles.field}>
            <label>País *</label>
            <input name="country" value={form.country} onChange={handleChange} required />
          </div>
          <div className={styles.field}>
            <label>Altitud (m) *</label>
            <input name="altitudeM" type="number" value={form.altitudeM} onChange={handleChange} min={0} required />
          </div>
        </div>
        <div className={styles.row}>
          <div className={styles.field}>
            <label>Dificultad *</label>
            <select name="difficulty" value={form.difficulty} onChange={handleChange}>
              {DIFFICULTIES.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div className={styles.field}>
            <label>Precio (USD) *</label>
            <input name="price" type="number" value={form.price} onChange={handleChange} min={0} step="0.01" required />
          </div>
        </div>
        <div className={styles.field}>
          <label>Imágenes (URLs)</label>
          {form.imageUrls.map((url, i) => (
            <input
              key={i}
              value={url}
              onChange={e => handleImageChange(i, e.target.value)}
              placeholder={`URL imagen ${i + 1}`}
              className={styles.imageInput}
            />
          ))}
          <button type="button" className={styles.addBtn} onClick={addImageField}>+ Agregar imagen</button>
        </div>
        <div className={styles.actions}>
          <button type="button" className={styles.cancelBtn} onClick={() => navigate('/administracion/productos')}>
            Cancelar
          </button>
          <button type="submit" className={styles.submitBtn} disabled={submitting}>
            {submitting ? 'Guardando...' : 'Guardar producto'}
          </button>
        </div>
      </form>
    </div>
  );
}

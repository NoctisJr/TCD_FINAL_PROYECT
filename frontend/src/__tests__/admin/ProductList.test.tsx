import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ProductList } from '../../components/admin/ProductList';
import * as api from '../../api/products';

vi.mock('../../api/products');

const mockPage = {
  content: [
    { id: 1, name: 'Cotopaxi', country: 'Ecuador', altitudeM: 5897, difficulty: 'Experto' as const, price: 285, description: '', primaryImageUrl: null, imageUrls: [] },
    { id: 2, name: 'Villarrica', country: 'Chile', altitudeM: 2847, difficulty: 'Moderado' as const, price: 180, description: '', primaryImageUrl: null, imageUrls: [] },
  ],
  totalPages: 1,
  totalElements: 2,
  number: 0,
};

describe('ProductList - US #10', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(api.getAllProducts).mockResolvedValue(mockPage);
  });

  const renderList = () =>
    render(<MemoryRouter><ProductList /></MemoryRouter>);

  it('renderiza la columna Id', async () => {
    renderList();
    await waitFor(() => expect(screen.getByText('Id')).toBeInTheDocument());
  });

  it('renderiza la columna Nombre', async () => {
    renderList();
    await waitFor(() => expect(screen.getByText('Nombre')).toBeInTheDocument());
  });

  it('renderiza la columna Acciones', async () => {
    renderList();
    await waitFor(() => expect(screen.getByText('Acciones')).toBeInTheDocument());
  });

  it('muestra los productos cargados', async () => {
    renderList();
    await waitFor(() => {
      expect(screen.getByText('Cotopaxi')).toBeInTheDocument();
      expect(screen.getByText('Villarrica')).toBeInTheDocument();
    });
  });

  it('muestra el botón Eliminar por cada producto', async () => {
    renderList();
    await waitFor(() => {
      const deleteButtons = screen.getAllByRole('button', { name: /eliminar/i });
      expect(deleteButtons.length).toBe(2);
    });
  });
});

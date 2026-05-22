import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ProductGrid } from '../../components/home/ProductGrid';
import * as api from '../../api/products';

vi.mock('../../api/products');

const mockProducts = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  name: `Volcán ${i + 1}`,
  country: 'Ecuador',
  altitudeM: 5000 + i * 100,
  difficulty: 'Moderado' as const,
  price: 200,
  description: 'desc',
  primaryImageUrl: null,
  imageUrls: [],
}));

describe('ProductGrid - US #2 y #4', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(api.getRandomProducts).mockResolvedValue(mockProducts);
  });

  const renderGrid = () =>
    render(<MemoryRouter><ProductGrid /></MemoryRouter>);

  it('muestra el título Tours Recomendados', async () => {
    renderGrid();
    await waitFor(() =>
      expect(screen.getByText(/tours recomendados/i)).toBeInTheDocument()
    );
  });

  it('renderiza hasta 10 productos', async () => {
    renderGrid();
    await waitFor(() => {
      const cards = screen.getAllByText(/Volcán \d+/);
      expect(cards.length).toBeLessThanOrEqual(10);
    });
  });

  it('muestra estado de carga inicialmente', () => {
    vi.mocked(api.getRandomProducts).mockImplementation(() => new Promise(() => {}));
    renderGrid();
    expect(screen.getByText(/cargando/i)).toBeInTheDocument();
  });
});

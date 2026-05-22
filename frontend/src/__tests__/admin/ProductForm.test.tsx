import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { ProductForm } from '../../components/admin/ProductForm';
import * as api from '../../api/products';

vi.mock('../../api/products');

describe('ProductForm - US #3', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderForm = () =>
    render(
      <MemoryRouter initialEntries={['/administracion/agregar']}>
        <Routes>
          <Route path="/administracion/agregar" element={<ProductForm />} />
          <Route path="/administracion/productos" element={<div>Lista</div>} />
        </Routes>
      </MemoryRouter>
    );

  it('renderiza el formulario con los campos requeridos', () => {
    renderForm();
    expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/descripción/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/país/i)).toBeInTheDocument();
  });

  it('muestra el botón Guardar producto', () => {
    renderForm();
    expect(screen.getByRole('button', { name: /guardar producto/i })).toBeInTheDocument();
  });

  it('muestra error cuando la API devuelve 409', async () => {
    const user = userEvent.setup();
    vi.mocked(api.createProduct).mockRejectedValueOnce({
      response: { status: 409, data: { error: 'Ya existe un producto con ese nombre.' } },
    });

    renderForm();

    await user.type(screen.getByLabelText(/nombre/i), 'Cotopaxi');
    await user.type(screen.getByLabelText(/descripción/i), 'Descripción del volcán');
    await user.type(screen.getByLabelText(/país/i), 'Ecuador');

    await user.click(screen.getByRole('button', { name: /guardar producto/i }));

    await waitFor(() => {
      expect(screen.getByText(/ya existe un producto con ese nombre/i)).toBeInTheDocument();
    });
  });

  it('navega a la lista tras guardar exitosamente', async () => {
    const user = userEvent.setup();
    vi.mocked(api.createProduct).mockResolvedValueOnce({
      id: 13,
      name: 'Nuevo Volcán',
      description: 'desc',
      country: 'Chile',
      altitudeM: 3000,
      difficulty: 'Moderado',
      price: 150,
      primaryImageUrl: null,
      imageUrls: [],
    });

    renderForm();

    await user.type(screen.getByLabelText(/nombre/i), 'Nuevo Volcán');
    await user.type(screen.getByLabelText(/descripción/i), 'desc');
    await user.type(screen.getByLabelText(/país/i), 'Chile');
    await user.click(screen.getByRole('button', { name: /guardar producto/i }));

    await waitFor(() => {
      expect(screen.getByText('Lista')).toBeInTheDocument();
    });
  });
});

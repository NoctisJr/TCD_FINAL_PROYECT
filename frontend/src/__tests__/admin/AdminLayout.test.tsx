import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AdminLayout } from '../../components/admin/AdminLayout';

describe('AdminLayout - US #9', () => {
  const originalInnerWidth = window.innerWidth;

  afterEach(() => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: originalInnerWidth,
    });
  });

  it('muestra mensaje de no disponible en mobile (< 768px)', () => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 375,
    });
    render(<MemoryRouter><AdminLayout /></MemoryRouter>);
    expect(
      screen.getByText(/no está disponible en dispositivos móviles/i)
    ).toBeInTheDocument();
  });

  it('renderiza el panel de administración en desktop (>= 768px)', () => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1280,
    });
    render(<MemoryRouter><AdminLayout /></MemoryRouter>);
    expect(screen.getByText('Administración')).toBeInTheDocument();
  });

  it('muestra el enlace Agregar producto en desktop', () => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1280,
    });
    render(<MemoryRouter><AdminLayout /></MemoryRouter>);
    expect(screen.getByText(/agregar producto/i)).toBeInTheDocument();
  });

  it('muestra el enlace Lista de productos en desktop', () => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1280,
    });
    render(<MemoryRouter><AdminLayout /></MemoryRouter>);
    expect(screen.getByText(/lista de productos/i)).toBeInTheDocument();
  });
});

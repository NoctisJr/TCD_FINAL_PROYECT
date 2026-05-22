import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Header } from '../../components/layout/Header';

describe('Header - US #1', () => {
  const renderHeader = () =>
    render(<MemoryRouter><Header /></MemoryRouter>);

  it('renderiza el nombre CumbreLatam', () => {
    renderHeader();
    expect(screen.getByText('CumbreLatam')).toBeInTheDocument();
  });

  it('renderiza el tagline de la empresa', () => {
    renderHeader();
    expect(screen.getByText('Tours a volcanes de Latinoamérica')).toBeInTheDocument();
  });

  it('renderiza el botón Crear cuenta', () => {
    renderHeader();
    expect(screen.getByRole('button', { name: /crear cuenta/i })).toBeInTheDocument();
  });

  it('renderiza el botón Iniciar sesión', () => {
    renderHeader();
    expect(screen.getByRole('button', { name: /iniciar sesión/i })).toBeInTheDocument();
  });

  it('el logo redirige a la página principal', () => {
    renderHeader();
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/');
  });
});

import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ProductCard } from '../../components/product/ProductCard';
import type { Product } from '../../types';

const mockProduct: Product = {
  id: 1,
  name: 'Cotopaxi',
  description: 'Volcán activo en Ecuador',
  country: 'Ecuador',
  altitudeM: 5897,
  difficulty: 'Experto',
  price: 285,
  primaryImageUrl: 'https://picsum.photos/seed/cotopaxi/400/300',
  imageUrls: ['https://picsum.photos/seed/cotopaxi/400/300'],
};

describe('ProductCard - US #4', () => {
  const renderCard = () =>
    render(<MemoryRouter><ProductCard product={mockProduct} /></MemoryRouter>);

  it('muestra el nombre del producto', () => {
    renderCard();
    expect(screen.getByText('Cotopaxi')).toBeInTheDocument();
  });

  it('muestra el país', () => {
    renderCard();
    expect(screen.getByText(/Ecuador/)).toBeInTheDocument();
  });

  it('muestra la altitud', () => {
    renderCard();
    expect(screen.getByText(/5[.,]897/)).toBeInTheDocument();
  });

  it('muestra la dificultad', () => {
    renderCard();
    expect(screen.getByText('Experto')).toBeInTheDocument();
  });

  it('muestra el precio', () => {
    renderCard();
    expect(screen.getByText(/285/)).toBeInTheDocument();
  });

  it('renderiza la imagen del producto', () => {
    renderCard();
    const img = screen.getByRole('img', { name: /cotopaxi/i });
    expect(img).toBeInTheDocument();
  });
});

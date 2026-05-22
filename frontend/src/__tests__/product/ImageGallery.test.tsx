import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ImageGallery } from '../../components/product/ImageGallery';

const images = [
  'https://picsum.photos/seed/v1/800/600',
  'https://picsum.photos/seed/v2/800/600',
  'https://picsum.photos/seed/v3/800/600',
  'https://picsum.photos/seed/v4/800/600',
  'https://picsum.photos/seed/v5/800/600',
];

describe('ImageGallery - US #6', () => {
  it('renderiza la imagen principal', () => {
    render(<ImageGallery images={images} name="Villarrica" />);
    const imgs = screen.getAllByRole('img');
    expect(imgs.length).toBeGreaterThanOrEqual(1);
  });

  it('muestra el botón Ver más', () => {
    render(<ImageGallery images={images} name="Villarrica" />);
    expect(screen.getByRole('button', { name: /ver más/i })).toBeInTheDocument();
  });

  it('Ver más muestra todas las imágenes', async () => {
    const user = userEvent.setup();
    render(<ImageGallery images={images} name="Villarrica" />);
    await user.click(screen.getByRole('button', { name: /ver más/i }));
    const imgs = screen.getAllByRole('img');
    expect(imgs.length).toBe(images.length);
  });

  it('botón Cerrar oculta la vista expandida', async () => {
    const user = userEvent.setup();
    render(<ImageGallery images={images} name="Villarrica" />);
    await user.click(screen.getByRole('button', { name: /ver más/i }));
    await user.click(screen.getByRole('button', { name: /cerrar/i }));
    expect(screen.getByRole('button', { name: /ver más/i })).toBeInTheDocument();
  });
});

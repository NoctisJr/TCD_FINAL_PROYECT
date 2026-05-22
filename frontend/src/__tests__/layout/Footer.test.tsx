import { render, screen } from '@testing-library/react';
import { Footer } from '../../components/layout/Footer';

describe('Footer - US #7', () => {
  it('renderiza el nombre CumbreLatam', () => {
    render(<Footer />);
    expect(screen.getByText('CumbreLatam')).toBeInTheDocument();
  });

  it('muestra el copyright con el año 2026', () => {
    render(<Footer />);
    expect(screen.getByText(/2026/)).toBeInTheDocument();
  });

  it('muestra el texto de derechos reservados', () => {
    render(<Footer />);
    expect(screen.getByText(/todos los derechos reservados/i)).toBeInTheDocument();
  });
});

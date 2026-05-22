import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Pagination } from '../../components/product/Pagination';

describe('Pagination - US #8', () => {
  it('no renderiza nada con 1 sola página', () => {
    const { container } = render(
      <Pagination currentPage={0} totalPages={1} onPageChange={() => {}} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('muestra el número de página actual', () => {
    render(<Pagination currentPage={0} totalPages={5} onPageChange={() => {}} />);
    expect(screen.getByText(/página 1 de 5/i)).toBeInTheDocument();
  });

  it('deshabilita el botón anterior en la primera página', () => {
    render(<Pagination currentPage={0} totalPages={5} onPageChange={() => {}} />);
    const prevBtn = screen.getByTitle(/anterior/i);
    expect(prevBtn).toBeDisabled();
  });

  it('deshabilita el botón siguiente en la última página', () => {
    render(<Pagination currentPage={4} totalPages={5} onPageChange={() => {}} />);
    const nextBtn = screen.getByTitle(/siguiente/i);
    expect(nextBtn).toBeDisabled();
  });

  it('llama onPageChange al hacer click en siguiente', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(<Pagination currentPage={0} totalPages={5} onPageChange={onPageChange} />);
    await user.click(screen.getByTitle(/siguiente/i));
    expect(onPageChange).toHaveBeenCalledWith(1);
  });

  it('llama onPageChange(0) al hacer click en primera página', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
    await user.click(screen.getByTitle(/primera página/i));
    expect(onPageChange).toHaveBeenCalledWith(0);
  });
});

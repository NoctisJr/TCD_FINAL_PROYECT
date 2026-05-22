import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DeleteConfirmDialog } from '../../components/admin/DeleteConfirmDialog';

describe('DeleteConfirmDialog - US #11', () => {
  it('muestra el nombre del producto a eliminar', () => {
    render(
      <DeleteConfirmDialog
        productName="Cotopaxi"
        onConfirm={() => {}}
        onCancel={() => {}}
      />
    );
    expect(screen.getByText(/Cotopaxi/)).toBeInTheDocument();
  });

  it('llama onConfirm al hacer click en Eliminar', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    render(
      <DeleteConfirmDialog
        productName="Cotopaxi"
        onConfirm={onConfirm}
        onCancel={() => {}}
      />
    );
    await user.click(screen.getByRole('button', { name: /eliminar/i }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('llama onCancel al hacer click en Cancelar', async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();
    render(
      <DeleteConfirmDialog
        productName="Cotopaxi"
        onConfirm={() => {}}
        onCancel={onCancel}
      />
    );
    await user.click(screen.getByRole('button', { name: /cancelar/i }));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('muestra mensaje de confirmación', () => {
    render(
      <DeleteConfirmDialog
        productName="Cotopaxi"
        onConfirm={() => {}}
        onCancel={() => {}}
      />
    );
    expect(screen.getByText(/estás seguro/i)).toBeInTheDocument();
  });
});

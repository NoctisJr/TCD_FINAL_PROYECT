import { createBrowserRouter, Navigate } from 'react-router-dom';
import { App } from './App';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { RegisterPage } from './pages/RegisterPage';
import { LoginPage } from './pages/LoginPage';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminPage } from './pages/admin/AdminPage';
import { AddProductPage } from './pages/admin/AddProductPage';
import { ListProductsPage } from './pages/admin/ListProductsPage';
import { useUser } from './context/UserContext';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useUser();

  if (loading) return <div>Cargando...</div>;
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
}

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { isAdmin, loading } = useUser();

  if (loading) return <div>Cargando...</div>;
  return isAdmin ? <>{children}</> : <Navigate to="/" />;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'producto/:id', element: <ProductDetailPage /> },
      { path: 'registro', element: <RegisterPage /> },
      { path: 'login', element: <LoginPage /> },
    ],
  },
  {
    path: '/administracion',
    element: (
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
    ),
    children: [
      { index: true, element: <AdminPage /> },
      { path: 'agregar', element: <AddProductPage /> },
      { path: 'productos', element: <ListProductsPage /> },
    ],
  },
]);

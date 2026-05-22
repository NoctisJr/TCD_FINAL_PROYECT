import { SearchBar } from '../components/home/SearchBar';
import { Categories } from '../components/home/Categories';
import { ProductGrid } from '../components/home/ProductGrid';

export function HomePage() {
  return (
    <main>
      <SearchBar />
      <Categories />
      <ProductGrid />
    </main>
  );
}

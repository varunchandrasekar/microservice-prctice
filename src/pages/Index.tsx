import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Product, FilterState } from '@/types';
import { api } from '@/services/api';
import ProductCard from '@/components/ProductCard';
import FilterSidebar from '@/components/FilterSidebar';
import { Button } from '@/components/ui/button';
import { SlidersHorizontal, Package } from 'lucide-react';
import { motion } from 'framer-motion';

const Index = () => {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<Partial<FilterState>>({});
  const [loading, setLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.getProducts(filters, search).then(p => {
      setProducts(p);
      setLoading(false);
    });
  }, [filters, search]);

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Hero */}
      {!search && Object.keys(filters).length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 rounded-xl bg-primary/5 p-8 text-center"
        >
          <h1 className="mb-2 font-display text-3xl font-bold md:text-4xl">Discover Amazing Deals</h1>
          <p className="text-muted-foreground">Shop the best products at unbeatable prices</p>
        </motion.div>
      )}

      {search && (
        <div className="mb-6">
          <h2 className="font-display text-2xl font-bold">
            Results for "{search}" <span className="text-muted-foreground">({products.length})</span>
          </h2>
        </div>
      )}

      <div className="flex gap-6">
        {/* Desktop Filters */}
        <FilterSidebar
          filters={filters}
          onChange={setFilters}
          className="hidden w-60 flex-shrink-0 lg:block"
        />

        {/* Mobile Filter Toggle */}
        <div className="w-full">
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <span className="text-sm text-muted-foreground">{products.length} products</span>
            <Button variant="outline" size="sm" onClick={() => setShowMobileFilters(!showMobileFilters)}>
              <SlidersHorizontal className="mr-2 h-4 w-4" /> Filters
            </Button>
          </div>

          {showMobileFilters && (
            <div className="mb-4 rounded-lg border border-border bg-card p-4 lg:hidden">
              <FilterSidebar filters={filters} onChange={setFilters} />
            </div>
          )}

          {/* Products Grid */}
          {loading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-[3/4] animate-pulse rounded-lg bg-muted" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
              <Package className="mb-4 h-16 w-16 opacity-30" />
              <p className="text-lg font-medium">No products found</p>
              <p className="text-sm">Try adjusting your filters or search terms</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;

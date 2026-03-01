import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Product } from '@/types';
import { api } from '@/services/api';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import ReviewSection from '@/components/ReviewSection';
import { Star, ShoppingCart, ArrowLeft, Check, Minus, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    if (!id) return;
    api.getProduct(id).then(p => {
      setProduct(p || null);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-xl bg-muted" />
          <div className="space-y-4">
            <div className="h-8 w-3/4 animate-pulse rounded bg-muted" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
            <div className="h-20 animate-pulse rounded bg-muted" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto flex min-h-[50vh] items-center justify-center px-4">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold">Product not found</h2>
          <Link to="/" className="mt-4 inline-block text-primary hover:underline">Back to shop</Link>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/" className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to products
      </Link>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="grid gap-8 md:grid-cols-2"
      >
        {/* Image */}
        <div className="overflow-hidden rounded-xl border border-border">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        </div>

        {/* Info */}
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-primary">{product.brand}</p>
          <h1 className="mb-3 font-display text-2xl font-bold md:text-3xl">{product.name}</h1>

          <div className="mb-4 flex items-center gap-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map(s => (
                <Star key={s} className={`h-4 w-4 ${s <= Math.round(product.rating) ? 'fill-star text-star' : 'text-muted'}`} />
              ))}
            </div>
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-muted-foreground">({product.reviewCount.toLocaleString()} reviews)</span>
          </div>

          <div className="mb-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
                <Badge variant="destructive">-{discount}%</Badge>
              </>
            )}
          </div>

          <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

          {/* Features */}
          <div className="mb-6">
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Features</h3>
            <ul className="space-y-1">
              {product.features.map(f => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-success" /> {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Add to cart */}
          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-lg border border-border">
              <Button variant="ghost" size="sm" className="h-10 w-10 p-0" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                <Minus className="h-4 w-4" />
              </Button>
              <span className="min-w-[40px] text-center font-medium">{quantity}</span>
              <Button variant="ghost" size="sm" className="h-10 w-10 p-0" onClick={() => setQuantity(quantity + 1)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Button
              size="lg"
              disabled={!product.inStock}
              onClick={() => addToCart(product, quantity)}
              className="flex-1 gap-2"
            >
              <ShoppingCart className="h-5 w-5" />
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </Button>
          </div>

          {product.inStock && (
            <p className="mt-2 flex items-center gap-1 text-xs text-success">
              <Check className="h-3 w-3" /> In Stock — Ready to ship
            </p>
          )}
        </div>
      </motion.div>

      {/* Reviews */}
      <div className="mt-12 border-t border-border pt-8">
        <ReviewSection productId={product.id} reviews={product.reviews} />
      </div>
    </div>
  );
};

export default ProductDetail;

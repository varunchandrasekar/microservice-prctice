import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { api } from '@/services/api';
import { useState } from 'react';

const CartDrawer = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);

  const handleCheckout = async () => {
    setProcessing(true);
    try {
      const result = await api.processPayment(totalPrice, {});
      if (result.success) {
        toast.success(`Order ${result.orderId} placed successfully!`);
        clearCart();
        onClose();
      }
    } catch {
      toast.error('Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md animate-slide-in-right flex-col border-l border-border bg-card shadow-dramatic">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold">
            <ShoppingBag className="h-5 w-5" /> Cart
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-muted-foreground">
            <ShoppingBag className="h-16 w-16 opacity-30" />
            <p className="text-sm">Your cart is empty</p>
            <Button variant="outline" size="sm" onClick={() => { onClose(); navigate('/'); }}>
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <div className="space-y-4">
                {items.map(item => (
                  <div key={item.product.id} className="flex gap-3 rounded-lg border border-border p-3">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-20 w-20 flex-shrink-0 rounded-md object-cover"
                    />
                    <div className="flex flex-1 flex-col">
                      <h4 className="text-sm font-medium leading-snug">{item.product.name}</h4>
                      <p className="text-sm font-bold text-primary">${item.product.price.toFixed(2)}</p>
                      <div className="mt-auto flex items-center gap-2">
                        <Button variant="outline" size="sm" className="h-7 w-7 p-0" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="min-w-[20px] text-center text-sm font-medium">{item.quantity}</span>
                        <Button variant="outline" size="sm" className="h-7 w-7 p-0" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>
                          <Plus className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="sm" className="ml-auto h-7 w-7 p-0 text-destructive" onClick={() => removeFromCart(item.product.id)}>
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-border px-6 py-4">
              <div className="mb-4 flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-bold text-foreground">${totalPrice.toFixed(2)}</span>
              </div>
              <Button className="w-full" size="lg" onClick={handleCheckout} disabled={processing}>
                {processing ? 'Processing...' : `Checkout — $${totalPrice.toFixed(2)}`}
              </Button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CartDrawer;

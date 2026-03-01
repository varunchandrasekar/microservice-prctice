import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '@/services/api';
import { Order } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Package, Clock, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const statusColor: Record<string, string> = {
  processing: 'bg-info/10 text-info',
  shipped: 'bg-primary/10 text-primary',
  delivered: 'bg-success/10 text-success',
  cancelled: 'bg-destructive/10 text-destructive',
};

const Profile = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    api.getOrders().then(setOrders);
  }, [isAuthenticated, navigate]);

  if (!user) return null;

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        {/* Profile Header */}
        <div className="mb-8 flex items-center gap-4 rounded-xl border border-border bg-card p-6 shadow-card">
          <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-primary/10">
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
            ) : (
              <User className="h-8 w-8 text-primary" />
            )}
          </div>
          <div className="flex-1">
            <h1 className="font-display text-2xl font-bold">{user.name}</h1>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            <p className="text-xs text-muted-foreground">Member since {user.joinDate}</p>
          </div>
          <Button variant="outline" size="sm" onClick={logout}>Logout</Button>
        </div>

        <Tabs defaultValue="orders">
          <TabsList className="mb-6 w-full">
            <TabsTrigger value="orders" className="flex-1 gap-2">
              <Package className="h-4 w-4" /> Orders
            </TabsTrigger>
            <TabsTrigger value="history" className="flex-1 gap-2">
              <Clock className="h-4 w-4" /> History
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex-1 gap-2">
              <Settings className="h-4 w-4" /> Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="orders">
            <div className="space-y-4">
              {orders.length === 0 ? (
                <p className="py-10 text-center text-sm text-muted-foreground">No orders yet.</p>
              ) : (
                orders.map(order => (
                  <div key={order.id} className="rounded-lg border border-border bg-card p-4 shadow-card">
                    <div className="mb-3 flex items-center justify-between">
                      <div>
                        <span className="text-sm font-semibold">{order.id}</span>
                        <span className="ml-3 text-xs text-muted-foreground">{order.date}</span>
                      </div>
                      <Badge variant="outline" className={statusColor[order.status]}>
                        {order.status}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      {order.items.map(item => (
                        <div key={item.product.id} className="flex items-center gap-3">
                          <img src={item.product.image} alt={item.product.name} className="h-12 w-12 rounded-md object-cover" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">{item.product.name}</p>
                            <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                          </div>
                          <span className="text-sm font-semibold">${(item.product.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex justify-end border-t border-border pt-3">
                      <span className="font-bold">Total: ${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="history">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Recently Viewed</p>
              <p className="py-10 text-center text-sm text-muted-foreground">
                Browsing history will appear here once connected to backend.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <div className="space-y-4 rounded-lg border border-border bg-card p-6">
              <div>
                <label className="text-xs font-semibold uppercase text-muted-foreground">Name</label>
                <p className="text-sm">{user.name}</p>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase text-muted-foreground">Email</label>
                <p className="text-sm">{user.email}</p>
              </div>
              <p className="text-xs text-muted-foreground">
                Profile editing will be available once connected to backend API.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
};

export default Profile;

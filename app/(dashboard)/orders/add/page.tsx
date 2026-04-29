'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { 
  ArrowLeft, 
  Loader2, 
  Save, 
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  User,
  Search,
  Package,
  Check
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function AddOrderPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(true);
  
  const [products, setProducts] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [selectedItems, setSelectedItems] = useState<{product: any, quantity: number}[]>([]);
  
  const [address, setAddress] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: 'India'
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, custRes] = await Promise.all([
          api.get('/products'),
          api.get('/users')
        ]);
        setProducts(prodRes.data.products);
        setCustomers(custRes.data.users);
      } catch (error) {
        console.error('Failed to fetch data', error);
      } finally {
        setFetchingData(false);
      }
    };
    fetchData();
  }, []);

  const addItem = (product: any) => {
    const existing = selectedItems.find(item => item.product._id === product._id);
    if (existing) {
      setSelectedItems(selectedItems.map(item => 
        item.product._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setSelectedItems([...selectedItems, { product, quantity: 1 }]);
    }
  };

  const removeItem = (productId: string) => {
    setSelectedItems(selectedItems.filter(item => item.product._id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setSelectedItems(selectedItems.map(item => {
      if (item.product._id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const subtotal = selectedItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const shippingPrice = subtotal > 10000 ? 0 : 500;
  const totalAmount = subtotal + shippingPrice;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer) return alert('Please select a customer');
    if (selectedItems.length === 0) return alert('Please add at least one product');

    setLoading(true);
    try {
      const orderData = {
        user: selectedCustomer,
        items: selectedItems.map(item => ({
          product: item.product._id,
          quantity: item.quantity,
          price: item.product.price
        })),
        shippingAddress: address,
        paymentMethod: 'Manual (Admin)',
        shippingPrice,
        totalAmount,
        isPaid: false,
        status: 'pending'
      };

      await api.post('/orders', orderData);
      router.push('/orders');
    } catch (error: any) {
      alert(error.message || 'Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  if (fetchingData) {
    return (
      <div className="h-96 flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 text-brand-primary animate-spin" />
        <p className="text-text-muted italic">Preparing store inventory...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 fade-in px-4 pb-20">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link 
          href="/orders"
          className="p-3 bg-white border border-black/[0.05] rounded-2xl text-text-muted hover:text-text-main transition-all shadow-sm"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div>
          <h1 className="text-3xl font-light tracking-tight text-text-main">Create Manual Order</h1>
          <p className="text-text-muted mt-1">Place an order on behalf of a customer.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Item Selection */}
          <div className="glass-white p-8 rounded-[2.5rem] border border-black/[0.05] shadow-lg">
            <h3 className="text-xl font-medium mb-8 flex items-center gap-3 text-text-main">
              <ShoppingBag className="w-5 h-5 text-brand-primary" />
              Select Products
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {products.map((product) => (
                <div 
                  key={product._id}
                  onClick={() => addItem(product)}
                  className="flex items-center gap-4 p-4 rounded-3xl border border-black/[0.03] bg-black/[0.01] hover:bg-brand-primary/[0.02] hover:border-brand-primary/20 transition-all cursor-pointer group"
                >
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-black/[0.05] border border-black/5 shrink-0 shadow-inner">
                    <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-main truncate">{product.name}</p>
                    <p className="text-xs text-brand-primary font-bold">₹{product.price.toLocaleString()}</p>
                  </div>
                  <div className="p-2 bg-white rounded-xl border border-black/5 group-hover:bg-brand-primary group-hover:text-white transition-colors shadow-sm">
                    <Plus className="w-4 h-4" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-black/[0.05]">
              <h4 className="text-sm font-bold uppercase tracking-widest text-text-muted mb-6">Order Items ({selectedItems.length})</h4>
              <div className="space-y-4">
                {selectedItems.length === 0 ? (
                  <p className="text-center py-10 text-text-muted italic border border-dashed border-black/5 rounded-3xl">No items selected yet.</p>
                ) : (
                  selectedItems.map((item) => (
                    <div key={item.product._id} className="flex items-center gap-4 p-4 rounded-3xl bg-black/[0.02] border border-black/5">
                      <div className="w-12 h-12 rounded-xl overflow-hidden shadow-sm shrink-0">
                        <img src={item.product.image} className="w-full h-full object-cover" alt="" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-text-main truncate">{item.product.name}</p>
                        <p className="text-xs text-text-muted">₹{item.product.price.toLocaleString()} each</p>
                      </div>
                      <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-2xl border border-black/5 shadow-sm">
                        <button type="button" onClick={() => updateQuantity(item.product._id, -1)} className="p-1 text-text-muted hover:text-brand-primary transition-colors">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(item.product._id, 1)} className="p-1 text-text-muted hover:text-brand-primary transition-colors">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button 
                        type="button" 
                        onClick={() => removeItem(item.product._id)}
                        className="p-2 text-text-muted hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="glass-white p-8 rounded-[2.5rem] border border-black/[0.05] shadow-lg">
            <h3 className="text-xl font-medium mb-8 flex items-center gap-3 text-text-main">
              <Package className="w-5 h-5 text-brand-primary" />
              Delivery Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Street Address</label>
                <input
                  type="text"
                  required
                  value={address.address}
                  onChange={e => setAddress({...address, address: e.target.value})}
                  className="w-full bg-white border border-black/[0.08] text-text-main p-4 rounded-2xl outline-none focus:border-brand-primary/50 transition-all shadow-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">City</label>
                <input
                  type="text"
                  required
                  value={address.city}
                  onChange={e => setAddress({...address, city: e.target.value})}
                  className="w-full bg-white border border-black/[0.08] text-text-main p-4 rounded-2xl outline-none focus:border-brand-primary/50 transition-all shadow-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Postal Code</label>
                <input
                  type="text"
                  required
                  value={address.postalCode}
                  onChange={e => setAddress({...address, postalCode: e.target.value})}
                  className="w-full bg-white border border-black/[0.08] text-text-main p-4 rounded-2xl outline-none focus:border-brand-primary/50 transition-all shadow-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Summary */}
        <div className="space-y-8">
          {/* Customer Selection */}
          <div className="glass-white p-8 rounded-[2.5rem] border border-black/[0.05] shadow-lg">
            <h3 className="text-lg font-medium mb-6 flex items-center gap-3 text-text-main">
              <User className="w-5 h-5 text-brand-primary" />
              Customer
            </h3>
            <div className="space-y-4">
              <select 
                value={selectedCustomer}
                onChange={(e) => setSelectedCustomer(e.target.value)}
                required
                className="w-full bg-white border border-black/[0.08] text-text-main p-4 rounded-2xl outline-none focus:border-brand-primary/50 transition-all appearance-none shadow-sm cursor-pointer"
              >
                <option value="">Choose Customer...</option>
                {customers.map((customer) => (
                  <option key={customer._id} value={customer._id}>{customer.name} ({customer.email})</option>
                ))}
              </select>
              <Link href="/customers/add" className="text-xs text-brand-primary font-bold hover:underline inline-flex items-center gap-1 ml-1 tracking-wider uppercase">
                <Plus className="w-3 h-3" />
                Or Create New Customer
              </Link>
            </div>
          </div>

          {/* Order Summary Card */}
          <div className="glass-white p-8 rounded-[2.5rem] border border-black/[0.05] shadow-lg">
            <h3 className="text-lg font-medium mb-8 text-text-main">Order Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm text-text-muted">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-text-muted">
                <span>Shipping</span>
                <span>₹{shippingPrice.toLocaleString()}</span>
              </div>
              <div className="pt-4 border-t border-black/[0.05] flex justify-between items-center">
                <span className="font-medium text-text-main">Total Amount</span>
                <span className="text-2xl font-bold text-brand-primary">₹{totalAmount.toLocaleString()}</span>
              </div>
            </div>
            
            <button
              type="submit"
              disabled={loading || selectedItems.length === 0}
              className="w-full flex items-center justify-center gap-3 bg-text-main hover:bg-brand-primary text-white py-5 rounded-2xl font-bold transition-all shadow-xl disabled:opacity-50 group"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Check className="w-5 h-5 group-hover:scale-110 transition-transform" />
              )}
              PLACE ORDER
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

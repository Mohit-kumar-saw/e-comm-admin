'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  MoreVertical, 
  Eye, 
  Trash2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Clock,
  CheckCircle2,
  Truck,
  XCircle,
  Package,
  Plus
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700 border-amber-200',
  processing: 'bg-blue-100 text-blue-700 border-blue-200',
  shipped: 'bg-purple-100 text-purple-700 border-purple-200',
  delivered: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  cancelled: 'bg-red-100 text-red-700 border-red-200',
};

const statusIcons: Record<string, any> = {
  pending: Clock,
  processing: Package,
  shipped: Truck,
  delivered: CheckCircle2,
  cancelled: XCircle,
};

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders');
      setOrders(response.data.orders);
    } catch (error) {
      console.error('Failed to fetch orders', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this order?')) return;
    try {
      await api.delete(`/orders/${id}`);
      setOrders(orders.filter(o => o._id !== id));
    } catch (error) {
      alert('Failed to delete order');
    }
  };

  const filteredOrders = orders.filter(order => 
    order._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.user?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.user?.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 fade-in px-4 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-light tracking-tight text-text-main">Orders</h1>
          <p className="text-text-muted mt-1">Manage and track customer purchases.</p>
        </div>
        <Link 
          href="/orders/add"
          className="flex items-center gap-2 bg-brand-primary hover:bg-accent text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-md self-start md:self-auto"
        >
          <Plus className="w-5 h-5" />
          ADD ORDER
        </Link>
      </div>

      {/* Stats Overview (Optional) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-dark p-6 rounded-3xl border border-black/[0.05] shadow-sm">
          <p className="text-text-muted text-xs font-bold uppercase tracking-widest mb-1 opacity-70">Total Orders</p>
          <h3 className="text-3xl font-light text-text-main">{orders.length}</h3>
        </div>
        <div className="glass-dark p-6 rounded-3xl border border-black/[0.05] shadow-sm">
          <p className="text-text-muted text-xs font-bold uppercase tracking-widest mb-1 opacity-70">Pending</p>
          <h3 className="text-3xl font-light text-amber-600">{orders.filter(o => o.status === 'pending').length}</h3>
        </div>
        <div className="glass-dark p-6 rounded-3xl border border-black/[0.05] shadow-sm">
          <p className="text-text-muted text-xs font-bold uppercase tracking-widest mb-1 opacity-70">Delivered</p>
          <h3 className="text-3xl font-light text-emerald-600">{orders.filter(o => o.status === 'delivered').length}</h3>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-brand-primary transition-colors" />
          <input
            type="text"
            placeholder="Search by order ID or customer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-black/[0.08] rounded-2xl outline-none focus:border-brand-primary/40 transition-all text-sm shadow-sm"
          />
        </div>
        <button className="flex items-center gap-2 px-5 py-3 bg-white border border-black/[0.08] rounded-2xl text-text-muted hover:text-text-main transition-all shadow-sm">
          <Filter className="w-4 h-4" />
          <span className="text-sm font-medium">Filter</span>
        </button>
      </div>

      {/* Orders Table */}
      <div className="glass-dark rounded-[2rem] border border-black/[0.05] shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-black/[0.05] bg-black/[0.01]">
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Order ID</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Customer</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Date</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Total</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Status</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.05]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-20 text-center">
                    <Loader2 className="w-10 h-10 animate-spin mx-auto text-brand-primary/40" />
                    <p className="text-text-muted mt-4 font-light italic">Loading orders...</p>
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-20 text-center">
                    <div className="w-16 h-16 bg-black/[0.02] rounded-full flex items-center justify-center mx-auto mb-4">
                      <ShoppingBag className="w-8 h-8 text-text-muted/30" />
                    </div>
                    <p className="text-text-muted font-light italic">No orders found.</p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const Icon = statusIcons[order.status] || Clock;
                  return (
                    <tr 
                      key={order._id} 
                      onClick={() => router.push(`/orders/${order._id}`)}
                      className="group hover:bg-black/[0.01] transition-all cursor-pointer"
                    >
                      <td className="p-6">
                        <span className="font-mono text-xs text-text-muted">#{order._id.slice(-8).toUpperCase()}</span>
                      </td>
                      <td className="p-6">
                        <div className="flex flex-col">
                          <span className="font-medium text-text-main">{order.user?.name || 'Guest'}</span>
                          <span className="text-xs text-text-muted">{order.user?.email || 'N/A'}</span>
                        </div>
                      </td>
                      <td className="p-6 text-sm text-text-muted">
                        {order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' }) : 'N/A'}
                      </td>
                      <td className="p-6">
                        <span className="font-semibold text-text-main">₹{order.totalAmount?.toLocaleString()}</span>
                      </td>
                      <td className="p-6">
                        <div className={cn(
                          "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                          statusColors[order.status] || 'bg-gray-100 text-gray-700 border-gray-200'
                        )}>
                          <Icon className="w-3 h-3" />
                          {order.status}
                        </div>
                      </td>
                      <td className="p-6 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-2">
                          <Link 
                            href={`/orders/${order._id}`}
                            className="p-2.5 rounded-xl bg-white border border-black/[0.05] text-text-muted hover:text-brand-primary hover:border-brand-primary/30 transition-all shadow-sm"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button 
                            onClick={() => handleDelete(order._id)}
                            className="p-2.5 rounded-xl bg-white border border-black/[0.05] text-text-muted hover:text-red-600 hover:border-red-200 transition-all shadow-sm"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

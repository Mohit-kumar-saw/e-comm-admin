'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { api } from '@/lib/api';
import { 
  ArrowLeft, 
  Loader2, 
  User, 
  Mail, 
  MapPin, 
  Calendar,
  CreditCard,
  ShoppingBag,
  ExternalLink,
  CheckCircle2,
  Package,
  Truck,
  XCircle,
  Clock,
  ChevronRight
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

export default function OrderDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const response = await api.get(`/orders/${id}`);
      setOrder(response.data.order);
    } catch (error) {
      console.error('Failed to fetch order', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (newStatus: string) => {
    setUpdating(true);
    try {
      const response = await api.patch(`/orders/${id}`, { status: newStatus });
      setOrder(response.data.order);
    } catch (error) {
      alert('Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 animate-spin text-brand-primary/40" />
        <p className="mt-4 text-text-muted italic font-light">Retrieving order details...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="text-center py-20 bg-white/50 backdrop-blur rounded-3xl border border-dashed border-black/10">
        <ShoppingBag className="w-12 h-12 text-text-muted/30 mx-auto mb-4" />
        <h2 className="text-xl font-medium text-text-main">Order not found</h2>
        <Link href="/orders" className="text-brand-primary mt-2 inline-block hover:underline">Back to orders</Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 fade-in px-4 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Link 
            href="/orders"
            className="p-3 bg-white border border-black/[0.05] rounded-2xl text-text-muted hover:text-text-main transition-all shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-light tracking-tight text-text-main">Order <span className="font-mono text-xl text-text-muted opacity-60">#{order._id.slice(-8).toUpperCase()}</span></h1>
              <div className={cn(
                "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border",
                statusColors[order.status]
              )}>
                {order.status}
              </div>
            </div>
            <div className="flex items-center gap-2 mt-1 text-sm text-text-muted">
              <Calendar className="w-4 h-4" />
              <span>Placed on {order.createdAt ? new Date(order.createdAt).toLocaleString('en-IN', { dateStyle: 'long', timeStyle: 'short' }) : 'N/A'}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <select 
            value={order.status}
            onChange={(e) => updateStatus(e.target.value)}
            disabled={updating}
            className="bg-white border border-black/[0.08] text-text-main text-sm rounded-2xl px-4 py-3 outline-none focus:border-brand-primary/40 transition-all shadow-sm appearance-none cursor-pointer pr-10 relative bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:20px] bg-[right_10px_center] bg-no-repeat"
          >
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
          {updating && <Loader2 className="w-5 h-5 animate-spin text-brand-primary self-center" />}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-white p-8 rounded-[2.5rem] border border-black/[0.05] shadow-lg">
            <h3 className="text-xl font-medium mb-8 flex items-center gap-3">
              <ShoppingBag className="w-5 h-5 text-brand-primary" />
              Order Items
            </h3>
            
            <div className="space-y-6">
              {order.items?.map((item: any) => (
                <div key={item._id} className="flex items-center gap-6 p-4 rounded-3xl bg-black/[0.01] border border-black/[0.03] group hover:bg-black/[0.02] transition-all">
                  <div className="w-24 h-24 rounded-2xl bg-black/[0.05] overflow-hidden border border-black/[0.05] flex-shrink-0">
                    {item.product?.image ? (
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <Package className="w-10 h-10 text-black/10 m-auto mt-7" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-text-main truncate group-hover:text-brand-primary transition-colors">{item.product?.name || 'Unknown Product'}</h4>
                    <p className="text-xs text-text-muted mt-1 uppercase tracking-widest font-bold opacity-60">
                      {item.product?.category} • Qty: {item.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-text-main">₹{(item.price * item.quantity).toLocaleString()}</p>
                    <p className="text-xs text-text-muted mt-1">₹{item.price.toLocaleString()} each</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-black/[0.05] space-y-4">
              <div className="flex justify-between text-sm text-text-muted">
                <span>Subtotal</span>
                <span>₹{(order.totalAmount - (order.shippingPrice || 0)).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-text-muted">
                <span>Shipping</span>
                <span>₹{(order.shippingPrice || 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-2xl font-light text-text-main pt-4">
                <span>Total Amount</span>
                <span className="text-brand-primary font-normal">₹{order.totalAmount?.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Customer & Shipping Info */}
        <div className="space-y-8">
          {/* Customer Card */}
          <div className="glass-white p-8 rounded-[2.5rem] border border-black/[0.05] shadow-lg">
            <h3 className="text-xl font-medium mb-8 flex items-center gap-3">
              <User className="w-5 h-5 text-brand-primary" />
              Customer
            </h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary text-xl font-bold border border-brand-primary/20">
                {order.user?.name?.[0].toUpperCase() || 'G'}
              </div>
              <div>
                <p className="font-semibold text-text-main">{order.user?.name || 'Guest Customer'}</p>
                <div className="flex items-center gap-1.5 text-xs text-text-muted mt-1 italic">
                  <Mail className="w-3 h-3" />
                  {order.user?.email || 'No email available'}
                </div>
              </div>
            </div>
            <Link 
              href={`/customers/${order.user?._id}`}
              className="w-full flex items-center justify-center gap-2 py-4 bg-black/[0.02] border border-black/[0.05] rounded-2xl text-sm font-bold text-text-muted hover:text-brand-primary hover:bg-brand-primary/5 transition-all group"
            >
              View Profile
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Shipping Card */}
          <div className="glass-white p-8 rounded-[2.5rem] border border-black/[0.05] shadow-lg">
            <h3 className="text-xl font-medium mb-8 flex items-center gap-3">
              <MapPin className="w-5 h-5 text-brand-primary" />
              Delivery Details
            </h3>
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-black/[0.01] border border-black/[0.03]">
                <p className="text-xs font-bold text-text-muted uppercase tracking-widest mb-3 opacity-60">Shipping Address</p>
                <div className="text-sm text-text-main leading-relaxed">
                  {order.shippingAddress ? (
                    <>
                      <p className="font-medium mb-1">{order.shippingAddress.address}</p>
                      <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                      <p>{order.shippingAddress.country}</p>
                    </>
                  ) : (
                    <p className="italic opacity-50">No shipping information provided.</p>
                  )}
                </div>
              </div>
              
              <div className="p-5 rounded-2xl bg-black/[0.01] border border-black/[0.03]">
                <p className="text-xs font-bold text-text-muted uppercase tracking-widest mb-3 opacity-60">Payment Status</p>
                <div className="flex items-center gap-3">
                  <CreditCard className={cn("w-5 h-5", order.isPaid ? "text-emerald-500" : "text-amber-500")} />
                  <span className={cn("font-semibold text-sm", order.isPaid ? "text-emerald-600" : "text-amber-600")}>
                    {order.isPaid ? "Paid in Full" : "Payment Pending"}
                  </span>
                </div>
                {order.paidAt && (
                  <p className="text-[10px] text-text-muted mt-2">Processed on {new Date(order.paidAt).toLocaleDateString('en-IN', { dateStyle: 'long' })}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

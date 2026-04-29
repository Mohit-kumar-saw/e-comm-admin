'use client';

import { useState, useEffect, use } from 'react';
import { api } from '@/lib/api';
import { 
  ArrowLeft, 
  Loader2, 
  User, 
  Mail, 
  Calendar,
  ShoppingBag,
  ChevronRight,
  ShieldCheck,
  Package,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

export default function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [customer, setCustomer] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCustomerData();
  }, [id]);

  const fetchCustomerData = async () => {
    try {
      // Get customer profile
      const userRes = await api.get(`/users/${id}`);
      setCustomer(userRes.data.user);

      // Try to get their orders - assuming there might be an orders endpoint that filters by user
      // If not, we'll fetch all orders and filter them on frontend for now
      try {
        const ordersRes = await api.get('/orders');
        const userOrders = ordersRes.data.orders.filter((o: any) => o.user?._id === id);
        setOrders(userOrders);
      } catch (e) {
        console.error('Failed to fetch user orders', e);
      }
    } catch (error) {
      console.error('Failed to fetch customer', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 animate-spin text-brand-primary/40" />
        <p className="mt-4 text-text-muted italic font-light">Loading profile details...</p>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="text-center py-20 bg-white/50 rounded-3xl border border-dashed border-black/10">
        <AlertCircle className="w-12 h-12 text-text-muted/30 mx-auto mb-4" />
        <h2 className="text-xl font-medium text-text-main">Customer not found</h2>
        <Link href="/customers" className="text-brand-primary mt-2 inline-block hover:underline">Back to customers</Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 fade-in px-4 pb-20">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link 
          href="/customers"
          className="p-3 bg-white border border-black/[0.05] rounded-2xl text-text-muted hover:text-text-main transition-all shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-light tracking-tight text-text-main">Customer Profile</h1>
          <p className="text-text-muted mt-1 font-mono text-sm opacity-60">ID: {customer._id}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="space-y-8">
          <div className="glass-white p-8 rounded-[2.5rem] border border-black/[0.05] shadow-lg text-center">
            <div className="w-24 h-24 rounded-[2rem] bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-3xl font-bold text-brand-primary mx-auto mb-6 shadow-inner">
              {customer.name?.[0].toUpperCase()}
            </div>
            <h2 className="text-2xl font-semibold text-text-main">{customer.name}</h2>
            <div className="flex items-center justify-center gap-2 text-text-muted mt-2">
              <Mail className="w-4 h-4" />
              <span>{customer.email}</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-text-muted mt-1 text-sm">
              <Calendar className="w-4 h-4" />
              <span>Joined {format(new Date(customer.createdAt), 'MMMM yyyy')}</span>
            </div>
            
            <div className="mt-8 pt-8 border-t border-black/[0.05] grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] mb-1">Total Orders</p>
                <p className="text-xl font-medium text-text-main">{orders.length}</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] mb-1">Status</p>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-50 text-emerald-600 border border-emerald-100">
                  Active
                </span>
              </div>
            </div>
          </div>

          <div className="glass-white p-8 rounded-[2.5rem] border border-black/[0.05] shadow-lg">
            <h3 className="text-lg font-medium mb-6 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-brand-primary" />
              Account Settings
            </h3>
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-black/[0.01] border border-black/[0.03] space-y-1">
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest opacity-60">Verified Email</p>
                <p className="text-sm font-medium text-text-main">Yes</p>
              </div>
              <div className="p-4 rounded-2xl bg-black/[0.01] border border-black/[0.03] space-y-1">
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest opacity-60">Role Permissions</p>
                <p className="text-sm font-medium text-text-main capitalize">{customer.role}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order History */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-white p-8 rounded-[2.5rem] border border-black/[0.05] shadow-lg">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-medium flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-brand-primary" />
                Purchase History
              </h3>
              <span className="text-xs text-text-muted font-medium bg-black/[0.03] px-3 py-1 rounded-full border border-black/5">
                {orders.length} Orders
              </span>
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-16 bg-black/[0.01] border border-dashed border-black/5 rounded-[2rem]">
                <Package className="w-12 h-12 text-text-muted/20 mx-auto mb-4" />
                <p className="text-text-muted italic text-sm">This customer hasn&apos;t placed any orders yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <Link 
                    key={order._id}
                    href={`/orders/${order._id}`}
                    className="flex items-center justify-between p-6 rounded-3xl bg-black/[0.01] border border-black/[0.03] hover:bg-black/[0.02] hover:border-brand-primary/20 transition-all group"
                  >
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-2xl bg-white border border-black/5 flex items-center justify-center text-text-muted group-hover:text-brand-primary transition-colors shadow-sm">
                        <Package className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-mono text-xs text-text-muted">#{order._id.slice(-8).toUpperCase()}</p>
                        <p className="font-medium text-text-main mt-0.5">{format(new Date(order.createdAt), 'MMM dd, yyyy')}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-8">
                      <div className="text-right hidden sm:block">
                        <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-1 opacity-60">Total</p>
                        <p className="font-bold text-text-main">₹{order.totalAmount?.toLocaleString()}</p>
                      </div>
                      <div className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border flex items-center gap-1.5",
                        order.status === 'delivered' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                      )}>
                        {order.status === 'delivered' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                        {order.status}
                      </div>
                      <ChevronRight className="w-5 h-5 text-text-muted group-hover:text-brand-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

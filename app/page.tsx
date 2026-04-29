'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { api } from '@/lib/api';
import {
  ShoppingBag,
  TrendingUp,
  Users,
  Package,
  ArrowUpRight,
  MoreVertical,
  Plus
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

interface DashboardData {
  stats: {
    totalRevenue: number;
    totalProducts: number;
    activeOrders: number;
    totalCustomers: number;
  };
  salesHistory: Array<{
    date: string;
    name: string;
    revenue: number;
  }>;
}

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/dashboard/stats');
        setData(response);
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statsList = [
    { 
      name: 'Total Revenue', 
      value: data ? `₹${data.stats.totalRevenue.toLocaleString()}` : '₹0', 
      change: '+12.5%', 
      icon: TrendingUp, 
      color: 'text-emerald-500' 
    },
    { 
      name: 'Total Products', 
      value: data?.stats.totalProducts || '0', 
      change: '+4', 
      icon: Package, 
      color: 'text-brand-primary' 
    },
    { 
      name: 'Active Orders', 
      value: data?.stats.activeOrders || '0', 
      change: 'Live', 
      icon: ShoppingBag, 
      color: 'text-blue-500' 
    },
    { 
      name: 'New Customers', 
      value: data?.stats.totalCustomers || '0', 
      change: '+18%', 
      icon: Users, 
      color: 'text-purple-500' 
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-12 fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black tracking-widest text-[#111] uppercase">
            Artisan <span className="text-brand-primary drop-shadow-sm">Summary</span>
          </h2>
          <p className="text-text-muted mt-2 tracking-[0.2em] uppercase text-[10px] font-bold">Welcome back, {user?.name || 'Administrator'}</p>
        </div>
        <Link 
          href="/products/add"
          className="inline-flex items-center justify-center gap-3 bg-brand-primary hover:bg-black text-white px-10 py-5 rounded-full font-black tracking-[0.2em] text-[11px] transition-all shadow-xl shadow-[#cc2b2b]/20 hover:scale-[1.05] active:scale-[0.98] uppercase"
        >
          <Plus className="w-5 h-5" />
          <span>Add New Piece</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsList.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-lg group hover:border-brand-primary/40 transition-all duration-700 relative overflow-hidden">
            {/* Hover Decor */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/[0.03] rounded-full blur-2xl translate-x-8 -translate-y-8 group-hover:bg-brand-primary/5 transition-all"></div>
            
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-3 rounded-xl bg-gray-50 border border-gray-100 group-hover:scale-110 transition-transform duration-700", stat.color)}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-1 text-[9px] font-black text-brand-primary bg-brand-primary/5 px-3 py-1.5 rounded-full tracking-[0.1em] uppercase border border-brand-primary/10">
                {stat.change}
                <ArrowUpRight className="w-2.5 h-2.5" />
              </div>
            </div>
            <div>
              <p className="text-text-muted text-[9px] font-black uppercase tracking-[0.2em] mb-1 opacity-50">{stat.name}</p>
              <h3 className="text-2xl font-black tracking-widest text-[#111]">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Secondary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Overview */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-lg flex flex-col h-full relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-brand-primary/[0.01] rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="flex items-center justify-between mb-8 relative z-10">
            <div>
              <h3 className="text-lg font-black text-[#111] tracking-widest uppercase">Revenue Pulse</h3>
              <p className="text-text-muted text-[9px] mt-1 font-bold tracking-[0.2em] uppercase opacity-50">Last 7 days performance</p>
            </div>
            <button className="p-3 hover:bg-gray-50 rounded-xl transition-all border border-gray-100">
              <MoreVertical className="w-4 h-4 text-text-muted" />
            </button>
          </div>
          <div className="flex-1 min-h-[300px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.salesHistory || []}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#cc2b2b" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#cc2b2b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#999', fontWeight: 'bold' }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#999', fontWeight: 'bold' }}
                  tickFormatter={(value) => `₹${value}`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    borderRadius: '16px', 
                    border: '1px solid #f0f0f0',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                    padding: '12px'
                  }}
                  itemStyle={{ fontSize: '12px', fontWeight: '800', color: '#cc2b2b' }}
                  labelStyle={{ fontSize: '10px', fontWeight: '800', marginBottom: '4px', textTransform: 'uppercase', color: '#666' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#cc2b2b" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-lg flex flex-col h-full">
          <h3 className="text-lg font-black text-[#111] tracking-widest uppercase mb-8">Controls</h3>
          <div className="space-y-4">
            {[
              { label: 'Review All Orders', href: '/orders' },
              { label: 'Curate Inventory', href: '/products' },
              { label: 'Analyze Customers', href: '/customers' }
            ].map((action) => (
              <Link 
                key={action.label}
                href={action.href}
                className="w-full bg-gray-50/30 p-5 rounded-xl border border-gray-100 hover:border-brand-primary/40 hover:bg-brand-primary/[0.02] transition-all duration-500 text-left flex items-center justify-between group shadow-sm"
              >
                <span className="font-black text-[10px] text-text-muted group-hover:text-black transition-colors tracking-[0.2em] uppercase">{action.label}</span>
                <div className="p-2.5 rounded-lg bg-white border border-gray-100 group-hover:bg-brand-primary transition-all shadow-sm">
                  <ArrowUpRight className="w-3.5 h-3.5 text-text-muted group-hover:text-white transition-all" />
                </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-auto pt-8">
            <div className="p-8 rounded-[1.5rem] bg-brand-primary/[0.02] border border-brand-primary/10 shadow-inner group overflow-hidden relative">
              <p className="relative z-10 text-brand-primary text-[9px] font-black uppercase tracking-[0.4em] mb-2">Atelier Insight</p>
              <p className="relative z-10 text-text-muted text-[10px] font-bold tracking-widest uppercase leading-snug opacity-70 italic">Feature highlights weekly for maximum resonance.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

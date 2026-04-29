'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import {
  Users,
  Search,
  Filter,
  MoreVertical,
  Eye,
  Trash2,
  Loader2,
  Mail,
  Calendar,
  ChevronRight,
  ShieldCheck,
  UserPlus,
  Plus
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function CustomersPage() {
  const router = useRouter();
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await api.get('/users');
      // The backend filters for role: 'user' in the controller
      setCustomers(response.data.users);
    } catch (error) {
      console.error('Failed to fetch customers', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this customer account? This action is permanent.')) return;
    try {
      await api.delete(`/users/${id}`);
      setCustomers(customers.filter(c => c._id !== id));
    } catch (error) {
      alert('Failed to delete customer');
    }
  };

  const filteredCustomers = customers.filter(customer =>
    customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 fade-in px-4 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-light tracking-tight text-text-main">Customers</h1>
          <p className="text-text-muted mt-1">Manage your registered artisanal community.</p>
        </div>
        <Link
          href="/customers/add"
          className="flex items-center gap-2 bg-brand-primary hover:bg-accent text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-md self-start md:self-auto"
        >
          <Plus className="w-5 h-5" />
          ADD CUSTOMER
        </Link>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-white p-6 rounded-3xl border border-black/[0.05] shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-brand-primary/10 text-brand-primary">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-text-muted text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5 opacity-70">Total Customers</p>
              <h3 className="text-2xl font-light text-text-main">{customers.length}</h3>
            </div>
          </div>
        </div>
        <div className="glass-white p-6 rounded-3xl border border-black/[0.05] shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-600">
              <UserPlus className="w-6 h-6" />
            </div>
            <div>
              <p className="text-text-muted text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5 opacity-70">Active Users</p>
              <h3 className="text-2xl font-light text-text-main">{customers.length}</h3>
            </div>
          </div>
        </div>
        <div className="glass-white p-6 rounded-3xl border border-black/[0.05] shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-purple-100 text-purple-600">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-text-muted text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5 opacity-70">Role</p>
              <h3 className="text-2xl font-light text-text-main">Community</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-brand-primary transition-colors" />
          <input
            type="text"
            placeholder="Search by name or email..."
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

      {/* Customers Table */}
      <div className="glass-white rounded-[2rem] border border-black/[0.05] shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-black/[0.05] bg-black/[0.01]">
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Customer</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Email</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Joined Date</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Status</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.05]">
              {loading ? (
                <tr>
                  <td colSpan={5} className="p-20 text-center">
                    <Loader2 className="w-10 h-10 animate-spin mx-auto text-brand-primary/40" />
                    <p className="text-text-muted mt-4 font-light italic">Loading customers...</p>
                  </td>
                </tr>
              ) : filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-20 text-center">
                    <div className="w-16 h-16 bg-black/[0.02] rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-8 h-8 text-text-muted/30" />
                    </div>
                    <p className="text-text-muted font-light italic">No customers found.</p>
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((customer) => (
                  <tr
                    key={customer._id}
                    onClick={() => router.push(`/customers/${customer._id}`)}
                    className="group hover:bg-black/[0.01] transition-all cursor-pointer"
                  >
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-black/[0.03] border border-black/5 flex items-center justify-center font-bold text-brand-primary group-hover:scale-110 transition-transform">
                          {customer.name?.[0].toUpperCase()}
                        </div>
                        <span className="font-medium text-text-main">{customer.name}</span>
                      </div>
                    </td>
                    <td className="p-6 text-sm text-text-muted">
                      <div className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5" />
                        {customer.email}
                      </div>
                    </td>
                    <td className="p-6 text-sm text-text-muted">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5" />
                        {customer.createdAt ? new Date(customer.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' }) : 'N/A'}
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-600 border border-emerald-100">
                        Active
                      </div>
                    </td>
                    <td className="p-6 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/customers/${customer._id}`}
                          className="p-2.5 rounded-xl bg-white border border-black/[0.05] text-text-muted hover:text-brand-primary hover:border-brand-primary/30 transition-all shadow-sm"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(customer._id)}
                          className="p-2.5 rounded-xl bg-white border border-black/[0.05] text-text-muted hover:text-red-600 hover:border-red-200 transition-all shadow-sm"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

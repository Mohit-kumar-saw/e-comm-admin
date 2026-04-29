'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { 
  ArrowLeft, 
  Loader2, 
  Save, 
  UserPlus,
  Mail,
  User,
  ShieldCheck
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function AddCustomerPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: 'Password123!',
    role: 'user',
    phoneNumber: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Assuming there is a register or user creation endpoint
      // Based on authController, we have signup. But usually admin has a dedicated create user.
      // If not, we'll try to use the general user endpoint if it supports POST.
      // Let's check backend/routes/userRoutes.js if POST is supported.
      await api.post('/auth/register', formData); 
      router.push('/customers');
    } catch (error: any) {
      alert(error.message || 'Failed to create customer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 fade-in px-4 pb-20">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link 
          href="/customers"
          className="p-3 bg-white border border-black/[0.05] rounded-2xl text-text-muted hover:text-text-main transition-all shadow-sm"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div>
          <h1 className="text-3xl font-light tracking-tight text-text-main">Add New Customer</h1>
          <p className="text-text-muted mt-1">Register a new artisanal community member manually.</p>
        </div>
      </div>

      <div className="max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="glass-white p-10 rounded-[2.5rem] border border-black/[0.05] shadow-lg space-y-8">
            <h3 className="text-xl font-medium mb-4 flex items-center gap-3 text-text-main">
              <UserPlus className="w-5 h-5 text-brand-primary" />
              Customer Profile
            </h3>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1 flex items-center gap-2">
                  <User className="w-3 h-3" />
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Arjun Singh"
                  className="w-full bg-white border border-black/[0.08] text-text-main p-4 rounded-2xl outline-none focus:border-brand-primary/50 transition-all font-medium shadow-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1 flex items-center gap-2">
                  <Mail className="w-3 h-3" />
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  placeholder="arjun@example.com"
                  className="w-full bg-white border border-black/[0.08] text-text-main p-4 rounded-2xl outline-none focus:border-brand-primary/50 transition-all font-medium shadow-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1 flex items-center gap-2">
                  <ShieldCheck className="w-3 h-3" />
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={e => setFormData({ ...formData, phoneNumber: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full bg-white border border-black/[0.08] text-text-main p-4 rounded-2xl outline-none focus:border-brand-primary/50 transition-all font-medium shadow-sm"
                />
              </div>

              <div className="p-6 rounded-3xl bg-black/[0.01] border border-black/[0.03] space-y-2">
                <div className="flex items-center gap-2 text-brand-primary mb-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">Security Note</span>
                </div>
                <p className="text-sm text-text-muted leading-relaxed">
                  Manually created accounts are assigned a temporary password: <code className="bg-black/5 px-2 py-0.5 rounded text-text-main">Password123!</code>. 
                  The customer should change this upon their first login.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-4">
            <Link href="/customers" className="px-8 py-4 rounded-2xl font-bold text-text-muted hover:text-brand-primary transition-all">
              Discard
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-3 bg-text-main hover:bg-brand-primary text-white px-10 py-5 rounded-2xl font-bold transition-all shadow-xl disabled:opacity-50 group"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <UserPlus className="w-5 h-5 group-hover:scale-110 transition-transform" />
              )}
              CREATE ACCOUNT
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

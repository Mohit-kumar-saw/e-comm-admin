'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import {
  Tag,
  Plus,
  Trash2,
  Calendar,
  Hash,
  Percent,
  AlertCircle,
  CheckCircle2,
  X,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface Coupon {
  _id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  expiryDate?: string;
  usageLimit?: number;
  usedCount: number;
  isActive: boolean;
  createdAt: string;
}

export default function CouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    code: '',
    discountType: 'percentage',
    discountValue: '',
    expiryDate: '',
    usageLimit: ''
  });

  const fetchCoupons = async () => {
    try {
      const response = await api.get('/coupons');
      setCoupons(response.coupons);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const filteredCoupons = coupons.filter(coupon =>
    coupon.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      await api.post('/coupons', {
        ...formData,
        discountValue: Number(formData.discountValue),
        usageLimit: formData.usageLimit ? Number(formData.usageLimit) : null,
        expiryDate: formData.expiryDate || null
      });
      setShowForm(false);
      setFormData({
        code: '',
        discountType: 'percentage',
        discountValue: '',
        expiryDate: '',
        usageLimit: ''
      });
      fetchCoupons();
    } catch (err: any) {
      setError(err.message || 'Failed to create coupon');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this coupon?')) return;
    try {
      await api.delete(`/coupons/${id}`);
      fetchCoupons();
    } catch (err) {
      alert('Failed to delete coupon');
    }
  };

  return (
    <div className="space-y-10 fade-in pb-20">
      {/* Header */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-8">
        <div>
          <h2 className="text-4xl font-black tracking-widest text-[#111] uppercase">
            Coupon <span className="text-brand-primary drop-shadow-sm">Atelier</span>
          </h2>
          <p className="text-text-muted mt-2 tracking-[0.2em] uppercase text-[10px] font-bold">Curate promotional incentives</p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="relative group">
            <input
              type="text"
              placeholder="SEARCH PASSPHRASE..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white border border-gray-100 rounded-full py-4 pl-12 pr-8 text-[10px] font-black tracking-widest uppercase outline-none focus:border-brand-primary/40 focus:ring-4 focus:ring-brand-primary/5 transition-all w-full sm:w-64 shadow-sm"
            />
            <Hash className="w-4 h-4 text-text-muted absolute left-5 top-1/2 -translate-y-1/2 group-focus-within:text-brand-primary transition-colors" />
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center justify-center gap-3 bg-brand-primary hover:bg-black text-white px-10 py-5 rounded-full font-black tracking-[0.2em] text-[11px] transition-all shadow-xl shadow-[#cc2b2b]/20 hover:scale-[1.05] active:scale-[0.98] uppercase"
          >
            <Plus className="w-5 h-5" />
            <span>Forge New Coupon</span>
          </button>
        </div>
      </div>

      {/* Coupon Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-64 bg-gray-50 rounded-[2rem] animate-pulse border border-gray-100" />
          ))}
        </div>
      ) : filteredCoupons.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCoupons.map((coupon) => (
            <div key={coupon._id} className="bg-white group rounded-[2rem] border border-gray-100 shadow-lg hover:border-brand-primary/40 transition-all duration-700 relative overflow-hidden">
              {/* Card Decor */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/[0.03] rounded-full blur-3xl translate-x-12 -translate-y-12 group-hover:bg-brand-primary/5 transition-all" />

              <div className="p-8 relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 group-hover:scale-110 transition-transform duration-700">
                    <Tag className="w-6 h-6 text-brand-primary" />
                  </div>
                  <button
                    onClick={() => handleDelete(coupon._id)}
                    className="p-3 text-text-muted hover:text-brand-primary hover:bg-brand-primary/5 rounded-xl transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-text-muted opacity-50 block mb-1">Passphrase</span>
                    <h3 className="text-2xl font-black tracking-widest text-[#111] uppercase">{coupon.code}</h3>
                  </div>

                  <div className="flex items-center gap-8">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-text-muted opacity-50 block mb-1">Discount</span>
                      <div className="flex items-center gap-1">
                        <span className="text-lg font-black text-brand-primary tracking-widest">
                          {coupon.discountType === 'percentage' ? `${coupon.discountValue}%` : `₹${coupon.discountValue}`}
                        </span>
                        {coupon.discountType === 'percentage' ? <Percent className="w-3.5 h-3.5 text-brand-primary" /> : <Hash className="w-3.5 h-3.5 text-brand-primary" />}
                      </div>
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-text-muted opacity-50 block mb-1">Status</span>
                      <div className={cn(
                        "text-[10px] font-black px-3 py-1 rounded-full tracking-widest uppercase inline-block",
                        coupon.isActive ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-gray-50 text-gray-400 border border-gray-100"
                      )}>
                        {coupon.isActive ? 'Active' : 'Inactive'}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-text-muted" />
                      <span className="text-[10px] font-bold tracking-widest uppercase text-text-muted">
                        {coupon.expiryDate ? format(new Date(coupon.expiryDate), 'MMM dd, yyyy') : 'Perpetual'}
                      </span>
                    </div>
                    <div className="text-[10px] font-bold tracking-widest uppercase text-text-muted">
                      {coupon.usedCount} / {coupon.usageLimit || '∞'} Uses
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50/50 rounded-[3rem] border border-dashed border-gray-200">
          <Tag className="w-12 h-12 text-gray-200 mx-auto mb-4" />
          <p className="text-xs font-black tracking-[0.2em] text-gray-400 uppercase">No passphrases found matching "{searchQuery}"</p>
        </div>
      )}

      {/* Create Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-white/20 backdrop-blur-lg top-70">
          <div className="absolute inset-0" onClick={() => setShowForm(false)} />

          <div className="w-full max-w-xl bg-white rounded-[3rem] border border-gray-100 shadow-2xl relative z-10 overflow-hidden transform animate-in zoom-in duration-300 max-h-[90vh] flex flex-col">
            <div className="p-8 sm:p-12 overflow-y-auto">
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h3 className="text-2xl font-black tracking-widest text-[#111] uppercase">Forge Coupon</h3>
                  <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-text-muted mt-2">Define the incentive parameters</p>
                </div>
                <button
                  onClick={() => setShowForm(false)}
                  className="p-4 hover:bg-gray-50 rounded-full transition-all border border-gray-100"
                >
                  <X className="w-6 h-6 text-text-muted" />
                </button>
              </div>

              {error && (
                <div className="mb-8 p-6 rounded-2xl bg-brand-primary/[0.03] border border-brand-primary/10 flex items-center gap-4 text-brand-primary">
                  <AlertCircle className="w-6 h-6" />
                  <span className="text-[11px] font-black tracking-widest uppercase">{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-text-muted mb-3 block opacity-50">Coupon Passphrase</label>
                    <input
                      required
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      placeholder="E.G. ARTISAN20"
                      className="w-full bg-gray-50 border-gray-100 rounded-2xl px-6 py-5 text-sm font-bold tracking-widest uppercase focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-text-muted mb-3 block opacity-50">Incentive Type</label>
                      <div className="relative group">
                        <select
                          value={formData.discountType}
                          onChange={(e) => setFormData({ ...formData, discountType: e.target.value as any })}
                          className="w-full bg-gray-50 border-gray-100 rounded-2xl px-6 py-5 text-[11px] font-black tracking-widest uppercase focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none appearance-none cursor-pointer"
                        >
                          <option value="percentage">Percentage (%)</option>
                          <option value="fixed">Fixed (₹)</option>
                        </select>
                        <ChevronRight className="w-4 h-4 text-text-muted absolute right-6 top-1/2 -translate-y-1/2 rotate-90 pointer-events-none" />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-text-muted mb-3 block opacity-50">Discount Value</label>
                      <input
                        required
                        type="number"
                        value={formData.discountValue}
                        onChange={(e) => setFormData({ ...formData, discountValue: e.target.value })}
                        placeholder="Value"
                        className="w-full bg-gray-50 border-gray-100 rounded-2xl px-6 py-5 text-sm font-bold tracking-widest outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-text-muted mb-3 block opacity-50">Expiration</label>
                      <input
                        type="date"
                        value={formData.expiryDate}
                        onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                        className="w-full bg-gray-50 border-gray-100 rounded-2xl px-6 py-5 text-[11px] font-black tracking-widest uppercase outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-text-muted mb-3 block opacity-50">Usage Cap</label>
                      <input
                        type="number"
                        value={formData.usageLimit}
                        onChange={(e) => setFormData({ ...formData, usageLimit: e.target.value })}
                        placeholder="Unlimited if empty"
                        className="w-full bg-gray-50 border-gray-100 rounded-2xl px-6 py-5 text-sm font-bold tracking-widest outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    type="submit"
                    className="w-full bg-brand-primary hover:bg-black text-white py-6 rounded-full font-black tracking-[0.3em] text-[12px] transition-all shadow-xl shadow-brand-primary/20 uppercase hover:-translate-y-1 active:translate-y-0"
                  >
                    Authenticate and Curate
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

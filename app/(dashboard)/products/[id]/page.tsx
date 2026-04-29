'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { api } from '@/lib/api';
import { 
  ArrowLeft, 
  Loader2, 
  Edit, 
  Trash2,
  Package,
  Tag,
  IndianRupee,
  Layers,
  Star,
  ExternalLink,
  ShoppingBag,
  TrendingUp,
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await api.get(`/products/${id}`);
      setProduct(response.data.product);
    } catch (error) {
      console.error('Failed to fetch product', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this product? This will remove it from the store permanently.')) return;
    try {
      await api.delete(`/products/${id}`);
      window.location.href = '/products';
    } catch (error) {
      alert('Failed to delete product');
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 animate-spin text-brand-primary/40" />
        <p className="mt-4 text-text-muted italic font-light">Gathering product inventory stats...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20 bg-white/50 rounded-3xl border border-dashed border-black/10">
        <Package className="w-12 h-12 text-text-muted/30 mx-auto mb-4" />
        <h2 className="text-xl font-medium text-text-main">Product not found</h2>
        <Link href="/products" className="text-brand-primary mt-2 inline-block hover:underline">Back to products</Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 fade-in px-4 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Link 
            href="/products"
            className="p-3 bg-white border border-black/[0.05] rounded-2xl text-text-muted hover:text-text-main transition-all shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-light tracking-tight text-text-main">{product.name}</h1>
            <p className="text-text-muted mt-1 uppercase tracking-widest text-xs font-bold opacity-60">Category: {product.category}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <Link 
            href={`/products/${id}/edit`}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-black/[0.08] text-text-main rounded-2xl font-bold hover:border-brand-primary/40 transition-all shadow-sm"
          >
            <Edit className="w-4 h-4" />
            Edit Product
          </Link>
          <button 
            onClick={handleDelete}
            className="flex items-center gap-2 px-6 py-3 bg-red-50 border border-red-100 text-red-600 rounded-2xl font-bold hover:bg-red-100 transition-all shadow-sm"
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Visuals */}
        <div className="glass-white p-8 rounded-[2.5rem] border border-black/[0.05] shadow-lg">
          <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-black/[0.02] border border-black/5">
            {product.image ? (
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center opacity-20">
                <Package className="w-20 h-20" />
                <p className="mt-4 italic">No image available</p>
              </div>
            )}
            
            {product.isFeatured && (
              <div className="absolute top-6 left-6 flex items-center gap-2 bg-brand-primary text-white px-4 py-2 rounded-full font-bold text-[10px] uppercase tracking-widest shadow-lg">
                <Star className="w-3 h-3 fill-current" />
                Featured
              </div>
            )}
          </div>
        </div>

        {/* Detailed Stats */}
        <div className="space-y-8">
          <div className="glass-white p-10 rounded-[2.5rem] border border-black/[0.05] shadow-lg">
            <h3 className="text-xl font-medium mb-8 flex items-center gap-3 border-b border-black/[0.05] pb-6">
              <Layers className="w-5 h-5 text-brand-primary" />
              Product Intelligence
            </h3>
            
            <div className="grid grid-cols-2 gap-8 mb-8 pb-8 border-b border-black/[0.05]">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] opacity-70">Price Point</p>
                <div className="flex items-center gap-1.5 text-2xl font-light text-text-main">
                  <IndianRupee className="w-5 h-5 text-brand-primary/60" />
                  {product.price?.toLocaleString()}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] opacity-70">Inventory</p>
                <div className={cn(
                  "text-2xl font-light",
                  product.stock < 10 ? "text-red-500" : "text-emerald-500"
                )}>
                  {product.stock} <span className="text-sm font-medium opacity-50">Units</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-10">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] opacity-70">Target Gender</p>
                <p className="text-lg font-light text-text-main capitalize">{product.gender || 'Unisex'}</p>
              </div>
              <div className="space-y-3">
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] opacity-70">Product Tags</p>
                <div className="flex flex-wrap gap-2">
                  {product.tags && product.tags.length > 0 ? (
                    product.tags.map((tag: string, index: number) => (
                      <span key={index} className="px-2.5 py-1 bg-black/[0.03] border border-black/5 rounded-lg text-[10px] font-bold text-text-muted/80 uppercase tracking-wider">
                        {tag}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs italic text-text-muted opacity-50 text-[10px]">No tags assigned</span>
                  )}
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-black/[0.01] border border-black/[0.03]">
              <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] mb-4 opacity-70">Description</p>
              <p className="text-text-main/80 text-sm leading-relaxed italic">
                {product.description || "The craftmanship details for this artisanal piece are yet to be updated. This design represents our commitment to minimalist, high-quality footwear."}
              </p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-white p-6 rounded-[2rem] border border-black/[0.05] shadow-sm flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-amber-100 text-amber-600">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest opacity-60">Status</p>
                <p className="text-sm font-bold text-text-main">{product.stock > 0 ? 'Available' : 'Out of Stock'}</p>
              </div>
            </div>
            <div className="glass-white p-6 rounded-[2rem] border border-black/[0.05] shadow-sm flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-blue-100 text-blue-600">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest opacity-60">Sales</p>
                <p className="text-sm font-bold text-text-main">Community Pick</p>
              </div>
            </div>
          </div>
          
          <Link 
            href="/products" 
            className="group w-full flex items-center justify-center gap-2 py-5 bg-text-main text-white rounded-2xl font-bold hover:bg-brand-primary transition-all shadow-xl"
          >
            View More Products
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}

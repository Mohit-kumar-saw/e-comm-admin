'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Loader2,
  Package,
  Eye
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface Product {
  _id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  image: string;
  isFeatured: boolean;
}

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/products');
      setProducts(response.data.products);
    } catch (error) {
      console.error('Failed to fetch products', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter(p => p._id !== id));
    } catch (error) {
      alert('Failed to delete product');
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-light tracking-tight">Products</h1>
          <p className="text-text-muted mt-1">Manage your storefront catalog and inventory.</p>
        </div>
        <Link
          href="/products/add"
          className="flex items-center gap-2 bg-brand-primary hover:bg-accent text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-glow self-start md:self-auto"
        >
          <Plus className="w-5 h-5" />
          NEW PRODUCT
        </Link>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted transition-colors group-focus-within:text-brand-primary" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-black/[0.08] text-text-main pl-12 pr-4 py-3 rounded-2xl outline-none focus:border-brand-primary/50 transition-all shadow-sm"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="appearance-none bg-white border border-black/[0.08] text-text-main pl-12 pr-10 py-3 rounded-2xl outline-none focus:border-brand-primary/50 transition-all cursor-pointer shadow-sm"
          >
            <option value="all">All Categories</option>
            <option value="sneakers">Sneakers</option>
            <option value="brogues">Brogues</option>
            <option value="loafers">Loafers</option>
            <option value="mules">Mules</option>
          </select>
        </div>
      </div>

      {/* Product Table / Grid */}
      <div className="glass-white rounded-3xl border border-black/[0.05] shadow-lg overflow-hidden">
        {loading ? (
          <div className="h-96 flex flex-col items-center justify-center gap-4">
            <Loader2 className="w-10 h-10 text-brand-primary animate-spin" />
            <p className="text-text-muted">Loading catalog...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="h-96 flex flex-col items-center justify-center gap-4">
            <Package className="w-16 h-16 text-black/10" />
            <p className="text-text-muted italic">No products found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-black/[0.05] bg-black/[0.01]">
                  <th className="px-6 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Product</th>
                  <th className="px-6 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Category</th>
                  <th className="px-6 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Price</th>
                  <th className="px-6 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Stock</th>
                  <th className="px-6 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Status</th>
                  <th className="px-6 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05]">
                {filteredProducts.map((product) => (
                  <tr
                    key={product._id}
                    onClick={() => router.push(`/products/${product._id}`)}
                    className="group hover:bg-black/[0.01] transition-all cursor-pointer"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl border border-black/5 overflow-hidden bg-black/[0.02] shrink-0 shadow-inner">
                          <img
                            src={product.image.startsWith('http') ? product.image : `https://e-comm-backend-tnab.onrender.com${product.image}`}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <span className="font-medium text-text-main group-hover:text-brand-primary transition-colors">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-black/[0.03] border border-black/5 text-text-muted uppercase tracking-widest">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-5 font-semibold text-text-main">₹{product.price.toLocaleString()}</td>
                    <td className="px-6 py-5">
                      <span className={cn(
                        "text-sm font-medium",
                        product.stock < 10 ? 'text-red-500' : 'text-text-main'
                      )}>
                        {product.stock} units
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      {product.stock > 0 ? (
                        <div className="flex items-center gap-2 text-emerald-600 text-[10px] font-bold uppercase tracking-wider">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>In Stock</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-red-500 text-[10px] font-bold uppercase tracking-wider">
                          <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                          <span>Sold Out</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-5 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/products/${product._id}`}
                          className="p-2.5 bg-white border border-black/[0.05] text-text-muted hover:text-brand-primary hover:border-brand-primary/30 rounded-xl transition-all shadow-sm"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/products/${product._id}/edit`}
                          className="p-2.5 bg-white border border-black/[0.05] text-text-muted hover:text-brand-primary hover:border-brand-primary/30 rounded-xl transition-all shadow-sm"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="p-2.5 bg-white border border-black/[0.05] text-text-muted hover:text-red-600 hover:border-red-200 rounded-xl transition-all shadow-sm"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

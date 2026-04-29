'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { 
  ArrowLeft, 
  Upload, 
  X, 
  Loader2, 
  Save, 
  Image as ImageIcon,
  Check
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function AddProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'sneakers',
    stock: '',
    description: '',
    isFeatured: false,
    gender: 'unisex',
    tags: '',
    image: null as File | null
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, image: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('price', formData.price);
      data.append('category', formData.category);
      data.append('stock', formData.stock);
      data.append('description', formData.description);
      data.append('isFeatured', String(formData.isFeatured));
      data.append('gender', formData.gender);
      data.append('tags', formData.tags);
      if (formData.image) {
        data.append('image', formData.image);
      }

      await api.post('/products', data);
      router.push('/products');
    } catch (error: any) {
      alert(error.message || 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 fade-in px-4">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link 
          href="/products"
          className="p-3 bg-white border border-black/[0.05] rounded-2xl text-text-muted hover:text-text-main transition-all shadow-sm"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div>
          <h1 className="text-3xl font-light tracking-tight text-text-main">Add New Product</h1>
          <p className="text-text-muted mt-1">Create a new unique piece for your collection.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-white p-8 rounded-[2rem] border border-black/[0.05] shadow-lg space-y-6">
            <h3 className="text-xl font-medium mb-4 flex items-center gap-2 text-text-main">
              <span className="w-1.5 h-6 bg-brand-primary rounded-full"></span>
              Core Information
            </h3>
            
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Product Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Jaipur Jutti Loafers"
                className="w-full bg-white border border-black/[0.08] text-text-main p-4 rounded-2xl outline-none focus:border-brand-primary/50 transition-all font-medium shadow-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Price (₹)</label>
                <input
                  type="number"
                  required
                  value={formData.price}
                  onChange={e => setFormData({ ...formData, price: e.target.value })}
                  placeholder="0.00"
                  className="w-full bg-white border border-black/[0.08] text-text-main p-4 rounded-2xl outline-none focus:border-brand-primary/50 transition-all font-medium shadow-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Stock Quantity</label>
                <input
                  type="number"
                  required
                  value={formData.stock}
                  onChange={e => setFormData({ ...formData, stock: e.target.value })}
                  placeholder="0"
                  className="w-full bg-white border border-black/[0.08] text-text-main p-4 rounded-2xl outline-none focus:border-brand-primary/50 transition-all font-medium shadow-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Description</label>
              <textarea
                rows={5}
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the artisanal craftsmanship behind this piece..."
                className="w-full bg-white border border-black/[0.08] text-text-main p-4 rounded-2xl outline-none focus:border-brand-primary/50 transition-all shadow-sm"
              ></textarea>
            </div>
          </div>
          
          <div className="flex items-center justify-end gap-4 pt-4">
            <Link href="/products" className="px-8 py-4 rounded-2xl font-bold text-text-muted hover:text-brand-primary transition-all">
              Discard Changes
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 bg-brand-primary hover:bg-accent text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-md disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
              PUBLISH PRODUCT
            </button>
          </div>
        </div>

        {/* Categories and Image */}
        <div className="space-y-8">
          {/* Media Section */}
          <div className="glass-white p-8 rounded-[2rem] border border-black/[0.05] shadow-lg space-y-6">
            <h3 className="text-xl font-medium mb-4 flex items-center gap-2 text-text-main">
              <span className="w-1.5 h-6 bg-brand-primary rounded-full"></span>
              Product Media
            </h3>
            
            <div className="relative group">
              {imagePreview ? (
                <div className="relative aspect-square rounded-2xl overflow-hidden border border-black/5 group shadow-inner">
                  <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                    <button 
                      type="button" 
                      onClick={() => { setImagePreview(null); setFormData({...formData, image: null}); }}
                      className="p-3 bg-red-500 rounded-full text-white hover:scale-110 transition-transform shadow-lg"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center aspect-square border-2 border-dashed border-black/10 rounded-2xl bg-black/[0.01] hover:bg-brand-primary/[0.02] hover:border-brand-primary/30 transition-all cursor-pointer group shadow-sm">
                  <div className="p-4 rounded-full bg-black/[0.02] group-hover:bg-brand-primary/10 transition-all">
                    <Upload className="w-8 h-8 text-text-muted group-hover:text-brand-primary transition-all" />
                  </div>
                  <p className="mt-4 font-medium text-text-muted group-hover:text-text-main transition-colors">Click to upload image</p>
                  <p className="text-[10px] text-text-muted mt-2 uppercase tracking-widest font-bold opacity-50">PNG, JPG up to 10MB</p>
                  <input type="file" required accept="image/*" className="hidden" onChange={handleImageChange} />
                </label>
              )}
            </div>
          </div>

          {/* Categorization */}
          <div className="glass-white p-8 rounded-[2rem] border border-black/[0.05] shadow-lg space-y-6">
            <h3 className="text-xl font-medium mb-4 flex items-center gap-2 text-text-main">
              <span className="w-1.5 h-6 bg-brand-primary rounded-full"></span>
              Classification
            </h3>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Category</label>
              <select
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-white border border-black/[0.08] text-text-main p-4 rounded-2xl outline-none focus:border-brand-primary/50 transition-all appearance-none cursor-pointer shadow-sm"
              >
                <option value="sneakers">Sneakers</option>
                <option value="brogues">Brogues</option>
                <option value="loafers">Loafers</option>
                <option value="mules">Mules</option>
                <option value="men">Men</option>
                <option value="women">Women</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Gender</label>
              <select
                value={formData.gender}
                onChange={e => setFormData({ ...formData, gender: e.target.value })}
                className="w-full bg-white border border-black/[0.08] text-text-main p-4 rounded-2xl outline-none focus:border-brand-primary/50 transition-all appearance-none cursor-pointer shadow-sm"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="unisex">Unisex</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Tags (comma separated)</label>
              <input
                type="text"
                value={formData.tags}
                onChange={e => setFormData({ ...formData, tags: e.target.value })}
                placeholder="e.g., leather, handpainted, luxury"
                className="w-full bg-white border border-black/[0.08] text-text-main p-4 rounded-2xl outline-none focus:border-brand-primary/50 transition-all font-medium shadow-sm"
              />
            </div>

            <div className="pt-4">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className={cn(
                  "w-6 h-6 rounded-lg border flex items-center justify-center transition-all shadow-sm",
                  formData.isFeatured ? 'bg-brand-primary border-brand-primary' : 'border-black/10 bg-white hover:border-brand-primary/40'
                )}>
                  {formData.isFeatured && <Check className="w-4 h-4 text-white font-bold" />}
                </div>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={formData.isFeatured}
                  onChange={e => setFormData({ ...formData, isFeatured: e.target.checked })}
                />
                <span className="font-medium text-text-muted group-hover:text-text-main transition-colors">Mark as Featured Product</span>
              </label>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

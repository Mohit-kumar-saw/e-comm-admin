'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Lock, Mail, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login({ email, password });
    } catch (err: any) {
      setError(err.message || 'Failed to login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[url('https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2012&auto=format&fit=crop')] bg-cover bg-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      <div className="relative w-full max-w-lg fade-in px-4">
        <div className="glass-dark p-10 rounded-[2.5rem] shadow-premium border border-white/10">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-light tracking-[0.25em] text-brand-primary mb-3">
              Rangeela
            </h1>
            <div className="flex items-center justify-center gap-4 mb-1">
              <div className="h-px w-8 bg-brand-primary/30"></div>
              <p className="text-text-muted text-xs tracking-[0.3em] uppercase">
                Admin Portal
              </p>
              <div className="h-px w-8 bg-brand-primary/30"></div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-4 rounded-2xl text-center backdrop-blur-md">
                {error}
              </div>
            )}

            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary/70 ml-2">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-white/5 border border-white/5 transition-all group-focus-within:border-brand-primary/30 group-focus-within:bg-brand-primary/5">
                  <Mail className="w-4 h-4 text-text-muted group-focus-within:text-brand-primary transition-colors" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-black/80 pl-16 pr-6 py-5 rounded-[1.25rem] outline-none focus:border-brand-primary/40 focus:bg-white/[0.08] transition-all placeholder:text-black/20"
                  placeholder="admin@gmail.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary/70 ml-2">
                Password
              </label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-white/5 border border-white/5 transition-all group-focus-within:border-brand-primary/30 group-focus-within:bg-brand-primary/5">
                  <Lock className="w-4 h-4 text-text-muted group-focus-within:text-brand-primary transition-colors" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-black/80 pl-16 pr-6 py-5 rounded-[1.25rem] outline-none focus:border-brand-primary/40 focus:bg-white/[0.08] transition-all placeholder:text-black/20"
                  placeholder="password123"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="relative w-full bg-brand-primary hover:bg-accent text-white font-bold py-5 rounded-[1.25rem] shadow-glow transition-all active:scale-[0.98] flex items-center justify-center gap-3 group disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative z-10 tracking-[0.15em]">
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  'SIGN IN'
                )}
              </span>
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-white/5 text-center">
            <p className="text-text-muted text-[10px] tracking-[0.2em] uppercase opacity-60">
              Handcrafted with Precision for Global Artisans
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

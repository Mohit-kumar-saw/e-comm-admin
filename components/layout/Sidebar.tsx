'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  Settings,
  LogOut,
  ChevronRight,
  Package,
  Tag
} from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Orders', href: '/orders', icon: ShoppingBag },
  { name: 'Products', href: '/products', icon: Package },
  { name: 'Coupons', href: '/coupons', icon: Tag },
  { name: 'Customers', href: '/customers', icon: Users },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();

  return (
    <aside className="w-72 bg-bg-card border-r border-white/5 h-screen sticky top-0 flex flex-col p-6 overflow-hidden">
      {/* Brand */}
      <div className="mb-12 px-2">
        <h1 className="text-2xl font-black tracking-[0.2em] text-brand-primary">
          Rangeela
        </h1>
        <p className="text-[10px] text-text-muted tracking-[0.3em] uppercase mt-1 font-bold">
          Artisan Admin
        </p>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 space-y-3">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center justify-between p-4 rounded-xl transition-all duration-300",
                isActive
                  ? "bg-brand-primary text-white shadow-xl hover:scale-[1.02]"
                  : "text-text-muted hover:text-white hover:bg-white/5"
              )}
            >
              <div className="flex items-center gap-4">
                <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "group-hover:text-brand-primary")} />
                <span className="font-bold tracking-widest text-[11px] uppercase">{item.name}</span>
              </div>
              {isActive && <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer / User */}
      <div className="mt-auto pt-6 border-t border-white/5">
        <div className="p-4 rounded-xl mb-4 bg-white/5 border border-white/5">
          <p className="text-[10px] font-black tracking-widest text-text-muted uppercase mb-1">Session</p>
          <p className="font-bold text-xs truncate text-white uppercase">{user?.name || 'Administrator'}</p>
        </div>

        <button
          onClick={logout}
          className="w-full flex items-center gap-4 p-4 text-text-muted hover:text-brand-primary hover:bg-brand-primary/5 rounded-xl transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-bold tracking-widest text-[11px] uppercase">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}

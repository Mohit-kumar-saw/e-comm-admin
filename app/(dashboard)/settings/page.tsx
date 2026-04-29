'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import {
  User,
  Store,
  ShieldCheck,
  Bell,
  Mail,
  Phone,
  Globe,
  CreditCard,
  Save,
  Loader2,
  ChevronRight,
  Package
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [saving, setSaving] = useState(false);

  // Mock form state
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    storeName: 'Rangeela Artisanal',
    currency: 'INR (₹)',
    supportEmail: 'support@Rangeela.in',
    notifications: true
  });

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      alert('Settings saved successfully!');
    }, 1500);
  };

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'store', name: 'Store Details', icon: Store },
    { id: 'security', name: 'Security', icon: ShieldCheck },
    { id: 'notifications', name: 'Notifications', icon: Bell },
  ];

  return (
    <div className="space-y-8 fade-in px-4 pb-20">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-light tracking-tight text-text-main">Settings</h1>
        <p className="text-text-muted mt-1 uppercase tracking-widest text-[10px] font-bold opacity-60">Manage your account and shop preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-300 group",
                activeTab === tab.id
                  ? "bg-brand-primary text-white shadow-xl shadow-brand-primary/20 scale-[1.02]"
                  : "bg-white border border-black/[0.05] text-text-muted hover:text-text-main hover:border-brand-primary/30 shadow-sm"
              )}
            >
              <div className="flex items-center gap-3">
                <tab.icon className="w-5 h-5" />
                <span className="font-semibold text-sm tracking-wide">{tab.name}</span>
              </div>
              <ChevronRight className={cn("w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity", activeTab === tab.id && "opacity-100")} />
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3 space-y-8">
          <div className="glass-white p-10 rounded-[2.5rem] border border-black/[0.05] shadow-lg">
            {activeTab === 'profile' && (
              <div className="space-y-8">
                <div className="flex items-center gap-6 mb-10 pb-8 border-b border-black/[0.05]">
                  <div className="w-24 h-24 rounded-[2rem] bg-brand-primary/10 border-2 border-brand-primary/20 flex items-center justify-center text-3xl font-bold text-brand-primary shadow-inner">
                    {formData.name[0]?.toUpperCase() || 'A'}
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-text-main">Personal Information</h3>
                    <p className="text-sm text-text-muted mt-1">Update your personal account details</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1 flex items-center gap-2">
                      <User className="w-3 h-3" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-black/[0.02] border border-black/[0.08] text-text-main px-5 py-4 rounded-2xl outline-none focus:border-brand-primary/40 focus:bg-white transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1 flex items-center gap-2">
                      <Mail className="w-3 h-3" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-black/[0.02] border border-black/[0.08] text-text-main px-5 py-4 rounded-2xl outline-none focus:border-brand-primary/40 focus:bg-white transition-all font-medium"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'store' && (
              <div className="space-y-8">
                <div className="flex items-center gap-4 mb-10 pb-6 border-b border-black/[0.05]">
                  <Store className="w-6 h-6 text-brand-primary" />
                  <h3 className="text-xl font-medium text-text-main">Store Management</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1 flex items-center gap-2">
                      <Globe className="w-3 h-3" />
                      Store Public Name
                    </label>
                    <input
                      type="text"
                      value={formData.storeName}
                      onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                      className="w-full bg-black/[0.02] border border-black/[0.08] text-text-main px-5 py-4 rounded-2xl outline-none focus:border-brand-primary/40 focus:bg-white transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1 flex items-center gap-2">
                      <CreditCard className="w-3 h-3" />
                      Base Currency
                    </label>
                    <select
                      value={formData.currency}
                      onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                      className="w-full bg-black/[0.02] border border-black/[0.08] text-text-main px-5 py-4 rounded-2xl outline-none focus:border-brand-primary/40 focus:bg-white transition-all font-medium appearance-none"
                    >
                      <option>INR (₹)</option>
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                    </select>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1 flex items-center gap-2">
                      <Phone className="w-3 h-3" />
                      Customer Support Email
                    </label>
                    <input
                      type="email"
                      value={formData.supportEmail}
                      onChange={(e) => setFormData({ ...formData, supportEmail: e.target.value })}
                      className="w-full bg-black/[0.02] border border-black/[0.08] text-text-main px-5 py-4 rounded-2xl outline-none focus:border-brand-primary/40 focus:bg-white transition-all font-medium"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-8">
                <div className="flex items-center gap-4 mb-10 pb-6 border-b border-black/[0.05]">
                  <ShieldCheck className="w-6 h-6 text-brand-primary" />
                  <h3 className="text-xl font-medium text-text-main">Authentication & Security</h3>
                </div>

                <div className="space-y-6">
                  <div className="p-6 rounded-[2rem] bg-amber-50 border border-amber-100 flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-white text-amber-600 shadow-sm">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-amber-800 text-sm">Update Password Regularly</p>
                      <p className="text-amber-700/70 text-xs mt-1 leading-relaxed">Keep your admin account secure by updating your credentials every 90 days. Avoid using reused passwords.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 max-w-md">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Current Password</label>
                      <input type="password" placeholder="••••••••" className="w-full bg-black/[0.02] border border-black/[0.08] text-text-main px-5 py-4 rounded-2xl outline-none focus:border-brand-primary/40 focus:bg-white transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">New Password</label>
                      <input type="password" placeholder="••••••••" className="w-full bg-black/[0.02] border border-black/[0.08] text-text-main px-5 py-4 rounded-2xl outline-none focus:border-brand-primary/40 focus:bg-white transition-all" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-8">
                <div className="flex items-center gap-4 mb-10 pb-6 border-b border-black/[0.05]">
                  <Bell className="w-6 h-6 text-brand-primary" />
                  <h3 className="text-xl font-medium text-text-main">Notification Preferences</h3>
                </div>

                <div className="space-y-4">
                  {[
                    { title: 'Email Notifications', desc: 'Receive daily sales summaries and order alerts via email.', icon: Mail },
                    { title: 'Browser Alerts', desc: 'Show desktop notifications for new artisanal orders.', icon: Globe },
                    { title: 'Status Updates', desc: 'Get notified when a delivery status changes.', icon: Package }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-6 rounded-3xl bg-black/[0.01] border border-black/[0.03] hover:bg-black/[0.02] transition-colors group">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-white border border-black/[0.05] text-text-muted group-hover:text-brand-primary transition-colors">
                          <item.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-text-main text-sm">{item.title}</p>
                          <p className="text-text-muted text-xs mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                      <div className="w-12 h-6 bg-brand-primary/20 rounded-full relative cursor-pointer">
                        <div className="absolute right-1 top-1 w-4 h-4 bg-brand-primary rounded-full shadow-lg"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-12 pt-8 border-t border-black/[0.05] flex justify-end">
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 bg-brand-primary hover:bg-accent text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-brand-primary/20 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Save className="w-5 h-5" />
                )}
                <span>SAVE CHANGES</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

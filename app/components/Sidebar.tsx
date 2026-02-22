'use client';

import { History, CreditCard, Settings, HelpCircle, LogOut, User, FileMusic, Home } from 'lucide-react';

interface SidebarProps {
  activeItem?: string;
  onItemClick?: (item: string) => void;
  userName?: string;
  userPlan?: string;
}

const MENU_ITEMS = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'history', label: 'Riwayat Konversi', icon: History },
  { id: 'files', label: 'File Saya', icon: FileMusic },
  { id: 'subscription', label: 'Langganan', icon: CreditCard },
  { id: 'settings', label: 'Pengaturan', icon: Settings },
  { id: 'help', label: 'Bantuan', icon: HelpCircle },
];

export default function Sidebar({
  activeItem = 'history',
  onItemClick,
  userName = 'User',
  userPlan = 'Free',
}: SidebarProps) {
  const initials = userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <aside className="w-64 flex-shrink-0">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sticky top-28">
        {/* User Profile */}
        <div className="flex items-center gap-3 mb-8 pb-6 border-b border-slate-100">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-slate-900 text-sm truncate">{userName}</h3>
            <span className={`
              inline-flex text-xs font-medium px-2 py-0.5 rounded-full
              ${userPlan === 'Premium' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}
            `}>
              {userPlan}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-1">
          {MENU_ITEMS.map((item) => {
            const isActive = item.id === activeItem;
            const Icon = item.icon;
            
            return (
              <button
                key={item.id}
                onClick={() => onItemClick?.(item.id)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
                  font-medium text-sm transition-all duration-200
                  ${isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }
                `}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="mt-6 pt-6 border-t border-slate-100">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-600 hover:bg-red-50 font-medium text-sm transition-all duration-200">
            <LogOut size={18} />
            Keluar
          </button>
        </div>
      </div>
    </aside>
  );
}

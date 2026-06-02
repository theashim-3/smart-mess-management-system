"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import {
  CalendarCheck,
  ChartNoAxesCombined,
  ChefHat,
  LayoutDashboard,
  MessagesSquare,
  Settings,
  ShoppingBasket,
  Users,
  Utensils,
  Wallet,
} from 'lucide-react';

const primaryLinks = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/bazar', label: 'Bazar', icon: ShoppingBasket },
  { href: '/dashboard/meals', label: 'Meals', icon: Utensils },
  { href: '/dashboard/billing', label: 'Billing', icon: Wallet },
  { href: '/dashboard/duty', label: 'Duty Roster', icon: CalendarCheck },
  { href: '/dashboard/chat', label: 'Messages', icon: MessagesSquare },
];

const managementLinks = [
  { href: '/dashboard/reports', label: 'Reports', icon: ChartNoAxesCombined, roles: ['admin', 'manager'] },
  { href: '/dashboard/users', label: 'Users & Roles', icon: Users, roles: ['admin', 'manager'] },
  { href: '/dashboard/settings', label: 'System Settings', icon: Settings, roles: ['admin'] },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, hasRole } = useAuth();

  const isActive = (path: string) => pathname === path;

  const linkClasses = (path: string) => `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold transition-colors ${
    isActive(path) 
      ? 'bg-[#f4d35e] text-[#08110f] shadow-sm' 
      : 'text-white/[0.66] hover:bg-white/[0.08] hover:text-white'
  }`;

  return (
    <aside className="hidden w-72 shrink-0 border-r border-white/[0.08] bg-[#08110f] text-white md:block">
      <div className="h-full flex flex-col">
        <div className="h-20 flex items-center gap-3 px-6 border-b border-white/[0.08]">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#f4d35e] text-[#08110f]">
            <ChefHat className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-lg font-black tracking-[0.16em]">SMMS</h1>
            <p className="text-xs font-semibold text-white/[0.46]">Mess command center</p>
          </div>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {primaryLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className={linkClasses(item.href)}>
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
          
          {hasRole(['admin', 'manager']) && (
            <div className="pt-4 mt-4 border-t border-white/[0.08]">
              <p className="px-3 text-xs font-black text-white/[0.36] uppercase tracking-[0.18em] mb-2">
                Management
              </p>
              {managementLinks
                .filter((item) => hasRole(item.roles as ('admin' | 'manager' | 'member')[]))
                .map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link key={item.href} href={item.href} className={linkClasses(item.href)}>
                      <Icon className="h-4 w-4 shrink-0" />
                      {item.label}
                    </Link>
                  );
                })}
            </div>
          )}
        </nav>

        {user && (
          <div className="p-4 border-t border-white/[0.08]">
            <div className="flex items-center">
              <div className="h-10 w-10 rounded-lg bg-white/[0.1] flex items-center justify-center text-[#f4d35e] font-black">
                {user.name.charAt(0)}
              </div>
              <div className="ml-3">
                <p className="text-sm font-black text-white">{user.name}</p>
                <p className="text-xs text-white/[0.46] capitalize">{user.role}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

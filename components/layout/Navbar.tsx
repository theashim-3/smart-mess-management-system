"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Bell, ChevronDown, CircleUser, LogOut, Search, Settings } from 'lucide-react';

const titleMap: Record<string, string> = {
  '/dashboard': 'Overview',
  '/dashboard/bazar': 'Bazar Management',
  '/dashboard/meals': 'Meal System',
  '/dashboard/billing': 'Billing',
  '/dashboard/duty': 'Duty Roster',
  '/dashboard/chat': 'Messages',
  '/dashboard/reports': 'Reports',
  '/dashboard/users': 'Users & Roles',
  '/dashboard/settings': 'Settings',
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className="h-20 shrink-0 border-b border-[#e6dfcf] bg-[#fbf8ef]/90 px-5 backdrop-blur md:px-8">
      <div className="flex h-full items-center justify-between gap-5">
        <div className="min-w-0">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[#16796f]">Dashboard</p>
          <h2 className="truncate text-2xl font-black text-[#101817]">
            {titleMap[pathname] ?? 'Workspace'}
          </h2>
        </div>

        <div className="hidden h-11 w-full max-w-sm items-center rounded-lg border border-[#ded7c2] bg-white px-4 lg:flex">
          <Search className="h-4 w-4 shrink-0 text-[#7b827f]" />
          <input
            type="search"
            placeholder="Search members, meals, bazar"
            className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm font-semibold text-[#101817] outline-none placeholder:text-[#9aa19d]"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Notifications"
            className="grid h-11 w-11 place-items-center rounded-lg border border-[#ded7c2] bg-white text-[#59605d] transition hover:border-[#16796f] hover:text-[#16796f]"
          >
            <Bell className="h-5 w-5" />
          </button>

          <div className="relative group">
            <button
              type="button"
              className="flex h-11 items-center gap-3 rounded-lg border border-[#ded7c2] bg-white px-3 text-left transition hover:border-[#16796f]"
            >
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-[#08110f] text-sm font-black text-[#f4d35e]">
                {user ? user.name.charAt(0) : <CircleUser className="h-4 w-4" />}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-black text-[#101817]">{user ? user.name : 'Guest'}</p>
                <p className="text-xs font-semibold capitalize text-[#7b827f]">{user ? user.role : 'visitor'}</p>
              </div>
              <ChevronDown className="hidden h-4 w-4 text-[#7b827f] sm:block" />
            </button>

            <div className="invisible absolute right-0 z-50 mt-2 w-56 rounded-lg border border-[#ded7c2] bg-white p-2 opacity-0 shadow-[0_18px_55px_rgba(20,24,23,0.14)] transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <div className="border-b border-[#eee7d8] px-3 py-3">
                <p className="font-black text-[#101817]">{user?.name}</p>
                <p className="text-xs font-semibold capitalize text-[#7b827f]">{user?.role}</p>
              </div>
              <Link href="/dashboard/settings" className="mt-2 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-[#59605d] hover:bg-[#f7f1df] hover:text-[#101817]">
                <Settings className="h-4 w-4" />
                Profile Settings
              </Link>
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-bold text-[#b8462f] hover:bg-[#fff0ea]"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

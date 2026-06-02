"use client";

import React from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';
import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';
import { ArrowLeft, ChefHat, Hourglass } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoading, isPending } = useAuth();

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#f7f1df]">
        <div className="grid place-items-center gap-4">
          <div className="grid h-14 w-14 place-items-center rounded-lg bg-[#08110f] text-[#f4d35e]">
            <ChefHat className="h-7 w-7 animate-pulse" />
          </div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-[#16796f]">Loading dashboard</p>
        </div>
      </div>
    );
  }

  if (isPending) {
    return (
      <div className="relative min-h-screen bg-[#f7f1df] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="mesh-grid absolute inset-0 opacity-20" />
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="relative bg-white/[0.9] py-8 px-4 shadow-[0_24px_80px_rgba(50,43,29,0.14)] rounded-lg border border-[#ded7c2] sm:px-10 text-center">
            <div className="w-16 h-16 bg-[#fff4c7] text-[#9a7200] rounded-lg flex items-center justify-center mx-auto mb-4">
              <Hourglass className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-black text-[#101817] mb-2">Account Pending Approval</h2>
            <p className="text-[#59605d] mb-6">
              Your account has been created and is waiting for admin approval. You will gain access once an admin verifies your request.
            </p>
            <Link href="/" className="inline-flex items-center gap-2 text-[#16796f] hover:text-[#0f5f57] font-black">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#f7f1df]">
      <Sidebar />

      <div className="flex flex-col flex-1 w-full overflow-hidden">
        <Navbar />
        
        <main className="flex-1 overflow-y-auto bg-[#f7f1df] p-5 md:p-8">
          <div className="container mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

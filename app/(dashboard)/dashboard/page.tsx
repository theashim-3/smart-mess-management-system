"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  ChartNoAxesCombined,
  ChefHat,
  Receipt,
  ShoppingBasket,
  Users,
  Utensils,
  Wallet,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

type IconComponent = ComponentType<{ className?: string }>;

type MetricCardProps = {
  title: string;
  value: string;
  detail: string;
  icon: IconComponent;
  accent: string;
};

const metrics = [
  {
    title: "Total expenses",
    value: "Tk 45,000",
    detail: "June running cost",
    icon: Wallet,
    accent: "bg-[#fff4c7] text-[#9a7200]",
  },
  {
    title: "Total meals",
    value: "1,250",
    detail: "Across all members",
    icon: Utensils,
    accent: "bg-[#e6fbf5] text-[#16796f]",
  },
  {
    title: "Meal rate",
    value: "Tk 36.00",
    detail: "Per meal",
    icon: ChartNoAxesCombined,
    accent: "bg-[#eaf2ff] text-[#2d62b8]",
  },
];

const recentBazar = [
  { date: "02 June 2026", item: "Rice, Fish, Vegetables", amount: "Tk 1,500" },
  { date: "01 June 2026", item: "Oil, Egg, Onion", amount: "Tk 1,300" },
  { date: "31 May 2026", item: "Chicken, Dal, Spices", amount: "Tk 1,100" },
];

function MetricCard({ title, value, detail, icon: Icon, accent }: MetricCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-lg border border-[#e2dbc9] bg-white p-5 shadow-sm"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.14em] text-[#7b827f]">{title}</p>
          <p className="mt-3 text-3xl font-black text-[#101817]">{value}</p>
          <p className="mt-2 text-sm font-semibold text-[#66706b]">{detail}</p>
        </div>
        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-lg ${accent}`}>
          <Icon className="h-6 w-6" />
        </span>
      </div>
    </motion.div>
  );
}

export default function DashboardOverview() {
  const { user } = useAuth();

  if (!user) return null;

  const roleMetric =
    user.role === "member"
      ? {
          title: "My estimated bill",
          value: "Tk 2,160",
          detail: "Projected this month",
          icon: Receipt,
          accent: "bg-[#fff0ea] text-[#b8462f]",
        }
      : {
          title: "Active members",
          value: "42",
          detail: "Approved accounts",
          icon: Users,
          accent: "bg-[#f0edff] text-[#5d4abd]",
        };

  return (
    <div className="space-y-7">
      <section className="rounded-lg border border-[#e2dbc9] bg-[#08110f] p-6 text-white shadow-[0_18px_55px_rgba(8,17,15,0.18)] md:p-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.42fr] lg:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-[#57d5c1]">
              {user.role} workspace
            </p>
            <h1 className="mt-3 text-4xl font-black leading-tight md:text-5xl">
              Welcome back, {user.name}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-white/[0.72]">
              Here is the operational snapshot for meals, bazar spending, member balances, and duty movement this month.
            </p>
          </div>

          {user.role !== "member" && (
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/dashboard/bazar"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#f4d35e] px-5 text-sm font-black text-[#08110f] transition hover:-translate-y-0.5 hover:bg-[#ffe082]"
              >
                <ShoppingBasket className="h-4 w-4" />
                Add Bazar
              </Link>
              <button className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/[0.16] bg-white/[0.08] px-5 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-white/[0.14]">
                <BadgeCheck className="h-4 w-4 text-[#57d5c1]" />
                Finalize Day
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {[...metrics, roleMetric].map((metric) => (
          <MetricCard key={metric.title} {...metric} />
        ))}
      </section>

      <section className="grid grid-cols-1 gap-7 lg:grid-cols-[1fr_0.42fr]">
        <div className="rounded-lg border border-[#e2dbc9] bg-white shadow-sm">
          <div className="flex items-center justify-between gap-4 border-b border-[#eee7d8] px-6 py-5">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#16796f]">Recent</p>
              <h2 className="mt-1 text-xl font-black text-[#101817]">Bazar Entries</h2>
            </div>
            <Link href="/dashboard/bazar" className="inline-flex items-center gap-2 text-sm font-black text-[#16796f] hover:text-[#0f5f57]">
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="divide-y divide-[#eee7d8]">
            {recentBazar.map((entry) => (
              <div key={entry.date} className="grid gap-4 px-6 py-5 sm:grid-cols-[1fr_auto] sm:items-center">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#e6fbf5] text-[#16796f]">
                    <ShoppingBasket className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-black text-[#101817]">{entry.date}</p>
                    <p className="mt-1 text-sm font-semibold text-[#66706b]">{entry.item}</p>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-lg font-black text-[#101817]">{entry.amount}</p>
                  <span className="mt-1 inline-flex items-center gap-1 rounded-lg bg-[#ecfff5] px-2.5 py-1 text-xs font-black text-[#16796f]">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Verified
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-7">
          <div className="rounded-lg border border-[#e2dbc9] bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#b8462f]">02 June 2026</p>
                <h2 className="mt-1 text-xl font-black text-[#101817]">Today&apos;s Menu</h2>
              </div>
              <ChefHat className="h-8 w-8 text-[#b8462f]" />
            </div>
            <div className="mt-5 space-y-3">
              {[
                ["Day Meal", "Rice, Dal, Egg Curry"],
                ["Night Meal", "Rice, Beef, Vegetables"],
              ].map(([label, menu]) => (
                <div key={label} className="rounded-lg border border-[#eee7d8] bg-[#fbf8ef] p-4">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-[#7b827f]">{label}</p>
                  <p className="mt-2 font-black text-[#101817]">{menu}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#e2dbc9] bg-white p-6 shadow-sm">
            <h2 className="text-xl font-black text-[#101817]">Quick Actions</h2>
            <div className="mt-5 space-y-3">
              <Link
                href="/dashboard/meals"
                className="flex items-center gap-3 rounded-lg border border-[#eee7d8] px-4 py-3 font-black text-[#59605d] transition hover:border-[#16796f] hover:text-[#101817]"
              >
                <Utensils className="h-5 w-5 text-[#16796f]" />
                Update My Meals
              </Link>
              <Link
                href="/dashboard/duty"
                className="flex items-center gap-3 rounded-lg border border-[#eee7d8] px-4 py-3 font-black text-[#59605d] transition hover:border-[#16796f] hover:text-[#101817]"
              >
                <CalendarCheck className="h-5 w-5 text-[#16796f]" />
                Check Duty Roster
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

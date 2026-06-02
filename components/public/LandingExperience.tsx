"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  ChartNoAxesCombined,
  ChefHat,
  PanelRight,
  Receipt,
  ShieldCheck,
  Sparkles,
  Utensils,
  Wallet,
} from "lucide-react";
import MessThreeScene from "./MessThreeScene";

gsap.registerPlugin(useGSAP);

const featureCards = [
  {
    title: "Meal ledger",
    text: "Day and night meals stay cleanly logged with member-wise totals.",
    icon: Utensils,
    accent: "text-teal-300",
  },
  {
    title: "Bazar control",
    text: "Daily shopping, receipts, and spending totals remain transparent.",
    icon: Receipt,
    accent: "text-amber-300",
  },
  {
    title: "Auto billing",
    text: "Meal rate, due amount, and settlement status calculate from one source.",
    icon: Wallet,
    accent: "text-[#ff9d83]",
  },
  {
    title: "Duty roster",
    text: "Manager, cook, and bazar duty schedules stay visible for everyone.",
    icon: CalendarDays,
    accent: "text-sky-300",
  },
];

const metrics = [
  ["Meal rate", "Tk 72.40"],
  ["Bazar today", "Tk 4,850"],
  ["Pending dues", "06"],
];

export default function LandingExperience() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".gsap-line",
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 1.2, ease: "power3.out", stagger: 0.12 },
      );
      gsap.to(".gsap-float", {
        y: -10,
        duration: 2.8,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: 0.18,
      });
    },
    { scope: rootRef },
  );

  return (
    <main ref={rootRef} className="min-h-screen bg-[#08110f] text-white">
      <section className="relative min-h-[92svh] overflow-hidden">
        <div className="mesh-grid absolute inset-0 opacity-55" />
        <MessThreeScene />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,17,15,0.97)_0%,rgba(8,17,15,0.82)_42%,rgba(8,17,15,0.36)_100%)]" />

        <nav className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#f4d35e] text-[#09110f] shadow-[0_10px_35px_rgba(244,211,94,0.28)]">
              <ChefHat className="h-5 w-5" />
            </span>
            <span className="text-lg font-black tracking-[0.16em] text-white">SMMS</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="rounded-lg px-4 py-2 text-sm font-semibold text-white/[0.82] transition hover:bg-white/10 hover:text-white"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-[#f4d35e] px-4 py-2 text-sm font-extrabold text-[#09110f] shadow-[0_14px_45px_rgba(244,211,94,0.28)] transition hover:-translate-y-0.5 hover:bg-[#ffe082]"
            >
              Request Access
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </nav>

        <div className="relative z-10 mx-auto grid min-h-[calc(92svh-80px)] w-full max-w-7xl items-center gap-12 px-5 pb-14 pt-6 sm:px-8 lg:grid-cols-[1fr_0.78fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.08] px-3 py-2 text-sm font-semibold text-teal-100 backdrop-blur">
              <Sparkles className="h-4 w-4 text-[#f4d35e]" />
              Mess operations, finally organized
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              Smart Mess Management System
            </h1>
            <div className="gsap-line my-7 h-px w-full max-w-xl bg-gradient-to-r from-[#f4d35e] via-[#57d5c1] to-transparent" />
            <p className="max-w-2xl text-lg leading-8 text-white/[0.78] sm:text-xl">
              Meal count, bazar cost, duty roster, member dues, and notices stay in one polished dashboard built for real hostel and shared-living mess teams.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-lg bg-white px-6 text-base font-extrabold text-[#09110f] shadow-[0_18px_55px_rgba(255,255,255,0.18)] transition hover:-translate-y-0.5 hover:bg-[#f4d35e]"
              >
                Start Approval Flow
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/login"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-lg border border-white/[0.15] bg-white/[0.08] px-6 text-base font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/[0.14]"
              >
                Open Dashboard
                <PanelRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
              {metrics.map(([label, value]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/[0.08] p-4 backdrop-blur">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/[0.45]">{label}</p>
                  <p className="mt-2 text-2xl font-black text-white">{value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="gsap-float hidden lg:block"
          >
            <div className="rounded-lg border border-white/[0.12] bg-[#111c1a]/[0.72] p-5 shadow-[0_24px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-200">Live mess room</p>
                  <h2 className="mt-1 text-2xl font-black">Garden House</h2>
                </div>
                <BadgeCheck className="h-7 w-7 text-[#f4d35e]" />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  ["Breakfast", "28 meals", "bg-teal-300"],
                  ["Dinner", "31 meals", "bg-[#f4d35e]"],
                  ["Paid", "22 users", "bg-sky-300"],
                  ["Due", "06 users", "bg-[#ff7a59]"],
                ].map(([title, value, color]) => (
                  <div key={title} className="rounded-lg bg-white/[0.07] p-4">
                    <span className={`mb-4 block h-1.5 w-10 rounded-full ${color}`} />
                    <p className="text-sm text-white/[0.58]">{title}</p>
                    <p className="mt-1 text-xl font-black">{value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-lg bg-[#f7f1df] p-4 text-[#121817]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-[#68736e]">Monthly balance</p>
                    <p className="mt-1 text-3xl font-black">Tk 18,420</p>
                  </div>
                  <ChartNoAxesCombined className="h-9 w-9 text-[#16796f]" />
                </div>
                <div className="mt-4 flex h-20 items-end gap-2">
                  {[38, 62, 44, 76, 58, 86, 71, 94].map((height, index) => (
                    <span
                      key={height + index}
                      className="flex-1 rounded-t bg-[#16796f]"
                      style={{ height: `${height}%`, opacity: 0.45 + index * 0.06 }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#f7f1df] px-5 py-16 text-[#111817] sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.75fr_1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-[#16796f]">Operational clarity</p>
            <h2 className="mt-3 max-w-xl text-4xl font-black leading-tight sm:text-5xl">
              Built for the messy parts of mess life.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {featureCards.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.article
                  key={feature.title}
                  whileHover={{ y: -6 }}
                  className="rounded-lg border border-[#d8cfb8] bg-white p-5 shadow-sm"
                >
                  <Icon className={`h-7 w-7 ${feature.accent}`} />
                  <h3 className="mt-5 text-xl font-black">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#59605d]">{feature.text}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 text-[#111817] sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            [ShieldCheck, "Role based approval", "Admin and manager access paths stay separated from member actions."],
            [Activity, "Real-time discipline", "Every total has a clear source so disputes are easier to settle."],
            [ChefHat, "Bangladesh mess ready", "Phone-first auth, bazar language, and daily meal culture are baked in."],
          ].map(([Icon, title, text]) => {
            const TypedIcon = Icon as typeof ShieldCheck;
            return (
              <div key={title as string} className="rounded-lg border border-[#e7e2d5] p-6">
                <TypedIcon className="h-8 w-8 text-[#ff7a59]" />
                <h3 className="mt-5 text-xl font-black">{title as string}</h3>
                <p className="mt-3 leading-7 text-[#59605d]">{text as string}</p>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="bg-[#08110f] px-5 py-8 text-white/[0.58] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-bold text-white">SMMS</p>
          <p>Smart Mess Management System. Designed for transparent shared living.</p>
        </div>
      </footer>
    </main>
  );
}

"use client";

import { ReactNode, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BadgeCheck, ChefHat, ShieldCheck, Sparkles, Utensils } from "lucide-react";

gsap.registerPlugin(useGSAP);

type AuthShellProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  switchText: string;
  switchHref: string;
  switchLabel: string;
  children: ReactNode;
};

export default function AuthShell({
  eyebrow,
  title,
  subtitle,
  switchText,
  switchHref,
  switchLabel,
  children,
}: AuthShellProps) {
  const scopeRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".auth-accent",
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 1, ease: "power3.out", stagger: 0.1 },
      );
      gsap.to(".auth-float", {
        y: -8,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: scopeRef },
  );

  return (
    <main ref={scopeRef} className="relative min-h-screen overflow-hidden bg-[#f7f1df] text-[#101817]">
      <div className="mesh-grid absolute inset-0 opacity-20" />
      <div className="relative z-10 grid min-h-screen lg:grid-cols-[0.92fr_1.08fr]">
        <section className="hidden bg-[#08110f] px-10 py-8 text-white lg:flex lg:flex-col">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#f4d35e] text-[#09110f]">
              <ChefHat className="h-5 w-5" />
            </span>
            <span className="text-lg font-black tracking-[0.16em]">SMMS</span>
          </Link>

          <div className="flex flex-1 items-center">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              className="max-w-xl"
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.08] px-3 py-2 text-sm font-bold text-teal-100">
                <Sparkles className="h-4 w-4 text-[#f4d35e]" />
                Smart approval desk
              </div>
              <h1 className="text-5xl font-black leading-tight">A cleaner gateway for every mess member.</h1>
              <div className="auth-accent my-6 h-px w-full bg-gradient-to-r from-[#f4d35e] via-[#57d5c1] to-transparent" />
              <p className="text-lg leading-8 text-white/70">
                Keep access controlled, member records readable, and manager decisions simple before anyone reaches the dashboard.
              </p>

              <div className="auth-float mt-10 rounded-lg border border-white/[0.12] bg-white/[0.08] p-5 backdrop-blur">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-white/[0.45]">Today</p>
                    <p className="mt-1 text-2xl font-black">31 active meals</p>
                  </div>
                  <BadgeCheck className="h-8 w-8 text-[#f4d35e]" />
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {[
                    [Utensils, "Meals"],
                    [ShieldCheck, "Roles"],
                    [ChefHat, "Duty"],
                  ].map(([Icon, label]) => {
                    const TypedIcon = Icon as typeof Utensils;
                    return (
                      <div key={label as string} className="rounded-lg bg-white/[0.08] p-3">
                        <TypedIcon className="h-5 w-5 text-teal-200" />
                        <p className="mt-3 text-sm font-bold text-white/[0.72]">{label as string}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="flex min-h-screen items-center justify-center px-5 py-8 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="w-full max-w-md"
          >
            <div className="mb-8 flex items-center justify-between lg:hidden">
              <Link href="/" className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#08110f] text-[#f4d35e]">
                  <ChefHat className="h-5 w-5" />
                </span>
                <span className="text-lg font-black tracking-[0.16em]">SMMS</span>
              </Link>
            </div>

            <div className="rounded-lg border border-[#ded7c2] bg-white/[0.88] p-6 shadow-[0_24px_80px_rgba(50,43,29,0.14)] backdrop-blur sm:p-8">
              <p className="text-sm font-black uppercase tracking-[0.22em] text-[#16796f]">{eyebrow}</p>
              <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">{title}</h2>
              <p className="mt-3 leading-7 text-[#59605d]">{subtitle}</p>
              <div className="auth-accent my-6 h-px w-full bg-gradient-to-r from-[#16796f] via-[#f4d35e] to-transparent" />
              {children}
              <p className="mt-7 text-center text-sm font-semibold text-[#59605d]">
                {switchText}{" "}
                <Link href={switchHref} className="font-black text-[#16796f] transition hover:text-[#0f5f57]">
                  {switchLabel}
                </Link>
              </p>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}

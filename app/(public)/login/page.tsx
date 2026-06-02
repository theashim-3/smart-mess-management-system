"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, Phone, ShieldCheck } from "lucide-react";
import AuthShell from "@/components/auth/AuthShell";
import { PasswordField, TextInput } from "@/components/auth/FormFields";
import { useAuth } from "@/hooks/useAuth";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(phone, password);
    router.push("/dashboard");
  };

  return (
    <AuthShell
      eyebrow="Member login"
      title="Welcome back"
      subtitle="Enter your phone number and password to open the mess dashboard."
      switchText="Need manager approval?"
      switchHref="/register"
      switchLabel="Request access"
    >
      <form className="space-y-5" onSubmit={handleLogin}>
        <TextInput
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          label="Phone number"
          icon={Phone}
          placeholder="01700000000"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <PasswordField
          id="password"
          name="password"
          autoComplete="current-password"
          required
          label="Password"
          icon={Lock}
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="flex items-center justify-between gap-4">
          <label className="flex items-center gap-2 text-sm font-bold text-[#59605d]">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              className="h-4 w-4 rounded border-[#c8c0aa] text-[#16796f] focus:ring-[#16796f]"
            />
            Remember me
          </label>
          <a href="#" className="text-sm font-black text-[#16796f] transition hover:text-[#0f5f57]">
            Forgot password?
          </a>
        </div>

        <button
          type="submit"
          className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-lg bg-[#08110f] px-5 text-base font-black text-white shadow-[0_18px_45px_rgba(8,17,15,0.22)] transition hover:-translate-y-0.5 hover:bg-[#13231f] focus:outline-none focus:ring-4 focus:ring-[#16796f]/20"
        >
          <ShieldCheck className="h-5 w-5 text-[#f4d35e]" />
          Sign in
          <ArrowRight className="h-5 w-5" />
        </button>
      </form>
    </AuthShell>
  );
}

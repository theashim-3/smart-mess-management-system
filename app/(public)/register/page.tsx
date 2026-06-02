"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BadgeCheck, House, Lock, Phone, User } from "lucide-react";
import AuthShell from "@/components/auth/AuthShell";
import { PasswordField, TextInput } from "@/components/auth/FormFields";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [messName, setMessName] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.setTimeout(() => router.push("/login"), 900);
  };

  return (
    <AuthShell
      eyebrow="Access request"
      title="Join your mess"
      subtitle="Submit your member details so an admin can approve dashboard access."
      switchText="Already approved?"
      switchHref="/login"
      switchLabel="Sign in"
    >
      <form className="space-y-5" onSubmit={handleRegister}>
        <TextInput
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          label="Full name"
          icon={User}
          placeholder="Ashim Ahmed"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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

        <TextInput
          id="messName"
          name="messName"
          type="text"
          required
          label="Mess name"
          icon={House}
          placeholder="Garden House Mess"
          value={messName}
          onChange={(e) => setMessName(e.target.value)}
        />

        <PasswordField
          id="password"
          name="password"
          autoComplete="new-password"
          required
          label="Password"
          icon={Lock}
          placeholder="Create password"
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {submitted && (
          <div className="flex items-start gap-3 rounded-lg border border-[#b8d8c7] bg-[#ecfff5] p-4 text-sm font-bold text-[#16796f]">
            <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0" />
            Request submitted. Redirecting to login.
          </div>
        )}

        <button
          type="submit"
          disabled={submitted}
          className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-lg bg-[#08110f] px-5 text-base font-black text-white shadow-[0_18px_45px_rgba(8,17,15,0.22)] transition hover:-translate-y-0.5 hover:bg-[#13231f] focus:outline-none focus:ring-4 focus:ring-[#16796f]/20 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <BadgeCheck className="h-5 w-5 text-[#f4d35e]" />
          Submit request
          <ArrowRight className="h-5 w-5" />
        </button>
      </form>
    </AuthShell>
  );
}

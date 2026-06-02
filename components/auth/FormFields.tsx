"use client";

import type { ComponentType, InputHTMLAttributes } from "react";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

type IconComponent = ComponentType<{ className?: string }>;

type TextInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  id: string;
  label: string;
  icon: IconComponent;
};

export function TextInput({ id, label, icon: Icon, ...props }: TextInputProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-extrabold text-[#14201d]">
        {label}
      </label>
      <div className="mt-2 flex h-13 items-center rounded-lg border border-[#d9d5c8] bg-white px-4 shadow-sm transition focus-within:border-[#16796f] focus-within:ring-4 focus-within:ring-[#16796f]/10">
        <Icon className="h-5 w-5 shrink-0 text-[#75807c]" />
        <input
          id={id}
          className="h-full min-w-0 flex-1 bg-transparent px-3 text-base font-semibold text-[#101817] outline-none placeholder:text-[#9ca39f]"
          {...props}
        />
      </div>
    </div>
  );
}

type PasswordFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "type"> & {
  id: string;
  label: string;
  icon: IconComponent;
};

export function PasswordField({ id, label, icon: Icon, ...props }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const ToggleIcon = visible ? EyeOff : Eye;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-extrabold text-[#14201d]">
        {label}
      </label>
      <div className="mt-2 flex h-13 items-center rounded-lg border border-[#d9d5c8] bg-white px-4 shadow-sm transition focus-within:border-[#16796f] focus-within:ring-4 focus-within:ring-[#16796f]/10">
        <Icon className="h-5 w-5 shrink-0 text-[#75807c]" />
        <input
          id={id}
          type={visible ? "text" : "password"}
          className="h-full min-w-0 flex-1 bg-transparent px-3 text-base font-semibold text-[#101817] outline-none placeholder:text-[#9ca39f]"
          {...props}
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((current) => !current)}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-[#59605d] transition hover:bg-[#f0ead9] hover:text-[#101817]"
        >
          <ToggleIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

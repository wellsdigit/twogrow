"use client";

import type { ChangeEvent } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type FormFieldProps = {
  label: string;
  name: string;
  type?: "text" | "email" | "password";
  placeholder?: string;
  value?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
};

export function FormField({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
}: FormFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="h-11 rounded-lg border border-[#cbd5e1] bg-[#e8eef8] text-neutral-900 placeholder:text-neutral-500 shadow-none focus-visible:ring-0 focus-visible:border-[#94a9c9]"
      />
    </div>
  );
}

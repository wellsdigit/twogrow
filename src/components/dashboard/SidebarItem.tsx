"use client";

import Link from "next/link";
import { type ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";

interface SidebarItemProps {
  href: string;
  icon: ReactNode;
  label: string;
  active?: boolean;
  className?: string;
}

export function SidebarItem({
  href,
  icon,
  label,
  active,
  className = "",
}: SidebarItemProps) {
  const pathname = usePathname();
  const isActive = active ?? pathname === href;

  return (
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all ${
        isActive
          ? "bg-[#F0F5F1] text-[#2A5C3B]"
          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
      } ${className}`}
    >
      <span className={isActive ? "text-[#2A5C3B]" : "text-gray-400"}>
        {icon}
      </span>
      {label}
    </Link>
  );
}

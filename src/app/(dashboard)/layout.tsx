import type { ReactNode } from "react";
import Link from "next/link";
import { SidebarItem } from "@/components/dashboard/SidebarItem";
import {
  Home,
  PhoneCall,
  Leaf,
  CalendarClock,
  TrendingUp,
  Settings,
  Plus,
  Bell,
  MessageSquare,
} from "lucide-react";


export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#F8F9FA] text-gray-900 font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-[#EEEEEE] bg-[#F8F9FA] px-4 py-8 fixed h-full z-20">
        <div className="mb-10 px-4">
          <Link href="/dashboard" className="flex flex-col gap-0.5">
            <div className="flex gap-2 items-center text-[#2A5C3B] font-bold text-xl tracking-tight">
              <Leaf size={24} className="text-[#2A5C3B]" />
              TwoGrow
            </div>
            <span className="text-xs text-gray-500 font-medium ml-1">
              Our Sanctuary
            </span>
          </Link>
        </div>

        <nav className="flex-1 space-y-1">
          <SidebarItem
            href="/dashboard"
            icon={<Home size={20} />}
            label="Home"
            active
          />
          <SidebarItem
            href="/call-log"
            icon={<PhoneCall size={20} />}
            label="Call Log"
          />
          <SidebarItem href="/grow" icon={<Leaf size={20} />} label="Grow" />
          <SidebarItem
            href="/weekly-review"
            icon={<CalendarClock size={20} />}
            label="Weekly Review"
          />
          <SidebarItem
            href="/progress"
            icon={<TrendingUp size={20} />}
            label="Progress"
          />
        </nav>

        <div className="mt-8 pt-6 space-y-4 border-t border-[#EEEEEE]">
          <Link
            href="/log"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#4A7854] px-4 py-3 text-sm font-semibold text-white shadow hover:bg-[#3d6345] transition-colors"
          >
            <Plus size={18} /> Log Connection
          </Link>
          <div className="w-full pt-4 pl-4">
            <SidebarItem
              href="/settings"
              icon={<Settings size={20} />}
              label="Settings"
            />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-dvh w-full relative pb-28 md:pb-8 md:pl-64 bg-white/40">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between px-6 py-5 bg-[#F8F9FA] border-b border-[#EEEEEE] sticky top-0 z-10">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-[#2A5C3B] font-bold text-xl tracking-tight"
          >
            <Leaf size={24} />
            TwoGrow
          </Link>
          <button className="text-gray-500 hover:text-gray-800 transition-colors">
            <Bell size={24} />
          </button>
        </header>

        <div className="flex-1 w-full max-w-5xl mx-auto p-4 md:p-8 lg:p-12">
          {children}
        </div>

        {/* Mobile Bottom Nav */}
        <nav className="md:hidden fixed bottom-6 left-4 right-4 bg-white rounded-2xl py-2 px-4 flex justify-between items-center z-50 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-[#EEEEEE]">
          <MobileNavItem
            href="/dashboard"
            icon={<Home size={22} />}
            label="HOME"
            active
          />
          <MobileNavItem
            href="/call-log"
            icon={<PhoneCall size={22} />}
            label="CALL"
          />
          <MobileNavItem
            href="/grow"
            icon={<TrendingUp size={22} />}
            label="GROW"
          />
          <MobileNavItem
            href="/reviews"
            icon={<MessageSquare size={22} />}
            label="REVIEW"
          />
          <MobileNavItem
            href="/stats"
            icon={<TrendingUp size={22} />}
            label="STATS"
          />
        </nav>
      </main>
    </div>
  );
}

function MobileNavItem({
  href,
  icon,
  label,
  active = false,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex flex-col items-center gap-1 min-w-14 p-2 rounded-xl transition-all ${active ? "text-[#2A5C3B] bg-[#E8F3EB]" : "text-gray-400 hover:text-gray-600"}`}
    >
      {icon}
      <span className="text-[9px] font-bold tracking-wider uppercase">
        {label}
      </span>
    </Link>
  );
}

import { DailyConnectionCard } from "@/components/dashboard/DailyConnectionCard";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { HighlightsCard } from "@/components/dashboard/HighlightsCard";
import { QuickConnectCard } from "@/components/dashboard/QuickConnectCard";
import { StatusCard } from "@/components/dashboard/StatusCard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard | TwoGrow",
  description: "View your connection progress",
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6 md:gap-8 max-w-4xl mx-auto w-full pb-8">
      <DashboardHeader />

      <div className="flex flex-col lg:grid lg:grid-cols-[1fr_320px] gap-6 lg:gap-8">
        {/* Main Content Area - Order 2 on Mobile, Left Column on Desktop */}
        <div className="flex flex-col gap-6 order-2 lg:order-1">
          <DailyConnectionCard />
          <HighlightsCard />
        </div>

        {/* Status / Nudges / Memory - Order 1 on Mobile, Right Column on Desktop */}
        <div className="flex flex-col gap-6 order-1 lg:order-2">
          <StatusCard />
          <QuickConnectCard />

          <div className="hidden lg:block rounded-2xl overflow-hidden relative h-64 lg:h-auto lg:aspect-square group shadow-sm bg-gray-100">
            <img
              src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=2670&auto=format&fit=crop"
              alt="Memory"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent flex items-end p-5 cursor-pointer">
              <span className="text-white text-sm font-medium drop-shadow-md">
                Last Saturday&apos;s memory
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

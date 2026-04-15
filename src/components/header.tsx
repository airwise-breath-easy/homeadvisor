"use client";

import { Bell, Search } from "lucide-react";
import { MobileSidebar } from "./sidebar";
import { Badge } from "@/components/ui/badge";
import { reminders } from "@/lib/data";

export function Header() {
  const activeReminders = reminders.filter((r) => r.status === "active").length;

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between h-14 px-4 lg:px-6">
        <div className="flex items-center gap-3">
          <MobileSidebar />
          <div className="hidden sm:flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-1.5 w-72">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search appliances, contractors, docs..."
              className="bg-transparent text-sm text-gray-600 placeholder:text-gray-400 outline-none w-full"
              readOnly
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 text-gray-500 hover:text-gray-700">
            <Bell className="w-5 h-5" />
            {activeReminders > 0 && (
              <Badge className="absolute -top-0.5 -right-0.5 h-4 min-w-4 flex items-center justify-center p-0 text-[10px] bg-red-500 hover:bg-red-500">
                {activeReminders}
              </Badge>
            )}
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-emerald-700">TC</span>
            </div>
            <span className="hidden sm:inline text-sm font-medium text-gray-700">
              Tom C.
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Home,
  Building2,
  Cpu,
  Wrench,
  Users,
  DollarSign,
  FolderKanban,
  FileText,
  Bell,
  Zap,
  TreePine,
  Package,
  ShieldAlert,
  Bot,
  Sparkles,
  Search,
  X,
  Menu,
} from "lucide-react";
import { useState } from "react";

type NavItem = { label: string; href: string; icon: React.ElementType; comingSoon?: boolean };

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/", icon: Home },
  { label: "Properties", href: "/properties", icon: Building2 },
  { label: "Appliances", href: "/appliances", icon: Cpu },
  { label: "Maintenance", href: "/maintenance", icon: Wrench },
  { label: "Contractors", href: "/contractors", icon: Users },
  { label: "Expenses", href: "/expenses", icon: DollarSign },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Documents", href: "/documents", icon: FileText },
  { label: "Reminders", href: "/reminders", icon: Bell },
  { label: "Utilities", href: "/utilities", icon: Zap },
  { label: "Outdoor", href: "/outdoor", icon: TreePine },
  { label: "Storage", href: "/storage", icon: Package },
  { label: "Emergency", href: "/emergency", icon: ShieldAlert },
];

const aiItems: NavItem[] = [
  { label: "AI Assistant", href: "/ai-assistant", icon: Bot },
  { label: "AI Planner", href: "/ai-planner", icon: Sparkles, comingSoon: true },
  { label: "Smart Match", href: "/smart-match", icon: Search, comingSoon: true },
];

function NavContent({ onItemClick }: { onItemClick?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full">
      <div className="p-6 pb-4">
        <Link href="/" className="flex items-center gap-2" onClick={onItemClick}>
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
            <Home className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900">HomeBase</span>
        </Link>
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          Modules
        </div>
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          const comingSoon = item.comingSoon;
          return (
            <Link
              key={item.href}
              href={comingSoon ? "#" : item.href}
              onClick={(e) => {
                if (comingSoon) e.preventDefault();
                else onItemClick?.();
              }}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-emerald-50 text-emerald-700"
                  : comingSoon
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1">{item.label}</span>
              {comingSoon && (
                <span className="text-[10px] bg-gray-100 text-gray-400 px-1.5 py-0.5 rounded-full">
                  Soon
                </span>
              )}
            </Link>
          );
        })}

        <div className="px-3 py-2 mt-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          AI Intelligence
        </div>
        {aiItems.map((item) => {
          const isActive = pathname === item.href;
          const comingSoon = item.comingSoon;
          return (
            <Link
              key={item.href}
              href={comingSoon ? "#" : item.href}
              onClick={(e) => {
                if (comingSoon) e.preventDefault();
                else onItemClick?.();
              }}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-purple-50 text-purple-700"
                  : comingSoon
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1">{item.label}</span>
              {comingSoon && (
                <span className="text-[10px] bg-gray-100 text-gray-400 px-1.5 py-0.5 rounded-full">
                  Soon
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div className="text-xs text-gray-400 text-center">
          HomeBase v1.1 Demo
        </div>
      </div>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:border-r lg:border-gray-200 bg-white h-screen sticky top-0">
      <NavContent />
    </aside>
  );
}

export function MobileSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
        onClick={() => setOpen(true)}
      >
        <Menu className="w-5 h-5" />
      </button>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-xl z-50">
            <NavContent onItemClick={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}

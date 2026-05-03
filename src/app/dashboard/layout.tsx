import type { Metadata } from "next";
import Link from "next/link";
import {
  LayoutDashboard,
  BookOpen,
  CheckSquare,
  TrendingUp,
  Users,
  ShoppingBag,
  Settings,
} from "lucide-react";

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s | GlowSZ" },
};

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: BookOpen, label: "Trilhas", href: "/dashboard/trails" },
  { icon: CheckSquare, label: "Checklist", href: "/dashboard/checklist" },
  { icon: TrendingUp, label: "Progresso", href: "/dashboard/progress" },
  { icon: Users, label: "Comunidade", href: "/dashboard/community" },
  { icon: ShoppingBag, label: "Loja", href: "/dashboard/store" },
  { icon: Settings, label: "Ajustes", href: "/dashboard/settings" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#080808]">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-60 border-r border-white/5 px-4 py-6 fixed h-full z-30">
        <Link href="/" className="font-syne font-bold text-xl gradient-gold-text mb-8 block">
          GlowSZ
        </Link>
        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/40 hover:text-white/70 hover:bg-white/5 transition-all"
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/planos"
          className="block text-center text-xs font-bold py-2.5 rounded-xl glow-gold mt-4"
          style={{
            background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))",
            color: "#080808",
          }}
        >
          Upgrade → Pro
        </Link>
      </aside>

      {/* Mobile top bar */}
      <header className="md:hidden flex items-center justify-between px-5 py-4 border-b border-white/5 glass sticky top-0 z-30">
        <Link href="/" className="font-syne font-bold text-lg gradient-gold-text">
          GlowSZ
        </Link>
        <Link
          href="/planos"
          className="text-xs font-bold px-3 py-1.5 rounded-full"
          style={{
            background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))",
            color: "#080808",
          }}
        >
          Upgrade
        </Link>
      </header>

      {/* Main content */}
      <div className="md:ml-60">{children}</div>

      {/* Mobile bottom navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 glass border-t border-white/5 flex items-center justify-around px-2 py-2 z-40">
        {NAV_ITEMS.slice(0, 5).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl text-white/30 hover:text-white/60 transition-colors"
          >
            <item.icon className="w-5 h-5" />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}

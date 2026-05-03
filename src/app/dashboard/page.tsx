"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  LayoutDashboard,
  BookOpen,
  CheckSquare,
  TrendingUp,
  Users,
  ShoppingBag,
  Settings,
  Flame,
  Lock,
  ChevronRight,
  Zap,
} from "lucide-react";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard", active: true },
  { icon: BookOpen, label: "Trilhas", href: "/dashboard/trails" },
  { icon: CheckSquare, label: "Checklist", href: "/dashboard/checklist" },
  { icon: TrendingUp, label: "Progresso", href: "/dashboard/progress" },
  { icon: Users, label: "Comunidade", href: "/dashboard/community" },
  { icon: ShoppingBag, label: "Loja", href: "/dashboard/store" },
  { icon: Settings, label: "Ajustes", href: "/dashboard/settings" },
];

const TRAILS = [
  {
    slug: "skincare",
    title: "Skincare",
    emoji: "🧴",
    desc: "Limpeza, ativos e rotina completa",
    lessons: 12,
    completed: 3,
    locked: false,
    color: "from-blue-500/20 to-blue-600/5",
    border: "border-blue-500/20",
  },
  {
    slug: "mewing",
    title: "Mewing",
    emoji: "💪",
    desc: "Iniciante ao avançado",
    lessons: 10,
    completed: 0,
    locked: false,
    color: "from-purple-500/20 to-purple-600/5",
    border: "border-purple-500/20",
  },
  {
    slug: "hydration",
    title: "Hidratação",
    emoji: "💧",
    desc: "Interna + tópica",
    lessons: 8,
    completed: 0,
    locked: false,
    color: "from-cyan-500/20 to-cyan-600/5",
    border: "border-cyan-500/20",
  },
  {
    slug: "elite",
    title: "Trilha Elite",
    emoji: "⚡",
    desc: "Método integrado completo",
    lessons: 20,
    completed: 0,
    locked: true,
    color: "from-gold/20 to-gold/5",
    border: "border-gold/20",
  },
];

const STREAK_CALENDAR = Array.from({ length: 35 }, (_, i) => ({
  day: i,
  done: i < 12 && i !== 4 && i !== 9,
}));

export default function DashboardPage() {
  const [streak] = useState(12);
  const [plan] = useState<"free" | "pro" | "elite">("free");

  const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, delay: i * 0.07 },
    }),
  };

  return (
    <div className="min-h-screen bg-[#080808] flex">
      {/* ── SIDEBAR ─────────────────────────────────────────────────────────── */}
      <aside className="hidden md:flex flex-col w-60 border-r border-white/5 px-4 py-6 fixed h-full">
        <Link href="/" className="font-syne font-bold text-xl gradient-gold-text mb-8 block">
          GlowSZ
        </Link>

        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                item.active
                  ? "text-[#080808]"
                  : "text-white/40 hover:text-white/70 hover:bg-white/5"
              }`}
              style={
                item.active
                  ? {
                      background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))",
                    }
                  : {}
              }
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Plan badge */}
        {plan === "free" && (
          <div className="card-dark p-4 mt-4">
            <p className="text-xs text-white/50 mb-1">Plano atual</p>
            <p className="font-semibold text-sm mb-3">Free</p>
            <Link
              href="/planos"
              className="block text-center text-xs font-bold py-2 rounded-lg glow-gold"
              style={{
                background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))",
                color: "#080808",
              }}
            >
              Upgrade → Pro
            </Link>
          </div>
        )}
      </aside>

      {/* ── MAIN ────────────────────────────────────────────────────────────── */}
      <main className="flex-1 md:ml-60 p-5 sm:p-8 max-w-5xl">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <p className="text-white/40 text-sm">Bem-vindo de volta 👋</p>
            <h1 className="text-2xl font-bold font-syne mt-0.5">Dashboard</h1>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 card-dark rounded-full">
            <Flame className="w-4 h-4" style={{ color: "hsl(42 70% 54%)" }} />
            <span className="font-bold text-sm" style={{ color: "hsl(42 70% 54%)" }}>
              {streak} dias
            </span>
            <span className="text-xs text-white/30">streak</span>
          </div>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Streak atual", value: `${streak}d`, icon: "🔥" },
            { label: "Aulas concluídas", value: "3", icon: "📚" },
            { label: "Hábitos hoje", value: "2/5", icon: "✅" },
            { label: "Fotos enviadas", value: "1", icon: "📸" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={i}
              className="card-dark p-4"
            >
              <p className="text-2xl mb-1">{stat.icon}</p>
              <p className="text-xl font-bold font-syne">{stat.value}</p>
              <p className="text-xs text-white/40">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Streak calendar */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={4}
          className="card-dark p-5 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold font-syne">Consistência</h2>
            <span className="text-xs text-white/30">Últimos 35 dias</span>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {STREAK_CALENDAR.map((d) => (
              <div
                key={d.day}
                className="aspect-square rounded-md transition-all"
                style={{
                  background: d.done
                    ? "hsl(42 70% 54% / 0.6)"
                    : "hsl(0 0% 100% / 0.06)",
                  boxShadow: d.done ? "0 0 6px hsl(42 70% 54% / 0.3)" : "none",
                }}
                title={`Dia ${d.day + 1}: ${d.done ? "Completo ✓" : "Incompleto"}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Trails */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={5}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold font-syne">Suas Trilhas</h2>
            <Link href="/dashboard/trails" className="text-xs text-white/40 hover:text-white/60 flex items-center gap-1">
              Ver todas <ChevronRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {TRAILS.map((trail, i) => (
              <motion.div
                key={trail.slug}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={5 + i}
              >
                <Link
                  href={trail.locked ? "/planos" : `/dashboard/trails/${trail.slug}`}
                  className={`block p-5 rounded-2xl border bg-gradient-to-br transition-all hover:scale-[1.02] ${trail.color} ${trail.border} relative overflow-hidden`}
                >
                  {trail.locked && (
                    <div className="absolute inset-0 bg-[#080808]/60 backdrop-blur-sm flex items-center justify-center rounded-2xl z-10">
                      <div className="text-center">
                        <Lock className="w-5 h-5 mx-auto mb-1 text-white/40" />
                        <p className="text-xs text-white/40 font-medium">Plano Elite</p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{trail.emoji}</span>
                    {trail.locked && (
                      <span
                        className="text-xs font-bold px-2 py-0.5 rounded-full"
                        style={{
                          background: "hsl(42 70% 54% / 0.2)",
                          color: "hsl(42 70% 54%)",
                        }}
                      >
                        Elite
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold font-syne mb-0.5">{trail.title}</h3>
                  <p className="text-xs text-white/50 mb-3">{trail.desc}</p>
                  <div className="flex items-center justify-between text-xs text-white/40 mb-2">
                    <span>{trail.completed}/{trail.lessons} aulas</span>
                    <span>{Math.round((trail.completed / trail.lessons) * 100)}%</span>
                  </div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${(trail.completed / trail.lessons) * 100}%`,
                        background: "linear-gradient(90deg, hsl(42 55% 45%), hsl(42 70% 54%))",
                      }}
                    />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Upgrade CTA for free users */}
        {plan === "free" && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={9}
            className="mt-8 rounded-2xl p-6 relative overflow-hidden border"
            style={{
              background: "linear-gradient(135deg, hsl(42 55% 45% / 0.1), hsl(42 70% 54% / 0.05))",
              borderColor: "hsl(42 70% 54% / 0.2)",
            }}
          >
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4" style={{ color: "hsl(42 70% 54%)" }} />
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "hsl(42 70% 54%)" }}>
                  Desbloqueie tudo
                </span>
              </div>
              <h3 className="font-bold font-syne text-lg mb-1">
                Você está no plano Free
              </h3>
              <p className="text-sm text-white/50 mb-4">
                Desbloqueie todas as trilhas, checklist completo, comunidade e muito mais por apenas R$27/mês.
              </p>
              <Link
                href="/planos"
                className="inline-flex items-center gap-2 font-semibold text-sm px-6 py-2.5 rounded-full glow-gold"
                style={{
                  background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))",
                  color: "#080808",
                }}
              >
                Fazer upgrade para Pro
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </main>

      {/* ── BOTTOM NAV (mobile) ──────────────────────────────────────────────── */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 glass border-t border-white/5 flex items-center justify-around px-2 py-2 z-40">
        {NAV_ITEMS.slice(0, 5).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-colors ${
              item.active ? "text-gold" : "text-white/30 hover:text-white/60"
            }`}
            style={item.active ? { color: "hsl(42 70% 54%)" } : {}}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}

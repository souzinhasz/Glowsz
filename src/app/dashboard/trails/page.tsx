"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, Lock, Play, CheckCircle2 } from "lucide-react";

const TRAILS_DATA = [
  {
    slug: "skincare",
    title: "Skincare",
    emoji: "🧴",
    desc: "Da limpeza básica à rotina completa com ativos",
    requiredPlan: "free",
    color: "from-blue-500/15 to-transparent",
    border: "rgba(59,130,246,0.2)",
    lessons: [
      { id: "l1", title: "Por que cuidar da pele muda tudo", duration: "3 min", done: true },
      { id: "l2", title: "Entendendo seu tipo de pele", duration: "4 min", done: true },
      { id: "l3", title: "A limpeza correta (sem errar)", duration: "5 min", done: true },
      { id: "l4", title: "Tônico: o que é e como usar", duration: "3 min", done: false, locked: true },
      { id: "l5", title: "Hidratante masculino: como escolher", duration: "4 min", done: false, locked: true },
    ],
  },
  {
    slug: "mewing",
    title: "Mewing",
    emoji: "💪",
    desc: "Técnica comprovada de posicionamento lingual para definir mandíbula",
    requiredPlan: "pro",
    color: "from-purple-500/15 to-transparent",
    border: "rgba(168,85,247,0.2)",
    lessons: [
      { id: "m1", title: "O que é mewing e por que funciona", duration: "5 min", done: false },
      { id: "m2", title: "Posicionamento correto da língua", duration: "6 min", done: false },
      { id: "m3", title: "Erros comuns (e como evitar)", duration: "4 min", done: false },
      { id: "m4", title: "Hard mewing vs. soft mewing", duration: "5 min", done: false, locked: true },
      { id: "m5", title: "Protocolo de 30 dias", duration: "7 min", done: false, locked: true },
    ],
  },
  {
    slug: "hydration",
    title: "Hidratação",
    emoji: "💧",
    desc: "Hidratação interna e tópica para pele de outro nível",
    requiredPlan: "pro",
    color: "from-cyan-500/15 to-transparent",
    border: "rgba(6,182,212,0.2)",
    lessons: [
      { id: "h1", title: "Água e pele: a conexão que poucos conhecem", duration: "4 min", done: false },
      { id: "h2", title: "Quanto water você precisa realmente", duration: "3 min", done: false },
      { id: "h3", title: "Hidratantes: ácido hialurônico na prática", duration: "5 min", done: false },
      { id: "h4", title: "Barreiras de hidratação", duration: "4 min", done: false, locked: true },
    ],
  },
  {
    slug: "elite",
    title: "Trilha Elite",
    emoji: "⚡",
    desc: "As três trilhas integradas + mentalidade e corpo",
    requiredPlan: "elite",
    color: "from-amber-500/15 to-transparent",
    border: "rgba(245,158,11,0.2)",
    lessons: [
      { id: "e1", title: "O método GlowSZ completo", duration: "8 min", done: false },
      { id: "e2", title: "Stack integrada: manhã perfeita", duration: "6 min", done: false },
      { id: "e3", title: "Stack integrada: noite perfeita", duration: "6 min", done: false },
    ],
  },
];

const PLAN_LABELS: Record<string, string> = {
  free: "Free",
  pro: "Pro",
  elite: "Elite",
};

export default function TrailsPage() {
  const userPlan = "free"; // TODO: from auth context

  function canAccess(required: string) {
    const order = ["free", "pro", "elite"];
    return order.indexOf(userPlan) >= order.indexOf(required);
  }

  return (
    <div className="min-h-screen bg-[#080808] p-5 sm:p-8 pb-24 md:pb-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold font-syne">Trilhas</h1>
          <p className="text-sm text-white/40 mt-1">
            Conteúdo estruturado do método GlowSZ
          </p>
        </div>

        <div className="space-y-5">
          {TRAILS_DATA.map((trail, i) => {
            const access = canAccess(trail.requiredPlan);
            const completedCount = trail.lessons.filter((l) => l.done).length;
            const progress = (completedCount / trail.lessons.length) * 100;

            return (
              <motion.div
                key={trail.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl border overflow-hidden"
                style={{ borderColor: trail.border }}
              >
                {/* Trail header */}
                <div className={`bg-gradient-to-br ${trail.color} p-5`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{trail.emoji}</span>
                      <div>
                        <h2 className="font-bold font-syne">{trail.title}</h2>
                        <p className="text-xs text-white/50 mt-0.5">{trail.desc}</p>
                      </div>
                    </div>
                    {!access && (
                      <span
                        className="text-xs font-bold px-2 py-1 rounded-full shrink-0"
                        style={{
                          background: "hsl(42 70% 54% / 0.2)",
                          color: "hsl(42 70% 54%)",
                        }}
                      >
                        {PLAN_LABELS[trail.requiredPlan]}
                      </span>
                    )}
                  </div>

                  {access && (
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-white/40 mb-1.5">
                        <span>{completedCount}/{trail.lessons.length} aulas</span>
                        <span>{Math.round(progress)}%</span>
                      </div>
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${progress}%`,
                            background: "linear-gradient(90deg, hsl(42 55% 45%), hsl(42 70% 54%))",
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Lessons list */}
                <div className="divide-y divide-white/5 bg-[#0a0a0a]">
                  {trail.lessons.map((lesson) => {
                    const lessonLocked = !access || lesson.locked;
                    return (
                      <div
                        key={lesson.id}
                        className={`flex items-center gap-3 px-5 py-3.5 transition-colors ${
                          lessonLocked
                            ? "opacity-40 cursor-not-allowed"
                            : "hover:bg-white/3 cursor-pointer"
                        }`}
                      >
                        {lesson.done ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: "hsl(42 70% 54%)" }} />
                        ) : lessonLocked ? (
                          <Lock className="w-4 h-4 shrink-0 text-white/30" />
                        ) : (
                          <Play className="w-4 h-4 shrink-0 text-white/40" />
                        )}
                        <span className={`text-sm flex-1 ${lesson.done ? "line-through text-white/40" : "text-white/80"}`}>
                          {lesson.title}
                        </span>
                        <span className="text-xs text-white/25 shrink-0">{lesson.duration}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Upgrade CTA */}
                {!access && (
                  <div
                    className="px-5 py-4 flex items-center justify-between"
                    style={{ background: "hsl(42 70% 54% / 0.05)", borderTop: `1px solid ${trail.border}` }}
                  >
                    <p className="text-xs text-white/50">
                      Disponível no plano{" "}
                      <span style={{ color: "hsl(42 70% 54%)" }}>
                        {PLAN_LABELS[trail.requiredPlan]}
                      </span>
                    </p>
                    <Link
                      href="/planos"
                      className="flex items-center gap-1 text-xs font-bold"
                      style={{ color: "hsl(42 70% 54%)" }}
                    >
                      Desbloquear <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

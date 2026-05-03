"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, Sun, Moon, Clock, Flame } from "lucide-react";

const HABITS = {
  morning: [
    { id: "m1", label: "Lavar o rosto (limpador suave)", time: "1 min" },
    { id: "m2", label: "Aplicar tônico/essência", time: "1 min" },
    { id: "m3", label: "Hidratante + protetor solar FPS 50", time: "2 min" },
    { id: "m4", label: "Praticar mewing (posição correta da língua)", time: "Sempre" },
  ],
  night: [
    { id: "n1", label: "Dupla limpeza (óleo + espuma)", time: "3 min" },
    { id: "n2", label: "Ativo noturno (retinol/niacinamida)", time: "1 min" },
    { id: "n3", label: "Hidratante noturno", time: "1 min" },
    { id: "n4", label: "Mewing durante o sono", time: "Sempre" },
  ],
  allDay: [
    { id: "d1", label: "Beber 2L+ de água", time: "Todo dia" },
    { id: "d2", label: "Não tocar o rosto", time: "Sempre" },
    { id: "d3", label: "Trocar fronha (a cada 3 dias)", time: "3d" },
    { id: "d4", label: "Proteção solar ao sair", time: "Sempre" },
  ],
};

export default function ChecklistPage() {
  const [checked, setChecked] = useState<Set<string>>(new Set());

  function toggle(id: string) {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const totalHabits = Object.values(HABITS).flat().length;
  const doneCount = checked.size;
  const progress = (doneCount / totalHabits) * 100;
  const allDone = doneCount === totalHabits;

  const SECTIONS = [
    { key: "morning", label: "Manhã", icon: Sun, habits: HABITS.morning, color: "text-amber-400" },
    { key: "night", label: "Noite", icon: Moon, habits: HABITS.night, color: "text-indigo-400" },
    { key: "allDay", label: "Dia todo", icon: Clock, habits: HABITS.allDay, color: "text-emerald-400" },
  ];

  return (
    <div className="min-h-screen bg-[#080808] p-5 sm:p-8 pb-24 md:pb-8">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-6">
          <p className="text-white/40 text-sm">
            {new Date().toLocaleDateString("pt-BR", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </p>
          <h1 className="text-2xl font-bold font-syne mt-0.5">Checklist Diário</h1>
        </div>

        {/* Progress */}
        <div className="card-dark p-5 mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4" style={{ color: "hsl(42 70% 54%)" }} />
              <span className="font-semibold text-sm">
                {doneCount}/{totalHabits} hábitos
              </span>
            </div>
            <span className="text-sm font-bold" style={{ color: "hsl(42 70% 54%)" }}>
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-2 bg-white/8 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, hsl(42 55% 45%), hsl(42 70% 54%))" }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          {allDone && (
            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-center mt-3 font-medium"
              style={{ color: "hsl(42 70% 54%)" }}
            >
              🔥 Dia completo! Seu streak continua!
            </motion.p>
          )}
        </div>

        {/* Habit sections */}
        <div className="space-y-5">
          {SECTIONS.map((section) => (
            <div key={section.key}>
              <div className="flex items-center gap-2 mb-3">
                <section.icon className={`w-4 h-4 ${section.color}`} />
                <h2 className="font-semibold text-sm text-white/80">{section.label}</h2>
                <span className="text-xs text-white/30 ml-auto">
                  {section.habits.filter((h) => checked.has(h.id)).length}/{section.habits.length}
                </span>
              </div>

              <div className="space-y-2">
                {section.habits.map((habit) => {
                  const done = checked.has(habit.id);
                  return (
                    <motion.button
                      key={habit.id}
                      onClick={() => toggle(habit.id)}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full flex items-center gap-3 p-4 rounded-xl border text-left transition-all ${
                        done
                          ? "border-gold/20 bg-gold/5"
                          : "border-white/8 bg-white/3 hover:border-white/15"
                      }`}
                      style={
                        done
                          ? {
                              borderColor: "hsl(42 70% 54% / 0.2)",
                              background: "hsl(42 70% 54% / 0.05)",
                            }
                          : {}
                      }
                    >
                      {done ? (
                        <CheckCircle2
                          className="w-5 h-5 shrink-0"
                          style={{ color: "hsl(42 70% 54%)" }}
                        />
                      ) : (
                        <Circle className="w-5 h-5 shrink-0 text-white/20" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-medium transition-colors ${
                            done ? "line-through text-white/40" : "text-white/80"
                          }`}
                        >
                          {habit.label}
                        </p>
                      </div>
                      <span className="text-xs text-white/25 shrink-0">{habit.time}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

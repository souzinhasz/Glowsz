"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Trophy, Crown, Flame } from "lucide-react";
import Image from "next/image";

const POSTS = [
  {
    id: "p1",
    user: { name: "Gabriel M.", plan: "pro" },
    content: "30 dias de método e já vejo a diferença na textura da pele. Skincare masculino não é frescura! 💪",
    likes: 47,
    comments: 12,
    time: "2h",
    type: "text",
  },
  {
    id: "p2",
    user: { name: "Lucas R.", plan: "elite" },
    content: "Semana 3 de mewing — mandíbula ficando mais definida. Quem tiver dúvida de posição, me chama!",
    likes: 83,
    comments: 24,
    time: "5h",
    type: "text",
    badge: "🔥 45 dias de streak",
  },
  {
    id: "p3",
    user: { name: "Pedro A.", plan: "elite" },
    content: "A IA analisou minha pele e gerou uma rotina personalizada. Nunca tinha pensado em usar ácido glicólico, mas funcionou demais.",
    likes: 61,
    comments: 18,
    time: "1d",
    type: "text",
  },
];

const RANKING = [
  { pos: 1, name: "Lucas R.", streak: 45, plan: "elite" },
  { pos: 2, name: "Pedro A.", streak: 38, plan: "elite" },
  { pos: 3, name: "Gabriel M.", streak: 30, plan: "pro" },
  { pos: 4, name: "Mateus S.", streak: 21, plan: "pro" },
  { pos: 5, name: "João P.", streak: 14, plan: "free" },
];

const PLAN_COLORS: Record<string, string> = {
  free: "text-white/30",
  pro: "text-blue-400",
  elite: "text-amber-400",
};

export default function CommunityPage() {
  const [tab, setTab] = useState<"feed" | "ranking">("feed");
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  function toggleLike(id: string) {
    setLikedPosts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-[#080808] p-5 sm:p-8 pb-24 md:pb-8">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold font-syne">Comunidade</h1>
          <p className="text-sm text-white/40 mt-1">Resultados, dúvidas e conquistas</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl bg-white/5 mb-6">
          {(["feed", "ranking"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                tab === t ? "text-[#080808]" : "text-white/40 hover:text-white/60"
              }`}
              style={
                tab === t
                  ? { background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))" }
                  : {}
              }
            >
              {t === "feed" ? "Feed" : "Ranking"}
            </button>
          ))}
        </div>

        {tab === "feed" ? (
          <div className="space-y-4">
            {/* New post input */}
            <div className="card-dark p-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold">
                V
              </div>
              <input
                type="text"
                placeholder="Compartilhe seu progresso..."
                className="flex-1 bg-transparent text-sm text-white/60 placeholder-white/25 outline-none"
              />
              <button
                className="text-xs font-bold px-3 py-1.5 rounded-lg"
                style={{
                  background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))",
                  color: "#080808",
                }}
              >
                Postar
              </button>
            </div>

            {POSTS.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="card-dark p-5"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold shrink-0">
                    {post.user.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold">{post.user.name}</p>
                      <span className={`text-xs font-medium capitalize ${PLAN_COLORS[post.user.plan]}`}>
                        {post.user.plan === "elite" && <Crown className="inline w-3 h-3 mr-0.5" />}
                        {post.user.plan}
                      </span>
                    </div>
                    <p className="text-xs text-white/30">{post.time}</p>
                  </div>
                </div>

                {post.badge && (
                  <div
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full mb-3"
                    style={{
                      background: "hsl(42 70% 54% / 0.15)",
                      color: "hsl(42 70% 54%)",
                    }}
                  >
                    <Flame className="w-3 h-3" />
                    {post.badge}
                  </div>
                )}

                <p className="text-sm text-white/75 leading-relaxed mb-4">{post.content}</p>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-1.5 text-sm transition-colors ${
                      likedPosts.has(post.id) ? "" : "text-white/30 hover:text-white/60"
                    }`}
                    style={likedPosts.has(post.id) ? { color: "hsl(42 70% 54%)" } : {}}
                  >
                    <Heart
                      className="w-4 h-4"
                      fill={likedPosts.has(post.id) ? "currentColor" : "none"}
                    />
                    <span>{post.likes + (likedPosts.has(post.id) ? 1 : 0)}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-sm text-white/30 hover:text-white/60 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments}</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-5">
              <Trophy className="w-4 h-4" style={{ color: "hsl(42 70% 54%)" }} />
              <p className="text-sm text-white/50">Ranking semanal de consistência</p>
            </div>

            <div className="space-y-3">
              {RANKING.map((user, i) => (
                <motion.div
                  key={user.pos}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                    user.pos === 1
                      ? "border-amber-500/30 bg-amber-500/5"
                      : "border-white/8 bg-white/3"
                  }`}
                  style={
                    user.pos === 1
                      ? { borderColor: "hsl(42 70% 54% / 0.3)", background: "hsl(42 70% 54% / 0.05)" }
                      : {}
                  }
                >
                  <span
                    className={`text-sm font-bold w-5 text-center ${
                      user.pos === 1
                        ? ""
                        : user.pos === 2
                        ? "text-white/50"
                        : "text-white/30"
                    }`}
                    style={user.pos === 1 ? { color: "hsl(42 70% 54%)" } : {}}
                  >
                    {user.pos === 1 ? "🥇" : user.pos === 2 ? "🥈" : user.pos === 3 ? "🥉" : user.pos}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold">
                    {user.name[0]}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{user.name}</p>
                    <p className={`text-xs ${PLAN_COLORS[user.plan]}`}>{user.plan}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-bold" style={{ color: "hsl(42 70% 54%)" }}>
                    <Flame className="w-3.5 h-3.5" />
                    {user.streak}d
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

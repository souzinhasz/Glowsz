"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Zap, Users, Brain, TrendingUp, Check, Star, ChevronRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const PLANS = [
  {
    name: "Free",
    price: "Grátis",
    period: "",
    description: "Para começar a explorar o método",
    features: [
      "3 primeiras aulas desbloqueadas",
      "Quiz de diagnóstico de pele",
      "Checklist diário básico",
    ],
    cta: "Começar grátis",
    href: "/auth/signup",
    highlight: false,
  },
  {
    name: "Pro",
    price: "R$27",
    period: "/mês",
    description: "Método completo para a sua transformação",
    features: [
      "Trilhas completas (Skincare + Mewing + Hidratação)",
      "Checklist diário + Streak tracker",
      "Upload de fotos de progresso",
      "Acesso à comunidade GlowSZ",
      "Ranking semanal de consistência",
      "Loja de produtos recomendados",
    ],
    cta: "Assinar Pro",
    href: "/auth/signup?plan=pro",
    highlight: true,
  },
  {
    name: "Elite",
    price: "R$67",
    period: "/mês",
    description: "IA personalizada para resultados acelerados",
    features: [
      "Tudo do Pro",
      "Chat com IA treinada no método GlowSZ",
      "Análise de pele por foto (IA)",
      "Plano semanal gerado por IA",
      "Consultoria personalizada de rotina",
      "Suporte prioritário",
    ],
    cta: "Assinar Elite",
    href: "/auth/signup?plan=elite",
    highlight: false,
  },
];

const TESTIMONIALS = [
  {
    name: "Gabriel M.",
    age: 22,
    result: "3 meses de método",
    text: "Nunca imaginei que consistência em 10 minutos por dia ia mudar tanto meu rosto. O mewing já deu resultados visíveis.",
    stars: 5,
  },
  {
    name: "Lucas R.",
    age: 25,
    result: "45 dias de streak",
    text: "A trilha de skincare me ensinou mais do que qualquer vídeo do YouTube. Processo simples, resultados reais.",
    stars: 5,
  },
  {
    name: "Pedro A.",
    age: 19,
    result: "Plano Elite",
    text: "A IA analisou minha foto e gerou uma rotina exata pro meu tipo de pele. Isso não existe em nenhum outro lugar.",
    stars: 5,
  },
];

const FEATURES = [
  {
    icon: Zap,
    title: "Trilhas Estruturadas",
    desc: "Skincare, Mewing, Hidratação e o método Elite integrado — progressão inteligente e desbloqueio por conclusão.",
  },
  {
    icon: TrendingUp,
    title: "Tracker de Progresso",
    desc: "Checklist diário, streak, calendário de consistência e fotos comparativas lado a lado.",
  },
  {
    icon: Users,
    title: "Comunidade Ativa",
    desc: "Feed de antes/depois, conquistas, ranking semanal e lives mensais com o Souza.",
  },
  {
    icon: Brain,
    title: "IA Personalizada",
    desc: "Chat treinado no método GlowSZ, análise de pele por foto e plano semanal gerado pelo seu perfil.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#080808] text-white overflow-x-hidden">
      {/* ── NAV ─────────────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-4 glass border-b border-white/5">
        <span className="font-syne font-bold text-xl tracking-tight gradient-gold-text">
          GlowSZ
        </span>
        <div className="flex items-center gap-3">
          <Link
            href="/auth/login"
            className="text-sm text-white/60 hover:text-white transition-colors px-3 py-1.5"
          >
            Entrar
          </Link>
          <Link
            href="/auth/signup"
            className="text-sm font-semibold bg-gold text-[#080808] px-4 py-1.5 rounded-full hover:opacity-90 transition-opacity"
            style={{ backgroundColor: "hsl(42 70% 54%)" }}
          >
            Começar grátis
          </Link>
        </div>
      </nav>

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
        {/* Background glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl"
            style={{ background: "radial-gradient(circle, hsl(42 70% 54%), transparent 70%)" }}
          />
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-4xl mx-auto"
        >
          <motion.div variants={fadeUp} custom={0}>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold px-3 py-1 rounded-full border border-gold/30 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              Método de Transformação Facial
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            custom={1}
            className="text-5xl sm:text-6xl md:text-7xl font-bold font-syne leading-[1.05] mb-6"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            Transforme seu rosto.{" "}
            <span className="gradient-gold-text">Com método.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            O único SaaS de transformação facial masculina no Brasil com trilhas
            estruturadas, tracker de progresso, comunidade e IA personalizada.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={3}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/auth/signup"
              className="group flex items-center gap-2 font-semibold px-8 py-4 rounded-full transition-all glow-gold"
              style={{ background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))", color: "#080808" }}
            >
              Começar grátis agora
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#planos"
              className="flex items-center gap-2 text-white/70 hover:text-white transition-colors font-medium"
            >
              Ver planos
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.p variants={fadeUp} custom={4} className="mt-6 text-sm text-white/30">
            Sem cartão de crédito • Acesso imediato • Cancele quando quiser
          </motion.p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        >
          <div className="w-px h-8 bg-gradient-to-b from-transparent to-gold/50" />
          <div className="w-1.5 h-1.5 rounded-full bg-gold/50" />
        </motion.div>
      </section>

      {/* ── FEATURES ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl sm:text-4xl font-bold font-syne mb-4"
            >
              Tudo que você precisa para{" "}
              <span className="gradient-gold-text">evoluir de verdade</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-white/50 max-w-xl mx-auto">
              Não é mais um curso. É uma plataforma completa de acompanhamento e evolução.
            </motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                custom={i}
                className="card-dark p-6 hover:border-gold/20 transition-colors group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 group-hover:glow-gold transition-all"
                  style={{ background: "hsl(42 70% 54% / 0.15)" }}
                >
                  <f.icon className="w-5 h-5 text-gold" style={{ color: "hsl(42 70% 54%)" }} />
                </div>
                <h3 className="font-semibold font-syne mb-2">{f.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF ────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-[#0a0a0a]">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-2xl sm:text-3xl font-bold font-syne text-center mb-12"
          >
            Resultados reais de quem{" "}
            <span className="gradient-gold-text">já está no método</span>
          </motion.h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="card-raised p-6"
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.stars }).map((_, s) => (
                    <Star
                      key={s}
                      className="w-3.5 h-3.5 fill-current"
                      style={{ color: "hsl(42 70% 54%)" }}
                    />
                  ))}
                </div>
                <p className="text-sm text-white/70 leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-white/40">{t.age} anos</p>
                  </div>
                  <span
                    className="text-xs font-medium px-2 py-1 rounded-full"
                    style={{
                      background: "hsl(42 70% 54% / 0.15)",
                      color: "hsl(42 70% 54%)",
                    }}
                  >
                    {t.result}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ─────────────────────────────────────────────────────────── */}
      <section id="planos" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl sm:text-4xl font-bold font-syne mb-4"
            >
              Escolha seu plano
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-white/50">
              Comece grátis e evolua quando quiser.
            </motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-5">
            {PLANS.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className={`relative rounded-2xl p-6 border transition-all ${
                  plan.highlight
                    ? "border-gold/40 bg-gradient-to-b from-gold/5 to-transparent"
                    : "border-white/8 bg-[#0d0d0d]"
                }`}
                style={
                  plan.highlight
                    ? { borderColor: "hsl(42 70% 54% / 0.4)" }
                    : { borderColor: "hsl(0 0% 100% / 0.08)" }
                }
              >
                {plan.highlight && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-3 py-1 rounded-full"
                    style={{
                      background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))",
                      color: "#080808",
                    }}
                  >
                    MAIS POPULAR
                  </div>
                )}

                <div className="mb-6">
                  <p className="text-sm text-white/50 font-medium mb-1">{plan.name}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold font-syne">{plan.price}</span>
                    <span className="text-white/40 text-sm">{plan.period}</span>
                  </div>
                  <p className="text-xs text-white/40 mt-1">{plan.description}</p>
                </div>

                <ul className="space-y-2.5 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-white/70">
                      <Check
                        className="w-4 h-4 mt-0.5 shrink-0"
                        style={{ color: "hsl(42 70% 54%)" }}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.href}
                  className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition-all ${
                    plan.highlight
                      ? "glow-gold"
                      : "border border-white/10 hover:border-white/20"
                  }`}
                  style={
                    plan.highlight
                      ? {
                          background:
                            "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))",
                          color: "#080808",
                        }
                      : {}
                  }
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ───────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <motion.h2
            variants={fadeUp}
            custom={0}
            className="text-3xl sm:text-4xl font-bold font-syne mb-4"
          >
            Sua transformação começa{" "}
            <span className="gradient-gold-text">agora</span>
          </motion.h2>
          <motion.p variants={fadeUp} custom={1} className="text-white/50 mb-8">
            Junte-se a centenas de homens que já estão no método GlowSZ.
          </motion.p>
          <motion.div variants={fadeUp} custom={2}>
            <Link
              href="/auth/signup"
              className="inline-flex items-center gap-2 font-bold px-10 py-4 rounded-full text-lg glow-gold transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))",
                color: "#080808",
              }}
            >
              Criar conta grátis
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────────── */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <span className="font-syne font-bold text-base gradient-gold-text">GlowSZ</span>
          <p>© 2025 GlowSZ. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <Link href="/privacidade" className="hover:text-white/60 transition-colors">
              Privacidade
            </Link>
            <Link href="/termos" className="hover:text-white/60 transition-colors">
              Termos
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

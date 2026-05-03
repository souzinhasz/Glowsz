"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, Zap, Crown, ArrowRight } from "lucide-react";

const PLANS = [
  {
    id: "free",
    name: "Free",
    price: "Grátis",
    period: "",
    tagline: "Para explorar o método",
    features: [
      "Primeiras 3 aulas de Skincare",
      "Quiz de diagnóstico de pele",
      "Checklist diário básico",
      "Acesso ao app",
    ],
    notIncluded: [
      "Trilhas Mewing e Hidratação",
      "Comunidade",
      "Tracker de progresso",
      "Upload de fotos",
    ],
    cta: "Plano atual",
    current: true,
    href: "#",
    icon: null,
  },
  {
    id: "pro",
    name: "Pro",
    price: "R$27",
    period: "/mês",
    tagline: "Método completo",
    highlight: true,
    features: [
      "Trilhas completas (Skincare + Mewing + Hidratação)",
      "Checklist diário + streak tracker",
      "Calendário de consistência",
      "Upload de fotos de progresso",
      "Comparativo antes/depois",
      "Comunidade GlowSZ",
      "Ranking semanal",
      "Loja de produtos recomendados",
      "Suporte via comunidade",
    ],
    cta: "Assinar Pro",
    href: "https://kiwify.com.br/glowsz-pro",
    icon: Zap,
  },
  {
    id: "elite",
    name: "Elite",
    price: "R$67",
    period: "/mês",
    tagline: "IA personalizada",
    features: [
      "Tudo do Pro",
      "Chat com IA treinada no método GlowSZ",
      "Análise de pele por foto (Claude Vision)",
      "Plano semanal gerado por IA",
      "Sugestão de produtos por perfil",
      "Respostas sobre ingredientes e técnicas",
      "Trilha Elite integrada",
      "Suporte prioritário",
    ],
    cta: "Assinar Elite",
    href: "https://kiwify.com.br/glowsz-elite",
    icon: Crown,
  },
];

const FAQ = [
  {
    q: "Posso cancelar quando quiser?",
    a: "Sim. Sem fidelidade. Você cancela a qualquer momento pelo painel e não é cobrado no próximo ciclo.",
  },
  {
    q: "Como funciona o plano Free?",
    a: "Você tem acesso às 3 primeiras aulas de Skincare, ao quiz de diagnóstico e ao checklist básico. Sem cartão de crédito.",
  },
  {
    q: "O pagamento é seguro?",
    a: "Sim. Pagamento processado pela Kiwify com SSL. Aceitamos cartão de crédito, PIX e boleto.",
  },
  {
    q: "A IA Elite é personalizada para mim?",
    a: "Sim. O chat usa seu perfil (tipo de pele, objetivo, respostas do quiz) para gerar respostas e planos específicos para você.",
  },
];

export default function PlanosPage() {
  return (
    <div className="min-h-screen bg-[#080808] px-4 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold font-syne mb-3">Escolha seu plano</h1>
          <p className="text-white/50">Comece grátis. Evolua quando estiver pronto.</p>
        </motion.div>

        {/* Plans grid */}
        <div className="grid sm:grid-cols-3 gap-5 mb-16">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl p-6 border flex flex-col ${
                plan.highlight ? "" : "bg-[#0d0d0d]"
              }`}
              style={{
                borderColor: plan.highlight ? "hsl(42 70% 54% / 0.4)" : "hsl(0 0% 100% / 0.08)",
                background: plan.highlight
                  ? "linear-gradient(145deg, hsl(42 70% 54% / 0.06), hsl(0 0% 7%))"
                  : undefined,
              }}
            >
              {plan.highlight && (
                <div
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap"
                  style={{
                    background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))",
                    color: "#080808",
                  }}
                >
                  MAIS ESCOLHIDO
                </div>
              )}

              {/* Plan icon */}
              {plan.icon && (
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "hsl(42 70% 54% / 0.15)" }}
                >
                  <plan.icon className="w-4 h-4" style={{ color: "hsl(42 70% 54%)" }} />
                </div>
              )}

              <div className="mb-5">
                <div className="flex items-baseline gap-1 mb-0.5">
                  <span className="text-3xl font-bold font-syne">{plan.price}</span>
                  <span className="text-white/30 text-sm">{plan.period}</span>
                </div>
                <p className="font-semibold">{plan.name}</p>
                <p className="text-xs text-white/40 mt-0.5">{plan.tagline}</p>
              </div>

              {/* Features */}
              <ul className="space-y-2.5 flex-1 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-white/70">
                    <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "hsl(42 70% 54%)" }} />
                    {f}
                  </li>
                ))}
                {plan.notIncluded?.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-white/25 line-through">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 opacity-20" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              {plan.current ? (
                <div className="w-full py-3 rounded-xl text-center text-sm font-semibold text-white/30 border border-white/10">
                  {plan.cta}
                </div>
              ) : (
                <a
                  href={plan.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold transition-all glow-gold"
                  style={{
                    background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))",
                    color: "#080808",
                  }}
                >
                  {plan.cta} <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </motion.div>
          ))}
        </div>

        {/* PDF Upsell */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl p-6 mb-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 border"
          style={{
            borderColor: "hsl(42 70% 54% / 0.2)",
            background: "hsl(42 70% 54% / 0.05)",
          }}
        >
          <div>
            <span className="text-2xl mb-2 block">📖</span>
            <h3 className="font-bold font-syne mb-1">PDF do Método GlowSZ</h3>
            <p className="text-sm text-white/50">
              O guia completo em PDF para ter offline. Uma compra única, para sempre.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div>
              <p className="text-2xl font-bold font-syne">R$10</p>
              <p className="text-xs text-white/30">pagamento único</p>
            </div>
            <a
              href="https://kiwify.com.br/glowsz-pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl text-sm font-bold border transition-all hover:bg-white/5"
              style={{ borderColor: "hsl(42 70% 54% / 0.4)", color: "hsl(42 70% 54%)" }}
            >
              Comprar PDF
            </a>
          </div>
        </motion.div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-xl font-bold font-syne text-center mb-6">Dúvidas frequentes</h2>
          <div className="space-y-3">
            {FAQ.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.07 }}
                className="card-dark p-5"
              >
                <p className="font-semibold text-sm mb-1.5">{item.q}</p>
                <p className="text-sm text-white/50 leading-relaxed">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

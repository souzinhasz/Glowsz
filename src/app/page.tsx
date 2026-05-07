"use client";

import { motion } from "framer-motion";
import { Check, ShieldCheck, Star, ChevronRight, Zap, Target, ArrowRight } from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

export default function LandingPage() {
  const CHECKOUT_LINK = "/pagamento";

  return (
    <div className="min-h-screen bg-[#080808] text-white overflow-x-hidden">
      {/* ── ALERTA TOPO ──────────────────────────────────────────────────────── */}
      <div className="bg-gold text-[#080808] text-center text-xs sm:text-sm font-bold py-2 px-4" style={{ backgroundColor: "hsl(42 70% 54%)" }}>
        ⚠️ Atenção: Método atualizado e validado. Últimas unidades com desconto.
      </div>

      {/* ── HERO SECTION ─────────────────────────────────────────────────────── */}
      <section className="relative pt-16 pb-24 px-6 flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl"
            style={{ background: "radial-gradient(circle, hsl(42 70% 54%), transparent 70%)" }}
          />
        </div>

        <motion.div initial="hidden" animate="visible" className="relative z-10 max-w-3xl mx-auto">
          <motion.div variants={fadeUp} custom={0}>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold px-4 py-1.5 rounded-full border border-gold/30 mb-6 bg-gold/5">
              O Guia Definitivo
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            custom={1}
            className="text-4xl sm:text-5xl md:text-6xl font-bold font-syne leading-[1.1] mb-6"
          >
            Descubra o Método Exato Para <span className="gradient-gold-text">Afinar Seu Rosto e Transformar Sua Pele</span>
          </motion.h1>

          <motion.p variants={fadeUp} custom={2} className="text-lg text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Pare de perder tempo com dicas genéricas da internet. Este é o único PDF que te ensina a rotina validada de skincare, os segredos do mewing para marcar a mandíbula e como ter um rosto 10x mais estético em 30 dias.
          </motion.p>

          <motion.div variants={fadeUp} custom={3} className="flex flex-col items-center justify-center gap-4">
            <Link
              href={CHECKOUT_LINK}
              className="w-full sm:w-auto group flex items-center justify-center gap-2 font-bold px-10 py-5 rounded-xl text-lg transition-all glow-gold hover:scale-105"
              style={{ background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))", color: "#080808" }}
            >
              QUERO ACESSAR O PDF AGORA
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <div className="flex items-center gap-2 text-sm text-white/50">
              <ShieldCheck className="w-4 h-4 text-green-400" />
              Compra 100% Segura • Acesso Imediato
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── O QUE VOCÊ VAI APRENDER ────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold font-syne mb-4">
              O Que Tem Dentro do <span className="gradient-gold-text">GlowSZ PDF?</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/50">Tudo que você precisa saber, sem enrolação.</motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: "Skincare Masculino",
                desc: "Descubra os únicos produtos que realmente funcionam, em que ordem usar e como acabar com a acne, oleosidade e manchas rápido."
              },
              {
                icon: Target,
                title: "Mewing & Estrutura",
                desc: "O segredo para marcar a mandíbula. Aprenda a posição correta da língua e técnicas de postura para afinar o rosto e destacar seus traços."
              },
              {
                icon: Star,
                title: "Estética Avançada",
                desc: "O protocolo completo de hidratação, qualidade do sono e rotinas matinais que separam homens normais daqueles que chamam atenção."
              }
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                custom={i}
                className="card-dark p-8 border border-white/5 hover:border-gold/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ background: "hsl(42 70% 54% / 0.15)" }}>
                  <feature.icon className="w-6 h-6" style={{ color: "hsl(42 70% 54%)" }} />
                </div>
                <h3 className="text-xl font-bold font-syne mb-3">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OFERTA (PREÇO) ─────────────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-3xl p-8 sm:p-12 border relative overflow-hidden"
            style={{
              borderColor: "hsl(42 70% 54% / 0.4)",
              background: "linear-gradient(145deg, hsl(42 70% 54% / 0.08), hsl(0 0% 7%))"
            }}
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <span className="text-9xl">📖</span>
            </div>
            
            <div className="relative z-10 text-center">
              <h2 className="text-3xl font-bold font-syne mb-2">Adquira o Método GlowSZ</h2>
              <p className="text-white/60 mb-8">O conteúdo que vai te economizar anos de erros e testes.</p>
              
              <div className="flex items-center justify-center gap-4 mb-8">
                <span className="text-2xl text-white/40 line-through">R$ 97,00</span>
                <div className="flex flex-col items-center">
                  <span className="text-6xl font-bold font-syne gradient-gold-text">R$ 25</span>
                  <span className="text-xs font-bold text-green-400 mt-1 uppercase tracking-wider">Pagamento Único</span>
                </div>
              </div>

              <ul className="text-left space-y-3 mb-10 max-w-xs mx-auto">
                {[
                  "Acesso imediato ao PDF",
                  "Linguagem direta e prática",
                  "Rotina passo a passo",
                  "Leitura no celular ou PC"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-medium">
                    <Check className="w-5 h-5 shrink-0" style={{ color: "hsl(42 70% 54%)" }} />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href={CHECKOUT_LINK}
                className="block w-full sm:w-auto sm:inline-flex items-center justify-center gap-2 font-bold px-12 py-5 rounded-xl text-lg transition-all glow-gold hover:scale-105"
                style={{ background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))", color: "#080808" }}
              >
                COMPRAR POR APENAS R$ 25
                <ChevronRight className="w-5 h-5" />
              </Link>
              <p className="text-xs text-white/40 mt-4">Transação criptografada. Receba no e-mail na hora.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── GARANTIA ───────────────────────────────────────────────────────── */}
      <section className="py-16 px-6 bg-[#0a0a0a]">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
          <ShieldCheck className="w-16 h-16 mb-4 text-green-500 opacity-80" />
          <h2 className="text-2xl font-bold font-syne mb-4">Garantia Incondicional de 7 Dias</h2>
          <p className="text-white/60 leading-relaxed text-sm">
            Temos tanta confiança no método que, se você ler o PDF, aplicar e achar que não aprendeu nada de novo ou que o conteúdo não vale a pena, basta nos mandar um e-mail em até 7 dias que devolvemos 100% do seu dinheiro. Sem letras miúdas.
          </p>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <footer className="border-t border-white/5 py-10 px-6 text-center text-xs text-white/30">
        <span className="font-syne font-bold text-base gradient-gold-text block mb-2">GlowSZ</span>
        <p>© {new Date().getFullYear()} GlowSZ. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

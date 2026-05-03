"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";

const QUIZ_STEPS = [
  {
    id: "skin_type",
    question: "Qual é o seu tipo de pele?",
    emoji: "🧴",
    options: [
      { value: "oily", label: "Oleosa", desc: "Brilho excessivo, poros dilatados" },
      { value: "dry", label: "Seca", desc: "Sensação de tensão, descamação" },
      { value: "combination", label: "Mista", desc: "Oleosa na zona T, seca nas bochechas" },
      { value: "normal", label: "Normal", desc: "Equilibrada, sem grandes problemas" },
      { value: "sensitive", label: "Sensível", desc: "Vermelhidão, reage facilmente" },
    ],
  },
  {
    id: "goal",
    question: "Qual é o seu principal objetivo?",
    emoji: "🎯",
    options: [
      { value: "mewing", label: "Mewing", desc: "Definir estrutura facial e mandíbula" },
      { value: "skincare", label: "Skincare", desc: "Melhorar textura e aparência da pele" },
      { value: "hydration", label: "Hidratação", desc: "Acabar com ressecamento e opacidade" },
      { value: "full_glow", label: "Transformação completa", desc: "Trabalhar todos os pilares juntos" },
    ],
  },
  {
    id: "experience",
    question: "Qual é o seu nível de experiência com cuidados?",
    emoji: "📊",
    options: [
      { value: "beginner", label: "Iniciante", desc: "Nunca tive uma rotina consistente" },
      { value: "intermediate", label: "Intermediário", desc: "Faço algumas coisas, mas sem método" },
      { value: "advanced", label: "Avançado", desc: "Já tenho rotina, quero otimizar" },
    ],
  },
  {
    id: "frequency",
    question: "Quantos dias por semana você consegue dedicar?",
    emoji: "📅",
    options: [
      { value: "2", label: "2-3 dias", desc: "Agenda corrida, preciso de algo rápido" },
      { value: "5", label: "4-5 dias", desc: "Tenho tempo na maioria dos dias" },
      { value: "7", label: "Todos os dias", desc: "Totalmente comprometido" },
    ],
  },
  {
    id: "challenge",
    question: "Qual é a sua maior dificuldade?",
    emoji: "⚡",
    options: [
      { value: "consistency", label: "Consistência", desc: "Começo e não consigo manter" },
      { value: "knowledge", label: "Conhecimento", desc: "Não sei por onde começar" },
      { value: "products", label: "Produtos certos", desc: "Não sei quais produtos usar" },
      { value: "time", label: "Tempo", desc: "Não tenho tempo para rotinas longas" },
    ],
  },
];

const fadeSlide = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, x: -30, transition: { duration: 0.3 } },
};

export default function SignupPage() {
  const [step, setStep] = useState<"account" | "quiz" | "done">("account");
  const [quizStep, setQuizStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const currentQuiz = QUIZ_STEPS[quizStep];
  const progress = ((quizStep + 1) / QUIZ_STEPS.length) * 100;

  function selectAnswer(value: string) {
    setAnswers((prev) => ({ ...prev, [currentQuiz.id]: value }));
    if (quizStep < QUIZ_STEPS.length - 1) {
      setTimeout(() => setQuizStep((s) => s + 1), 300);
    } else {
      setTimeout(() => setStep("done"), 300);
    }
  }

  async function handleAccountSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    setStep("quiz");
  }

  if (step === "done") {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-sm"
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 glow-gold"
            style={{ background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))" }}
          >
            <Check className="w-10 h-10 text-[#080808]" />
          </div>
          <h1 className="text-2xl font-bold font-syne mb-3">Seu plano foi gerado! 🔥</h1>
          <p className="text-white/50 mb-8 text-sm leading-relaxed">
            Com base nas suas respostas, criamos uma trilha personalizada para você. Pronto para começar?
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 font-semibold px-8 py-4 rounded-full glow-gold"
            style={{
              background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))",
              color: "#080808",
            }}
          >
            Ir para o dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    );
  }

  if (step === "quiz") {
    return (
      <div className="min-h-screen bg-[#080808] flex flex-col items-center justify-center px-4 py-12">
        {/* Progress bar */}
        <div className="w-full max-w-md mb-8">
          <div className="flex items-center justify-between text-xs text-white/40 mb-2">
            <span>Quiz de diagnóstico</span>
            <span>{quizStep + 1}/{QUIZ_STEPS.length}</span>
          </div>
          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, hsl(42 55% 45%), hsl(42 70% 54%))" }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={quizStep}
            variants={fadeSlide}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-full max-w-md"
          >
            <div className="text-center mb-8">
              <span className="text-5xl mb-4 block">{currentQuiz.emoji}</span>
              <h2 className="text-2xl font-bold font-syne">{currentQuiz.question}</h2>
            </div>

            <div className="space-y-3">
              {currentQuiz.options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => selectAnswer(opt.value)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    answers[currentQuiz.id] === opt.value
                      ? "border-gold/50 bg-gold/10"
                      : "border-white/8 bg-white/3 hover:border-white/20 hover:bg-white/5"
                  }`}
                  style={
                    answers[currentQuiz.id] === opt.value
                      ? { borderColor: "hsl(42 70% 54% / 0.5)", background: "hsl(42 70% 54% / 0.1)" }
                      : {}
                  }
                >
                  <p className="font-semibold text-sm">{opt.label}</p>
                  <p className="text-xs text-white/40 mt-0.5">{opt.desc}</p>
                </button>
              ))}
            </div>

            {quizStep > 0 && (
              <button
                onClick={() => setQuizStep((s) => s - 1)}
                className="mt-5 flex items-center gap-1.5 text-xs text-white/40 hover:text-white/60 transition-colors mx-auto"
              >
                <ArrowLeft className="w-3 h-3" />
                Voltar
              </button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center px-4">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[400px] blur-3xl"
          style={{ background: "radial-gradient(ellipse, hsl(42 70% 54% / 0.08), transparent 70%)" }}
        />
      </div>

      <motion.div initial="hidden" animate="visible" className="relative w-full max-w-sm">
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="text-center mb-8"
        >
          <Link href="/">
            <span className="font-syne font-bold text-2xl gradient-gold-text">GlowSZ</span>
          </Link>
          <p className="text-white/40 text-sm mt-1">Crie sua conta grátis</p>
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: 0.1 } } }}
          className="card-dark p-6 sm:p-8"
        >
          {/* Google */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-white/10 hover:border-white/20 text-sm font-medium transition-all hover:bg-white/5 mb-5"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Cadastrar com Google
          </button>

          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-white/8" />
            <span className="text-xs text-white/30">ou com e-mail</span>
            <div className="flex-1 h-px bg-white/8" />
          </div>

          <form onSubmit={handleAccountSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Nome</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Seu nome"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-gold/40 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">E-mail</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="seu@email.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-gold/40 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Mínimo 8 caracteres"
                minLength={8}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-gold/40 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all disabled:opacity-50 glow-gold"
              style={{
                background: "linear-gradient(135deg, hsl(42 55% 45%), hsl(42 70% 54%))",
                color: "#080808",
              }}
            >
              {loading ? (
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
              ) : (
                <>Criar conta e fazer quiz <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>
        </motion.div>

        <p className="text-center text-sm text-white/40 mt-5">
          Já tem conta?{" "}
          <Link href="/auth/login" className="font-medium hover:text-white transition-colors" style={{ color: "hsl(42 70% 54%)" }}>
            Entrar
          </Link>
        </p>
        <p className="text-center text-xs text-white/20 mt-2">
          Ao criar conta, você concorda com nossos{" "}
          <Link href="/termos" className="underline hover:text-white/40">Termos</Link> e{" "}
          <Link href="/privacidade" className="underline hover:text-white/40">Política de Privacidade</Link>
        </p>
      </motion.div>
    </div>
  );
}

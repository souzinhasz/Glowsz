"use client";

import { QrCode, Copy, MessageCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState, useMemo } from "react";
import QRCode from "react-qr-code";
import { motion } from "framer-motion";

function crc16(payload: string) {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = (crc << 1) ^ 0x1021;
      } else {
        crc = crc << 1;
      }
    }
  }
  return (crc & 0xffff).toString(16).toUpperCase().padStart(4, "0");
}

function generatePixPayload(key: string, name: string, city: string, txId: string, amount: string) {
  const formatField = (id: string, value: string) => {
    const val = String(value);
    const len = val.length.toString().padStart(2, "0");
    return `${id}${len}${val}`;
  };

  const payloadFormat = formatField("00", "01");
  const initMethod = formatField("01", "11");
  const merchantAccountInfo = formatField(
    "26",
    formatField("00", "BR.GOV.BCB.PIX") + formatField("01", key)
  );
  const categoryCode = formatField("52", "0000");
  const currency = formatField("53", "986");
  const txAmount = formatField("54", amount);
  const country = formatField("58", "BR");
  // Limit name and city length to avoid errors (BACEN limits)
  const merchantName = formatField("59", name.substring(0, 25));
  const merchantCity = formatField("60", city.substring(0, 15));
  const addDataField = formatField("62", formatField("05", txId));

  const payloadWithoutCrc =
    payloadFormat +
    initMethod +
    merchantAccountInfo +
    categoryCode +
    currency +
    txAmount +
    country +
    merchantName +
    merchantCity +
    addDataField +
    "6304";

  const crc = crc16(payloadWithoutCrc);
  return payloadWithoutCrc + crc;
}

export default function PagamentoPage() {
  const [copiado, setCopiado] = useState(false);

  // === DADOS PARA VOCÊ ALTERAR ===
  const CHAVE_PIX = "b3d7905f-823f-4faa-9d20-ad4915f0695d";
  const NOME_RECEBEDOR = "William De Jesus De Souza";
  const CIDADE = "SAO PAULO"; // Opcional, sem acentos
  const IDENTIFICADOR = "GLOWSZ"; // Opcional, sem espaços
  const VALOR = "25.00"; // Formato: XX.XX
  const NUMERO_WHATSAPP = "5548998019179"; // Coloque 55 + DDD + Seu Número
  // ===============================

  // Gera o código 'Pix Copia e Cola' automaticamente com base nos dados
  const pixPayloadStr = useMemo(() => {
    return generatePixPayload(CHAVE_PIX, NOME_RECEBEDOR, CIDADE, IDENTIFICADOR, VALOR);
  }, []);

  const mensagemWhatsApp = "Fala, fiz o PIX de R$25 do Método GlowSZ! Aqui está o comprovante para você me mandar o PDF.";
  const linkWhatsApp = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagemWhatsApp)}`;

  function copiarPix() {
    // Copia o código completo que o cliente consegue colar no app do banco
    navigator.clipboard.writeText(pixPayloadStr);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 3000);
  }

  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center px-6 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full text-center"
      >
        {/* Ícone de PIX */}
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center" style={{ background: "hsl(42 70% 54% / 0.15)" }}>
          <QrCode className="w-8 h-8" style={{ color: "hsl(42 70% 54%)" }} />
        </div>

        <h1 className="text-3xl font-bold font-syne mb-2">Finalizar Compra</h1>
        <p className="text-white/60 mb-8 leading-relaxed text-sm">
          Você está a um passo de acessar o <strong>Método GlowSZ</strong>. Faça o pagamento de R$ 25,00 abaixo.
        </p>

        {/* Card do PIX */}
        <div className="bg-[#121212] p-6 mb-6 text-left border border-white/10 relative overflow-hidden rounded-2xl shadow-xl">
          <div className="absolute top-0 left-0 w-full h-1" style={{ background: "hsl(42 70% 54%)" }} />
          
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-xs text-white/50 mb-1 uppercase tracking-wider font-bold">Valor a pagar</p>
              <p className="text-3xl font-bold font-syne text-white">R$ 25,00</p>
            </div>
            <div className="text-right text-xs text-white/40">
              <p className="font-medium text-white/70">{NOME_RECEBEDOR}</p>
              <p>Mercado Pago</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl mb-6 mx-auto w-fit flex justify-center items-center relative group">
            <QRCode value={pixPayloadStr} size={180} />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl pointer-events-none duration-300">
              <p className="text-white font-bold text-sm">Escaneie com seu app</p>
            </div>
          </div>

          <p className="text-xs text-white/50 mb-3 uppercase tracking-wider font-bold text-center">Ou use o Pix Copia e Cola</p>

          <button
            onClick={copiarPix}
            className="w-full flex items-center justify-center gap-2 font-bold px-6 py-4 rounded-xl text-sm transition-all border hover:bg-white/5"
            style={{ 
              borderColor: copiado ? "hsl(142 70% 50%)" : "hsl(42 70% 54% / 0.4)", 
              color: copiado ? "hsl(142 70% 50%)" : "hsl(42 70% 54%)",
              background: copiado ? "hsl(142 70% 50% / 0.1)" : "transparent"
            }}
          >
            {copiado ? <CheckCircle2 className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            {copiado ? "Código copiado!" : "Copiar código PIX"}
          </button>
        </div>

        {/* Botão do WhatsApp */}
        <div className="mb-8 mt-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold text-white/80">2</div>
            <p className="text-sm text-white/80 font-medium">Já fez o pagamento?</p>
          </div>
          <a
            href={linkWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 font-bold px-8 py-5 rounded-xl text-lg transition-all w-full hover:scale-105"
            style={{ background: "#25D366", color: "#ffffff", boxShadow: "0 0 20px rgba(37, 211, 102, 0.2)" }}
          >
            <MessageCircle className="w-6 h-6" />
            ENVIAR COMPROVANTE
          </a>
          <p className="text-xs text-white/40 mt-3 px-4 leading-relaxed">
            Envie o comprovante no meu WhatsApp pessoal e eu libero o PDF na mesma hora para você.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 font-semibold text-white/40 hover:text-white/80 text-sm transition-all"
        >
          Voltar para a página inicial
        </Link>
      </motion.div>
    </div>
  );
}

import type { Metadata } from "next";
import { Poppins, Syne } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GlowSZ — Transformação Facial Masculina",
    template: "%s | GlowSZ",
  },
  description:
    "O único método estruturado de transformação facial masculina no Brasil. Skincare, mewing e hidratação com IA personalizada, trilhas e comunidade.",
  keywords: ["skincare masculino", "mewing", "cuidados com a pele", "transformação facial", "GlowSZ"],
  authors: [{ name: "GlowSZ" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://glowsz.com.br",
    siteName: "GlowSZ",
    title: "GlowSZ — Transformação Facial Masculina",
    description:
      "O único método estruturado de transformação facial masculina no Brasil. Trilhas, IA e comunidade.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GlowSZ — Transformação Facial Masculina",
    description: "Método estruturado de transformação facial masculina com IA.",
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} ${syne.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Calculadora de Horas Extras CLT | Calcule HE 50%, 100% e Adicional Noturno",
  description: "Calcule quanto você vai receber de hora extra. Simulador gratuito com HE 50%, HE 100%, adicional noturno e todos os cálculos da CLT.",
  keywords: "hora extra, calculadora hora extra, HE 50, HE 100, adicional noturno, CLT, cálculo hora extra, trabalho extra, horas extras CLT",
  authors: [{ name: "Claudio Tools" }],
  openGraph: {
    title: "Calculadora de Horas Extras CLT",
    description: "Calcule quanto você vai receber de hora extra. HE 50%, HE 100% e adicional noturno.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

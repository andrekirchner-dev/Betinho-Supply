import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Betinho Supply – Produtos para Tatuagem, Piercing e Barbearia",
  description:
    "A melhor loja de produtos para tatuagem, piercing e barbearia. Frete grátis acima de R$299. PIX com 5% de desconto. 12x sem juros.",
  keywords: "tatuagem, piercing, barbearia, cartucho, máquina de tatuagem, luvas, tinta",
  openGraph: {
    title: "Betinho Supply",
    description: "Produtos para Tatuagem, Piercing e Barbearia",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-zinc-950">{children}</body>
    </html>
  );
}

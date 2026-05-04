import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Go2Flow | Automação com IA para B2B",
  description:
    "Prospecção inteligente, atendimento 24/7 e agendamento automático com CRM integrado. A IA que transforma leads em reuniões.",
  themeColor: "#000000",
  openGraph: {
    title: "Go2Flow",
    description: "Automação com Inteligência Artificial para vendas B2B.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${inter.variable} min-h-screen font-sans`}>
        <div className="pointer-events-none fixed inset-0 -z-10 bg-void bg-radial-tech" />
        <div
          className="pointer-events-none fixed inset-0 -z-10 opacity-[0.35] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)`,
          }}
        />
        {children}
      </body>
    </html>
  );
}

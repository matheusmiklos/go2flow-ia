import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function CasosPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-32">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">Em construção</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Casos de Uso</h1>
        <p className="mt-4 text-lg text-zinc-500">
          Histórias de SaaS, serviços B2B e indústrias que escalaram pipeline com Go2Flow.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex rounded-full bg-[#00ff88] px-6 py-3 text-sm font-semibold text-black shadow-glow"
        >
          Voltar ao início
        </Link>
      </main>
      <Footer />
    </>
  );
}

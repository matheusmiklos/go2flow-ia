"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Lead entra",
    desc: "Formulário, anúncio, WhatsApp ou webchat — captamos em milissegundos.",
  },
  {
    step: "02",
    title: "IA qualifica",
    desc: "Diálogo contextual: budget, autoridade, necessidade e timing.",
  },
  {
    step: "03",
    title: "Agenda no calendário",
    desc: "Slots reais do time comercial. Convites e lembretes automáticos.",
  },
  {
    step: "04",
    title: "CRM atualizado",
    desc: "Histórico, estágio do funil e próximos passos sem digitar nada.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-400/90">
            Como funciona a máquina
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Um fluxo linear. Zero atrito.
          </h2>
          <p className="mt-4 text-lg text-zinc-500">
            Passe o mouse nos cartões para ver o diagrama ganhar vida — exatamente como sua operação
            passará a funcionar.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 48px -12px rgba(56, 189, 248, 0.35)",
              }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-zinc-950/40 p-6 transition-colors hover:border-violet-500/35"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-sky-500/20 to-violet-600/10 blur-2xl transition-opacity group-hover:opacity-100" />
              <span className="font-mono text-xs text-zinc-600">{s.step}</span>
              <h3 className="mt-4 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">{s.desc}</p>
              {i < steps.length - 1 && (
                <span className="mt-6 hidden font-mono text-[10px] uppercase tracking-widest text-zinc-700 lg:block">
                  →
                </span>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mx-auto mt-14 flex max-w-3xl flex-wrap items-center justify-center gap-3 rounded-2xl border border-dashed border-white/[0.08] bg-white/[0.02] px-6 py-8 text-center text-sm text-zinc-500"
        >
          <span className="rounded-full bg-gradient-to-r from-sky-500/20 to-violet-500/20 px-3 py-1 text-xs font-medium text-sky-300">
            Lead
          </span>
          <span aria-hidden className="text-zinc-700">
            ——
          </span>
          <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-zinc-400">
            IA Go2Flow
          </span>
          <span aria-hidden className="text-zinc-700">
            ——
          </span>
          <span className="rounded-full bg-[#00ff88]/10 px-3 py-1 text-xs font-medium text-[#00ff88]">
            Reunião agendada
          </span>
          <span aria-hidden className="text-zinc-700">
            ——
          </span>
          <span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-300">
            CRM + dados estruturados
          </span>
        </motion.div>
      </div>
    </section>
  );
}

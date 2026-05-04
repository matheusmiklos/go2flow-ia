"use client";

import { motion } from "framer-motion";

const items = [
  {
    title: "Atendimento 24/7",
    stat: "∞",
    statLabel: "disponibilidade",
    body: "Nunca perca um lead. Respostas instantâneas em todos os canais, com tom alinhado ao seu time comercial.",
    icon: ClockIcon,
  },
  {
    title: "Personalização total",
    stat: "100%",
    statLabel: "na voz da marca",
    body: "A IA aprende vocabulário, objeções e políticas da empresa — como um SDR experiente, escalável.",
    icon: SparkIcon,
  },
  {
    title: "Agendamento automático",
    stat: "0",
    statLabel: "hand-off manual",
    body: "Qualifica, propõe horários e grava no calendário do closer. Integração nativa com sua stack.",
    icon: CalendarIcon,
  },
];

export function Features() {
  return (
    <section className="border-y border-white/[0.06] bg-[#020203] py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-400/90">
            Prova lógica
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Performance que o board entende em segundos.
          </h2>
          <p className="mt-4 text-lg text-zinc-500">
            Métricas claras, fluxo previsível e ROI mensurável na prospecção B2B.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-zinc-950/50 p-8 shadow-tech-inner transition-colors hover:border-sky-500/25"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-500/[0.07] via-transparent to-violet-600/[0.06] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-sky-400">
                    <Icon />
                  </span>
                  <div className="text-right">
                    <p className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
                      {item.stat}
                    </p>
                    <p className="text-xs uppercase tracking-wider text-zinc-600">{item.statLabel}</p>
                  </div>
                </div>
                <h3 className="mt-8 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-500">{item.body}</p>
              </div>
            </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ClockIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 7v6l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.25" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 3v4M16 3v4M4 10h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="15" r="2" fill="#00ff88" />
    </svg>
  );
}

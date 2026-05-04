"use client";

import { motion } from "framer-motion";
import { ChatSimulation } from "@/components/home/ChatSimulation";
import { CtaButton, CtaLink } from "@/components/ui/CtaButton";

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section
      id="demo"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
        <div className="max-w-xl lg:max-w-none">
          <motion.p
            variants={fade}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.5 }}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-sky-400/90"
          >
            Automação B2B · IA conversacional
          </motion.p>
          <motion.h1
            id="hero-heading"
            variants={fade}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.55, delay: 0.05 }}
            className="text-balance text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
          >
            A Inteligência Artificial que{" "}
            <span className="text-gradient-tech">revoluciona</span> seu atendimento e vendas.
          </motion.h1>
          <motion.p
            variants={fade}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-zinc-400 md:text-xl"
          >
            Pare de perder leads fora do horário comercial. A Go2Flow qualifica em tempo real,
            agenda reuniões no seu calendário e envia tudo para o CRM — sem fricção, sem atraso.
          </motion.p>
          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <CtaLink href="#contato" className="!w-auto">
              Começar agora
            </CtaLink>
            <CtaButton
              type="button"
              className="!w-auto !bg-transparent !text-[#00ff88] !shadow-none ring-2 ring-[#00ff88]/60 hover:!brightness-110"
              onClick={() =>
                document.getElementById("como-funciona")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Ver fluxo da IA
            </CtaButton>
          </motion.div>
          <motion.ul
            variants={fade}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mt-12 flex flex-col gap-3 text-sm text-zinc-500 md:flex-row md:gap-10"
          >
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00ff88] shadow-[0_0_8px_#00ff88]" />
              Atendimento impecável 24/7
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.6)]" />
              Qualificação + agenda automática
            </li>
          </motion.ul>
        </div>

        <ChatSimulation />
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

type Phase =
  | "user1"
  | "typing1"
  | "ai1"
  | "user2"
  | "typing2"
  | "ai2"
  | "done"
  | "pause";

const USER_MSG_1 =
  "Preciso agendar uma demo da Go2Flow para minha equipe comercial esta semana.";
const AI_MSG_1 =
  "Entendido. Encontrei 3 slots com o SDR. Sugiro quinta-feira, 14h — Google Meet. Confirmo e já sincronizo com seu HubSpot + Google Calendar?";
const USER_MSG_2 = "Sim, pode confirmar.";
const AI_MSG_2 =
  "Reunião criada. Convites enviados. Lead marcado como SQL no CRM. Seu time recebe o briefing automático em 30s.";

function useTypedLine(text: string, active: boolean, msPerChar = 16) {
  const reduce = useReducedMotion();
  const [out, setOut] = useState("");

  useEffect(() => {
    if (!active) {
      setOut("");
      return;
    }
    if (reduce) {
      setOut(text);
      return;
    }
    let i = 0;
    setOut("");
    const id = window.setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) window.clearInterval(id);
    }, msPerChar);
    return () => window.clearInterval(id);
  }, [active, text, reduce, msPerChar]);

  return out;
}

export function ChatSimulation() {
  const [phase, setPhase] = useState<Phase>("user1");
  const [loopId, setLoopId] = useState(0);
  const reduce = useReducedMotion();
  const reduceRef = useRef(reduce);

  useEffect(() => {
    reduceRef.current = reduce;
  }, [reduce]);

  useEffect(() => {
    let cancelled = false;
    const r = () => reduceRef.current;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, r() ? Math.min(ms, 120) : ms);
      });

    (async () => {
      await wait(400);
      if (cancelled) return;
      setPhase("typing1");
      await wait(r() ? 450 : 1100);
      if (cancelled) return;
      setPhase("ai1");
      await wait(r() ? 900 : AI_MSG_1.length * 16 + 650);
      if (cancelled) return;
      setPhase("user2");
      await wait(650);
      if (cancelled) return;
      setPhase("typing2");
      await wait(r() ? 320 : 750);
      if (cancelled) return;
      setPhase("ai2");
      await wait(r() ? 950 : AI_MSG_2.length * 16 + 650);
      if (cancelled) return;
      setPhase("done");
      await wait(2200);
      if (cancelled) return;
      setPhase("pause");
      await wait(1000);
      if (cancelled) return;
      setLoopId((x) => x + 1);
      setPhase("user1");
    })();

    return () => {
      cancelled = true;
    };
  }, [loopId]);

  const typed1 = useTypedLine(AI_MSG_1, phase === "ai1");
  const typed2 = useTypedLine(AI_MSG_2, phase === "ai2");

  const ai1Done =
    phase === "user2" ||
    phase === "typing2" ||
    phase === "ai2" ||
    phase === "done" ||
    phase === "pause";
  const ai2Done = phase === "done" || phase === "pause";

  const bodyAi1 = ai1Done ? AI_MSG_1 : typed1;
  const bodyAi2 = ai2Done ? AI_MSG_2 : typed2;

  const statusLabel =
    phase === "typing1" || phase === "typing2"
      ? "Go2Flow IA · digitando"
      : phase === "ai1" || phase === "ai2"
        ? "Go2Flow IA · respondendo"
        : "Go2Flow IA · online";

  const showUser2 =
    phase === "user2" ||
    phase === "typing2" ||
    phase === "ai2" ||
    phase === "done" ||
    phase === "pause";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-xl"
    >
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-sky-500/30 via-violet-500/20 to-fuchsia-500/30 opacity-70 blur-xl" />
      <div className="glass-panel relative overflow-hidden rounded-2xl p-1">
        <div className="rounded-[14px] bg-zinc-950/95 p-5 shadow-2xl">
          <div className="mb-4 flex items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
            <div className="flex items-center gap-3">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-violet-600 text-xs font-bold text-white">
                AI
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-zinc-950 bg-[#00ff88] shadow-[0_0_8px_#00ff88]" />
              </span>
              <div>
                <p className="text-sm font-medium text-white">Assistente Go2Flow</p>
                <p className="text-xs text-zinc-500">{statusLabel}</p>
              </div>
            </div>
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-sky-300/90">
              Live sim
            </span>
          </div>

          <div className="flex min-h-[280px] flex-col gap-3 md:min-h-[300px]">
            <motion.div
              layout
              initial={false}
              className="ml-auto max-w-[92%] rounded-2xl rounded-tr-md bg-zinc-800 px-4 py-3 text-sm leading-relaxed text-zinc-100"
            >
              {USER_MSG_1}
            </motion.div>

            <AnimatePresence mode="popLayout">
              {phase === "typing1" && <TypingBubble key="tb1" />}
            </AnimatePresence>

            {(phase === "ai1" || ai1Done) && (
              <motion.div
                layout
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                className="mr-auto max-w-[92%] rounded-2xl rounded-tl-md border border-sky-500/20 bg-gradient-to-br from-sky-950/80 to-violet-950/40 px-4 py-3 text-sm leading-relaxed text-zinc-100"
              >
                <span className="bg-gradient-to-r from-sky-200 to-violet-200 bg-clip-text text-transparent">
                  {bodyAi1}
                </span>
                {phase === "ai1" && typed1.length < AI_MSG_1.length && (
                  <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-sky-400 align-middle" />
                )}
              </motion.div>
            )}

            <AnimatePresence mode="popLayout">
              {showUser2 && (
                <motion.div
                  key="u2"
                  layout
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="ml-auto max-w-[92%] rounded-2xl rounded-tr-md bg-zinc-800 px-4 py-3 text-sm text-zinc-100"
                >
                  {USER_MSG_2}
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="popLayout">
              {phase === "typing2" && <TypingBubble key="tb2" />}
            </AnimatePresence>

            {(phase === "ai2" || ai2Done) && (
              <motion.div
                layout
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                className="mr-auto max-w-[92%] rounded-2xl rounded-tl-md border border-emerald-500/25 bg-gradient-to-br from-emerald-950/50 to-zinc-900/80 px-4 py-3 text-sm leading-relaxed"
              >
                <span className="text-zinc-100">{bodyAi2}</span>
                {phase === "ai2" && typed2.length < AI_MSG_2.length && (
                  <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-[#00ff88] align-middle" />
                )}
              </motion.div>
            )}

            {(phase === "done" || phase === "pause") && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap items-center gap-2 rounded-xl border border-[#00ff88]/25 bg-[#00ff88]/5 px-3 py-2 text-xs text-[#00ff88]"
              >
                <span className="font-semibold">CRM</span>
                <span className="text-zinc-400">Lead SQL · HubSpot · Calendar OK</span>
              </motion.div>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2 border-t border-white/[0.06] pt-4">
            <div className="h-9 flex-1 rounded-full border border-white/[0.06] bg-black/40 px-4 text-xs leading-9 text-zinc-600">
              Digite uma mensagem…
            </div>
            <span className="flex h-9 shrink-0 items-center rounded-full bg-[#00ff88] px-4 text-xs font-semibold text-black shadow-glow-sm">
              Enviar
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function TypingBubble() {
  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="mr-auto flex gap-1 rounded-2xl rounded-bl-md border border-white/[0.06] bg-zinc-900/80 px-4 py-3"
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-2 w-2 rounded-full bg-gradient-to-r from-sky-400 to-violet-400"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </motion.div>
  );
}

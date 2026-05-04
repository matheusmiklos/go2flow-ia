"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CtaLink } from "@/components/ui/CtaButton";

export function FloatingChat() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="fixed bottom-24 right-6 z-[60] w-[min(100vw-3rem,380px)] overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-950/95 shadow-2xl shadow-violet-500/10 backdrop-blur-xl md:right-10"
            role="dialog"
            aria-label="Testar IA Go2Flow"
          >
            <div className="border-b border-white/[0.06] bg-gradient-to-r from-sky-950/80 to-violet-950/50 px-4 py-3">
              <p className="text-sm font-semibold text-white">Go2Flow · Preview</p>
              <p className="text-xs text-zinc-500">Simule uma conversa com nossa IA em tempo real.</p>
            </div>
            <div className="space-y-3 p-4 text-sm">
              <div className="rounded-xl rounded-tl-sm border border-white/[0.06] bg-zinc-900/90 px-3 py-2 text-zinc-300">
                Olá! Sou a IA Go2Flow. Qual empresa você representa e qual objetivo de pipeline este
                trimestre?
              </div>
              <div className="ml-8 rounded-xl rounded-tr-sm bg-zinc-800 px-3 py-2 text-zinc-200">
                Time B2B SaaS — queremos agendar demos qualificadas.
              </div>
              <div className="rounded-xl rounded-tl-sm border border-sky-500/20 bg-sky-950/40 px-3 py-2 text-sky-100/95">
                Perfeito. Posso integrar HubSpot + Google Calendar e disparar follow-ups automáticos.
                Quer ver uma demo ao vivo?
              </div>
            </div>
            <div className="border-t border-white/[0.06] p-4">
              <CtaLink href="#contato" className="w-full !justify-center">
                Quero testar na minha operação
              </CtaLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-[61] flex h-14 w-14 items-center justify-center rounded-full bg-[#00ff88] text-black shadow-glow md:right-10 md:h-16 md:w-16"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={open ? "Fechar chat" : "Abrir chat com IA"}
        animate={{
          scale: [1, 1.06, 1],
          boxShadow: [
            "0 0 0 0 rgba(0,255,136,0.35)",
            "0 0 32px 4px rgba(0,255,136,0.25)",
            "0 0 0 0 rgba(0,255,136,0.35)",
          ],
        }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 3C7.03 3 3 6.58 3 11c0 2.39 1.06 4.53 2.74 6h-.74l-2 2 3.24.54C7.68 20.52 9.75 21 12 21c4.97 0 9-3.58 9-8s-4.03-8-9-8z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="9" cy="11" r="1.2" fill="currentColor" />
          <circle cx="12" cy="11" r="1.2" fill="currentColor" />
          <circle cx="15" cy="11" r="1.2" fill="currentColor" />
        </svg>
      </motion.button>
    </>
  );
}

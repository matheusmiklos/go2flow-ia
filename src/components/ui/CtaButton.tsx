"use client";

import { motion } from "framer-motion";
import Link from "next/link";

type Props = {
  children: React.ReactNode;
  className?: string;
};

const neon =
  "inline-flex w-full items-center justify-center rounded-full bg-[#00ff88] px-6 py-3 text-sm font-semibold text-black shadow-glow transition-shadow duration-300 hover:shadow-[0_0_32px_-4px_rgba(0,255,136,0.55)] hover:brightness-110 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ff88] sm:w-auto";

export function CtaButton({
  children,
  className = "",
  ...props
}: Props & React.ComponentProps<typeof motion.button>) {
  return (
    <motion.button
      type="button"
      className={`${neon} ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function CtaLink({ href, children, className = "" }: Props & { href: string }) {
  return (
    <motion.span
      className="inline-flex w-full max-w-full justify-center sm:w-auto sm:max-w-none"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Link href={href} className={`${neon} ${className}`}>
        {children}
      </Link>
    </motion.span>
  );
}

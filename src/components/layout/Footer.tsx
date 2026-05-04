import Link from "next/link";
import { mainNav } from "@/lib/nav";

export function Footer() {
  return (
    <footer id="contato" className="border-t border-white/[0.06] bg-black py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 md:flex-row md:justify-between">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-violet-600 text-sm font-bold text-white">
              G2
            </span>
            <span className="text-lg font-semibold text-white">
              Go<span className="text-gradient-tech">2</span>Flow
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500">
            IA para prospecção B2B, atendimento omnichannel e agendamento inteligente com CRM unificado.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-600">Navegação</p>
            <ul className="mt-4 space-y-2 text-sm">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-zinc-400 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-600">Contato</p>
            <ul className="mt-4 space-y-2 text-sm text-zinc-400">
              <li>
                <a href="mailto:contato@go2flow.com" className="hover:text-white">
                  contato@go2flow.com
                </a>
              </li>
              <li>
                <a href="tel:+551140028922" className="hover:text-white">
                  +55 (11) 4002-8922
                </a>
              </li>
              <li>São Paulo · Brasil</li>
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-600">Legal</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="#" className="text-zinc-400 hover:text-white">
                  Privacidade
                </Link>
              </li>
              <li>
                <Link href="#" className="text-zinc-400 hover:text-white">
                  Termos de uso
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-14 max-w-7xl border-t border-white/[0.04] px-6 pt-8 text-center text-xs text-zinc-600 md:text-left">
        © {new Date().getFullYear()} Go2Flow Tecnologia · Todos os direitos reservados.
      </div>
    </footer>
  );
}

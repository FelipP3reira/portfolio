import { portfolio } from '@/config/portfolio';
import { container } from './container';

const { perfil, links } = portfolio;

const contatos = [
  { href: links.github, rotulo: 'GitHub' },
  { href: links.linkedin, rotulo: 'LinkedIn' },
  { href: links.instagram, rotulo: 'Instagram' },
  { href: links.cv, rotulo: 'Currículo (PDF)' },
];

export function Rodape() {
  return (
    <footer id="contato" className="invertido bg-tinta text-papel scroll-mt-4">
      <div className={`${container} py-20 sm:py-28`}>
        <p className="text-caneta font-mono text-xs">§ 06 — Contato</p>
        <p className="mt-6 max-w-[40ch] text-lg leading-relaxed opacity-80">
          Procurando alguém para backend, APIs ou para segurar um sistema em produção? Escreva:
          respondo todo e-mail.
        </p>
        <a
          href={`mailto:${links.email}`}
          className="estreito hover:text-caneta mt-6 block text-[clamp(1.9rem,6.4vw,5.6rem)] leading-none break-all normal-case decoration-2 underline-offset-[0.12em] hover:underline"
        >
          {links.email}
        </a>

        <nav
          aria-label="Contato"
          className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm"
        >
          {contatos.map(({ href, rotulo }) => (
            <a
              key={rotulo}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-caneta underline decoration-1 underline-offset-4 opacity-90"
            >
              {rotulo} ↗
            </a>
          ))}
        </nav>

        <div className="mt-20 flex flex-wrap justify-between gap-4 border-t-[3px] border-double border-current pt-4 font-mono text-xs opacity-70">
          <span>
            © {new Date().getFullYear()} {perfil.nomeCompleto}
          </span>
          <span>Composto em Archivo e IBM Plex Mono · Next.js, feito na unha</span>
        </div>
      </div>
    </footer>
  );
}

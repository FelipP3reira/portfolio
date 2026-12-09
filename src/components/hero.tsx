import Image from 'next/image';

import { portfolio } from '@/config/portfolio';
import { Cabecalho } from './cabecalho';
import { container } from './container';

const { perfil, links, numeros } = portfolio;

const atalhos = [
  { href: links.github, rotulo: 'GitHub', externo: true },
  { href: links.linkedin, rotulo: 'LinkedIn', externo: true },
  { href: `mailto:${links.email}`, rotulo: 'E-mail', externo: false },
  { href: links.cv, rotulo: 'Currículo (PDF)', externo: true },
];

// O nome quebra em duas linhas: o último sobrenome divide a segunda com a foto.
const partes = perfil.nomeCompleto.split(' ');
const ultimo = partes.pop() ?? '';
const primeiraLinha = partes.join(' ');

export function Hero() {
  return (
    <header id="topo">
      <Cabecalho />

      <div className={`${container} pt-8 sm:pt-12`}>
        <div className="border-regua text-tinta-3 flex flex-wrap justify-between gap-x-6 gap-y-1 border-b pb-3 font-mono text-xs tracking-[0.08em] uppercase">
          <span>Desenvolvedor Full Stack · foco em backend</span>
          <span>{perfil.localizacao}</span>
        </div>

        <h1 className="estreito mt-6 text-[clamp(3rem,11.6vw,9.6rem)] leading-[0.84]">
          <span className="block">{primeiraLinha}</span>
          <span className="flex items-end justify-between gap-6">
            <span className="text-caneta">{ultimo}</span>
            <span className="relative mb-[0.08em] shrink-0" aria-hidden>
              <Image
                src={perfil.foto}
                alt=""
                width={600}
                height={600}
                priority
                className="foto-impressa border-tinta size-16 rounded-full border sm:size-[0.95em]"
              />
              <span className="carimbo bg-papel absolute right-[45%] -bottom-2 rounded-sm px-1.5 py-0.5 font-mono text-[9px] leading-tight font-semibold tracking-[0.1em] whitespace-nowrap sm:-bottom-1 sm:px-2 sm:py-1 sm:text-xs">
                ABERTO A
                <br />
                OPORTUNIDADES
              </span>
            </span>
          </span>
        </h1>

        <div className="border-tinta mt-8 grid gap-x-8 gap-y-10 border-t pt-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-[1.6rem] leading-[1.25] font-medium tracking-tight sm:text-[2rem]">
              {perfil.chamada}
            </p>
            <p className="text-tinta-2 mt-5 max-w-[56ch] leading-relaxed">{perfil.titulo}</p>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <p className="text-caneta font-mono text-xs tracking-[0.12em] uppercase">Agora</p>
            <dl className="mt-3 font-mono text-sm">
              {perfil.agora.map(({ rotulo, valor }) => (
                <div key={rotulo} className="border-regua flex gap-3 border-b py-2">
                  <dt className="text-tinta-3 w-20 shrink-0">{rotulo}</dt>
                  <dd>{valor}</dd>
                </div>
              ))}
            </dl>

            <nav aria-label="Contatos" className="mt-6 font-mono text-sm">
              {atalhos.map(({ href, rotulo, externo }) => (
                <a
                  key={rotulo}
                  href={href}
                  {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group hover:text-caneta flex items-baseline gap-2 py-1"
                >
                  <span>{rotulo}</span>
                  {/* Pontilhado de índice ligando o rótulo à seta. */}
                  <span
                    className="border-tinta-3 group-hover:border-caneta mb-1 flex-1 border-b border-dotted"
                    aria-hidden
                  />
                  <span aria-hidden>{externo ? '↗' : '→'}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>

        <dl className="border-tinta mt-14 grid grid-cols-2 border-t md:grid-cols-4">
          {numeros.map(({ valor, rotulo }, i) => (
            <div
              key={rotulo}
              // dt vem antes do dd no HTML; o flex inverte para o número ficar em cima.
              className={`border-regua flex flex-col-reverse justify-end py-6 pr-4 ${i % 2 === 1 ? 'border-l pl-4 md:pl-6' : ''} ${
                i > 0 && i % 2 === 0 ? 'md:border-l md:pl-6' : ''
              } ${i >= 2 ? 'border-t md:border-t-0' : ''}`}
            >
              <dt className="text-tinta-2 mt-3 max-w-[22ch] text-sm leading-snug">{rotulo}</dt>
              <dd className="font-mono text-4xl font-medium tracking-tight sm:text-5xl">
                <span className="regua-dupla inline-block pb-1">{valor}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

import type { Projeto } from '@/lib/github-tipos';
import { buscarProjetos } from '@/lib/github';
import { Secao } from './secao';

// O título do config ganha; sem ele, o nome do repo vira título legível.
function titulo(projeto: Projeto): string {
  return projeto.titulo ?? projeto.nome.replace(/[_-]/g, ' ');
}

// Data do último push, como a data de um lançamento: "nov/2026".
function data(iso: string): string | null {
  if (!iso) return null;
  return new Intl.DateTimeFormat('pt-BR', { month: 'short', year: 'numeric' })
    .format(new Date(iso))
    .replace('. de ', '/')
    .replace(' de ', '/');
}

function numero(i: number): string {
  return String(i + 1).padStart(2, '0');
}

function Selos({ projeto }: { projeto: Projeto }) {
  return (
    <>
      {projeto.origem === 'cliente' && (
        <span className="border-tinta border px-1.5 py-0.5 font-mono text-[11px] uppercase">
          cliente
        </span>
      )}
      {projeto.origem === 'pessoal' && (
        <span className="border-tinta-3 text-tinta-2 border px-1.5 py-0.5 font-mono text-[11px] uppercase">
          pessoal
        </span>
      )}
      {projeto.status && (
        <span
          className={`flex items-center gap-1.5 font-mono text-[11px] uppercase ${
            projeto.status === 'em produção' ? 'text-verde' : 'text-tinta-3'
          }`}
        >
          <span className="size-1.5 rounded-full bg-current" aria-hidden />
          {projeto.status}
        </span>
      )}
    </>
  );
}

function Links({ projeto }: { projeto: Projeto }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
      {projeto.url ? (
        <a href={projeto.url} target="_blank" rel="noopener noreferrer" className="sublinhado">
          código ↗
        </a>
      ) : (
        <span className="text-tinta-3" title="Repositório não público">
          {projeto.origem === 'cliente'
            ? 'código do cliente, fechado'
            : 'código ainda não publicado'}
        </span>
      )}
      {projeto.demo && (
        <a href={projeto.demo} target="_blank" rel="noopener noreferrer" className="sublinhado">
          ver no ar ↗
        </a>
      )}
    </div>
  );
}

function Entrada({ projeto, i }: { projeto: Projeto; i: number }) {
  const destino = projeto.url ?? projeto.demo;

  return (
    <article className="border-tinta grid gap-x-8 gap-y-3 border-t py-9 first:border-t-0 first:pt-0 sm:grid-cols-9">
      <div className="flex flex-wrap items-center gap-2 sm:col-span-2 sm:flex-col sm:items-start">
        <span className="text-caneta font-mono text-sm">{numero(i)}</span>
        <Selos projeto={projeto} />
        {data(projeto.atualizadoEm) && (
          <span className="text-tinta-3 font-mono text-[11px]">
            atualizado {data(projeto.atualizadoEm)}
          </span>
        )}
      </div>
      <div className="sm:col-span-7">
        <h3 className="estreito text-[2rem] leading-[0.95] sm:text-[2.6rem]">
          {destino ? (
            <a
              href={destino}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-caneta"
            >
              {titulo(projeto)}
            </a>
          ) : (
            titulo(projeto)
          )}
        </h3>
        {projeto.linguagens.length > 0 && (
          <p className="text-tinta-3 mt-2 font-mono text-xs">{projeto.linguagens.join(' / ')}</p>
        )}
        {projeto.descricao && (
          <p className="text-tinta-2 mt-4 max-w-[68ch] leading-relaxed">{projeto.descricao}</p>
        )}
        <div className="mt-5">
          <Links projeto={projeto} />
        </div>
      </div>
    </article>
  );
}

function LinhaIndice({ projeto, i }: { projeto: Projeto; i: number }) {
  return (
    <details className="border-regua border-b">
      <summary className="hover:bg-papel-2 grid grid-cols-[2.5rem_1fr_1.5rem] items-baseline gap-x-4 px-1 py-4 sm:grid-cols-[2.5rem_1fr_15rem_1.5rem]">
        <span className="text-tinta-3 font-mono text-xs">{numero(i)}</span>
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-lg font-semibold tracking-tight">{titulo(projeto)}</span>
          {projeto.status && <Selos projeto={projeto} />}
        </span>
        <span className="text-tinta-3 hidden truncate font-mono text-xs sm:block">
          {projeto.linguagens.slice(0, 3).join(' / ')}
        </span>
        <span className="sinal text-caneta text-center font-mono text-lg leading-none" aria-hidden>
          +
        </span>
      </summary>
      <div className="pb-6 pl-[3.5rem] sm:pr-[17rem]">
        {projeto.descricao && <p className="text-tinta-2 leading-relaxed">{projeto.descricao}</p>}
        {projeto.linguagens.length > 0 && (
          <p className="text-tinta-3 mt-2 font-mono text-xs sm:hidden">
            {projeto.linguagens.join(' / ')}
          </p>
        )}
        <div className="mt-3">
          <Links projeto={projeto} />
        </div>
      </div>
    </details>
  );
}

// Server Component: a busca roda no servidor (build/ISR), o token nunca vaza.
export async function Projetos() {
  const { projetos, offline } = await buscarProjetos();
  const destaques = projetos.filter((p) => p.destaque);
  const indice = projetos.filter((p) => !p.destaque);

  return (
    <Secao
      id="projetos"
      numero="03"
      titulo="Projetos"
      nota="Os repositórios vêm direto da API do GitHub. Cada um resolve um problema e explica as decisões no README."
    >
      {offline && (
        <p className="border-regua text-tinta-3 mb-8 border border-dashed px-3 py-2 font-mono text-xs">
          A API do GitHub não respondeu agora: mostrando o que está no config.
        </p>
      )}

      <div>
        {destaques.map((projeto, i) => (
          <Entrada key={projeto.nome} projeto={projeto} i={i} />
        ))}
      </div>

      {indice.length > 0 && (
        <div className="mt-16">
          <h3 className="regua-dupla flex items-baseline justify-between pb-2 font-mono text-xs tracking-[0.12em] uppercase">
            <span>Índice — outros projetos</span>
            <span className="text-tinta-3">{indice.length}</span>
          </h3>
          <div>
            {indice.map((projeto, i) => (
              <LinhaIndice key={projeto.nome} projeto={projeto} i={destaques.length + i} />
            ))}
          </div>
        </div>
      )}
    </Secao>
  );
}

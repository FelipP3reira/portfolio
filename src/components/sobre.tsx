import { portfolio } from '@/config/portfolio';
import { Secao } from './secao';

export function Sobre() {
  const { bio, notaDeMargem } = portfolio.perfil;

  return (
    <Secao id="sobre" numero="01" titulo="Sobre">
      <div className="grid gap-x-8 gap-y-8 lg:grid-cols-9">
        <div className="space-y-5 text-lg leading-relaxed lg:col-span-6">
          {bio.map((paragrafo, i) => (
            <p key={i} className={i === 0 ? '' : 'text-tinta-2'}>
              {paragrafo}
            </p>
          ))}
        </div>
        {/* Nota escrita na margem, com a caneta vermelha. */}
        <aside className="border-caneta text-caneta self-start border-l-2 pl-4 text-sm leading-relaxed lg:col-span-3">
          <p className="mb-2 font-mono text-xs tracking-[0.12em] uppercase">Nota de margem</p>
          <p>{notaDeMargem}</p>
        </aside>
      </div>
    </Secao>
  );
}

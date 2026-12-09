import { portfolio } from '@/config/portfolio';
import { Secao } from './secao';

// Inventário: uma coluna por grupo, um item por linha pautada.
export function Habilidades() {
  const grupos = Object.entries(portfolio.habilidades);

  return (
    <Secao id="stack" numero="04" titulo="Stack">
      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {grupos.map(([grupo, itens]) => (
          <div key={grupo}>
            <h3 className="text-caneta border-tinta border-b pb-2 font-mono text-xs tracking-[0.12em] uppercase">
              {grupo}
            </h3>
            <ul>
              {itens.map((item) => (
                <li key={item} className="border-regua border-b py-1.5">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Secao>
  );
}

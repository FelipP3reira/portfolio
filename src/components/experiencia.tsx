import { portfolio } from '@/config/portfolio';
import { ListaTracos } from './lista-tracos';
import { Secao } from './secao';

export function Experiencia() {
  return (
    <Secao
      id="experiencia"
      numero="02"
      titulo="Experiência"
      nota="Os projetos da EnterScience são de clientes; o código não é público."
    >
      <div>
        {portfolio.experiencia.map((exp) => (
          <article
            key={exp.empresa}
            className="border-tinta border-t py-8 first:border-t-0 first:pt-0"
          >
            <div className="grid gap-x-8 gap-y-2 sm:grid-cols-9">
              <p className="text-tinta-3 pt-2 font-mono text-sm sm:col-span-2">{exp.periodo}</p>
              <div className="sm:col-span-7">
                <h3 className="estreito text-4xl leading-none">{exp.empresa}</h3>
                <p className="text-caneta mt-1 font-mono text-sm">{exp.cargo}</p>
                <p className="text-tinta-2 mt-3 max-w-[64ch] leading-relaxed">{exp.resumo}</p>
              </div>
            </div>

            {exp.projetos?.map((proj) => (
              <div
                key={proj.nome}
                className="border-regua mt-8 grid gap-x-8 gap-y-3 border-t pt-6 sm:grid-cols-9"
              >
                <div className="text-tinta-3 font-mono text-xs leading-relaxed sm:col-span-2">
                  <p>{proj.periodo}</p>
                  <p>{proj.tipo}</p>
                </div>
                <div className="sm:col-span-7">
                  <h4 className="text-xl font-semibold tracking-tight">{proj.nome}</h4>
                  <div className="text-tinta-2 mt-3 max-w-[70ch]">
                    <ListaTracos itens={proj.itens} />
                  </div>
                  {proj.stack && (
                    <p className="text-tinta-3 mt-4 font-mono text-xs">{proj.stack.join(' / ')}</p>
                  )}
                </div>
              </div>
            ))}
          </article>
        ))}
      </div>
    </Secao>
  );
}

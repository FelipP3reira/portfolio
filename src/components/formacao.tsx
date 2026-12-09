import { portfolio } from '@/config/portfolio';
import { Secao } from './secao';

export function Formacao() {
  return (
    <Secao id="formacao" numero="05" titulo="Formação">
      <ul className="border-tinta border-t">
        {portfolio.formacao.map((item) => {
          const titulo = item.link ? (
            <a href={item.link} target="_blank" rel="noopener noreferrer" className="sublinhado">
              {item.titulo}
            </a>
          ) : (
            item.titulo
          );
          return (
            <li
              key={item.titulo}
              className="border-regua grid grid-cols-[5.5rem_1fr] gap-x-6 gap-y-1 border-b py-4 sm:grid-cols-[7rem_1fr_1fr]"
            >
              <span className="text-tinta-3 font-mono text-sm">{item.ano}</span>
              <span className="font-medium">{titulo}</span>
              <span className="text-tinta-2 col-start-2 sm:col-start-auto">{item.instituicao}</span>
            </li>
          );
        })}
      </ul>
      <p className="text-tinta-2 mt-6 font-mono text-sm">
        <span className="text-caneta">Idiomas</span> · {portfolio.idiomas.join(' · ')}
      </p>
    </Secao>
  );
}

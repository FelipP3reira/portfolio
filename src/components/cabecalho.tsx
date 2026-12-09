import { portfolio } from '@/config/portfolio';
import { AlternarTema } from './alternar-tema';
import { container } from './container';

const secoes = [
  { href: '#experiencia', rotulo: 'Experiência' },
  { href: '#projetos', rotulo: 'Projetos' },
  { href: '#stack', rotulo: 'Stack' },
  { href: '#contato', rotulo: 'Contato' },
];

// "Edição" do mês em que a página foi gerada: o site se diz atualizado sozinho.
function edicao(): string {
  return new Intl.DateTimeFormat('pt-BR', { month: '2-digit', year: 'numeric' }).format(new Date());
}

export function Cabecalho() {
  return (
    <div className="border-tinta border-b">
      <div
        className={`${container} flex items-center justify-between gap-6 py-3 font-mono text-[11px] tracking-[0.12em] uppercase`}
      >
        <p>
          <span className="font-semibold">{portfolio.perfil.nome}</span>
          <span className="text-tinta-3 hidden sm:inline"> — portfólio, ed. {edicao()}</span>
        </p>
        <nav aria-label="Seções" className="hidden gap-6 md:flex">
          {secoes.map((s) => (
            <a key={s.href} href={s.href} className="hover:text-caneta">
              {s.rotulo}
            </a>
          ))}
        </nav>
        <AlternarTema />
      </div>
    </div>
  );
}

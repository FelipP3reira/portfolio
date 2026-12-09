import { container } from './container';

interface SecaoProps {
  id: string;
  numero: string;
  titulo: string;
  nota?: string;
  children: React.ReactNode;
}

// Cada seção é uma folha do livro: régua cheia no topo, o rótulo numerado na
// coluna da esquerda e o conteúdo nas nove colunas da direita.
export function Secao({ id, numero, titulo, nota, children }: SecaoProps) {
  return (
    <section id={id} className="border-tinta scroll-mt-4 border-t">
      <div className={`${container} grid gap-x-8 gap-y-10 py-16 sm:py-24 md:grid-cols-12`}>
        <header className="md:col-span-3">
          <p className="text-caneta font-mono text-xs">§ {numero}</p>
          <h2 className="estreito mt-2 text-5xl leading-[0.9]">{titulo}</h2>
          {nota && <p className="text-tinta-3 mt-4 max-w-[28ch] text-sm leading-relaxed">{nota}</p>}
        </header>
        <div className="md:col-span-9">{children}</div>
      </div>
    </section>
  );
}

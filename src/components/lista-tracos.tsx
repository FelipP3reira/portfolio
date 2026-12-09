// Lista com travessão no lugar da bolinha: é como se anota num livro.
export function ListaTracos({ itens }: { itens: string[] }) {
  return (
    <ul className="space-y-2">
      {itens.map((item) => (
        <li
          key={item}
          className="before:text-tinta-3 relative pl-6 leading-relaxed before:absolute before:left-0 before:content-['—']"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

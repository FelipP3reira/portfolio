import { Experiencia } from '@/components/experiencia';
import { Formacao } from '@/components/formacao';
import { Habilidades } from '@/components/habilidades';
import { Hero } from '@/components/hero';
import { Projetos } from '@/components/projetos';
import { Rodape } from '@/components/rodape';
import { Sobre } from '@/components/sobre';

export default function Pagina() {
  return (
    <>
      <Hero />
      <main id="conteudo" className="mt-16 sm:mt-24">
        <Sobre />
        <Experiencia />
        <Projetos />
        <Habilidades />
        <Formacao />
      </main>
      <Rodape />
    </>
  );
}

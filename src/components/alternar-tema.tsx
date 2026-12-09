'use client';

import { useEffect, useState } from 'react';

type Tema = 'claro' | 'escuro';

// Troca papel/noite. O tema real já foi aplicado no <html> pelo script inline
// do layout (sem flash); aqui só lemos, alternamos e guardamos a escolha.
export function AlternarTema() {
  const [tema, setTema] = useState<Tema>('claro');

  useEffect(() => {
    setTema((document.documentElement.dataset.tema as Tema | undefined) ?? 'claro');
  }, []);

  function alternar() {
    const novo: Tema = tema === 'claro' ? 'escuro' : 'claro';
    document.documentElement.dataset.tema = novo;
    try {
      localStorage.setItem('tema', novo);
    } catch {
      // Modo privado sem storage: a troca vale só para esta sessão.
    }
    setTema(novo);
  }

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={tema === 'claro' ? 'Ativar tema escuro' : 'Ativar tema claro'}
      className="nao-imprimir hover:text-caneta flex items-center gap-1.5 uppercase"
    >
      <span className={tema === 'claro' ? 'text-tinta' : 'text-tinta-3'}>papel</span>
      <span className="text-tinta-3" aria-hidden>
        /
      </span>
      <span className={tema === 'escuro' ? 'text-tinta' : 'text-tinta-3'}>noite</span>
    </button>
  );
}

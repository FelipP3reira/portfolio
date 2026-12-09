import type { Metadata } from 'next';
import { Archivo, IBM_Plex_Mono } from 'next/font/google';

import { portfolio } from '@/config/portfolio';
import './globals.css';

// Archivo variável com o eixo de largura: a mesma família faz o corpo (normal)
// e os títulos (estreito e pesado). O Plex Mono fica com datas e números.
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-mono',
  display: 'swap',
});

// Aplica o tema salvo antes da primeira pintura, para não piscar. O padrão é o
// papel (claro); só muda se o visitante já escolheu a noite antes.
const scriptTema = `(function(){try{var t=localStorage.getItem('tema');document.documentElement.dataset.tema=(t==='claro'||t==='escuro')?t:'claro';}catch(e){}})();`;

const { perfil, links } = portfolio;

// Vercel expõe a URL de produção em VERCEL_PROJECT_PRODUCTION_URL; localmente
// cai no localhost. É a base para o OpenGraph resolver as URLs absolutas.
const urlBase = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';

const tituloPagina = `${perfil.nome} — Desenvolvedor Full Stack`;

export const metadata: Metadata = {
  metadataBase: new URL(urlBase),
  title: tituloPagina,
  description: perfil.titulo,
  authors: [{ name: perfil.nome, url: links.github }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    title: tituloPagina,
    description: perfil.titulo,
    siteName: perfil.nome,
  },
  twitter: {
    card: 'summary_large_image',
    title: tituloPagina,
    description: perfil.titulo,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      data-tema="claro"
      className={`${archivo.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
        <a
          href="#conteudo"
          className="bg-tinta text-papel sr-only px-4 py-2 font-mono text-sm focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60]"
        >
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}

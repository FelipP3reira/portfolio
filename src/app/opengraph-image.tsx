import { ImageResponse } from 'next/og';

import { portfolio } from '@/config/portfolio';

// Imagem que aparece quando o link é compartilhado (LinkedIn, etc). Gerada
// estática no build, no mesmo papel e tinta do site. O texto fica sem acentos
// de propósito: a fonte padrão do next/og não traz os glifos, e evitamos "tofu".
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${portfolio.perfil.nome} — Desenvolvedor Full Stack`;

const PAPEL = '#f1ede4';
const TINTA = '#161512';
const CANETA = '#b8321c';

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: PAPEL,
        color: TINTA,
        padding: '64px 80px',
        fontFamily: 'sans-serif',
        position: 'relative',
      }}
    >
      {/* Margem vermelha dupla do papel contábil. */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 36,
          width: 6,
          borderLeft: `2px solid ${CANETA}`,
          borderRight: `2px solid ${CANETA}`,
          opacity: 0.6,
        }}
      />
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: 'monospace',
          fontSize: 22,
          borderBottom: `2px solid ${TINTA}`,
          paddingBottom: 16,
        }}
      >
        <span>DESENVOLVEDOR FULL STACK / BACKEND</span>
        <span style={{ color: CANETA }}>PORTFOLIO</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 120, fontWeight: 800, lineHeight: 0.95, letterSpacing: -3 }}>
          FELIPE
        </div>
        <div
          style={{
            fontSize: 120,
            fontWeight: 800,
            lineHeight: 0.95,
            letterSpacing: -3,
            color: CANETA,
          }}
        >
          PEREIRA
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {/* Régua dupla feita com duas linhas: o next/og não desenha border double. */}
        <div style={{ height: 2, backgroundColor: TINTA }} />
        <div style={{ height: 2, backgroundColor: TINTA, marginTop: 3 }} />
        <div style={{ fontFamily: 'monospace', fontSize: 24, paddingTop: 18 }}>
          PHP/Laravel · Node/TS · Python · C#/.NET · PostgreSQL
        </div>
      </div>
    </div>,
    size,
  );
}

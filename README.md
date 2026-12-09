# Portfólio — Felipe Pereira

Meu site de portfólio: uma vitrine dos projetos e da carreira, pensada para um
recrutador entender quem eu sou em menos de dois minutos. O próprio site é uma
amostra do trabalho: composto como um livro-razão, em papel, tinta e caneta
vermelha, rápido e sem template.

## Stack

- **Next.js (App Router) + TypeScript** estrito, deploy na Vercel
- **Tailwind CSS** (v4, sem config em JS — tokens no CSS)
- **Archivo** (variável, com eixo de largura) e **IBM Plex Mono** via
  `next/font/google`, baixadas no build e servidas pelo próprio site
- Nenhuma biblioteca de componentes: setas e marcadores são tipografia
- Sem banco: os projetos vêm da **API pública do GitHub**; o resto de um config
  tipado no repo

## Como rodar

```bash
npm install
cp .env.example .env      # GITHUB_TOKEN é opcional
npm run dev               # http://localhost:3000
```

## Editando o conteúdo

Tudo que é seu vive em [`src/config/portfolio.ts`](src/config/portfolio.ts):
bio, experiência, números do topo, projetos em destaque (com título e descrição
próprios), o índice de outros repositórios, projetos sem repositório público
(cliente ou pessoal), stack e formação. Nenhum texto fica preso em componente.

## Decisões

**Sem banco, dados do GitHub no servidor.** Os projetos são buscados da API do
GitHub em tempo de build, com revalidação (ISR) de 1 hora. O token, quando
existe, sobe o limite de 60 para 5000 req/h; sem ele, o cache segura o limite
não autenticado. Se a API falhar, a página não quebra — cai para os destaques
do config.

**Livro-razão em vez de cards.** Nada de grade de cards com brilho: cada seção
é uma folha com régua cheia no topo, rótulo numerado à esquerda e conteúdo à
direita. A régua dupla fecha um bloco (como o total de um balanço), a margem
vermelha corre pela esquerda e a foto é impressa em preto e branco no papel. Dois
temas, papel (padrão) e noite, trocados por `data-tema` no `<html>`; as cores
vivem em variáveis CSS em `globals.css`.

**Destaque e índice.** Os destaques aparecem com a descrição inteira; o resto
entra num índice compacto que abre com `<details>`, sem JavaScript.

## Estado

Em construção, por fatias:

- [x] Bootstrap: Next + TS + Tailwind v4, fontes, tema escuro/ciano, config
      tipado, metadata base
- [x] Projetos: busca do GitHub (cache + fallback) e o grid de cards
- [x] Hero e Sobre
- [x] Habilidades, Certificados e Rodapé/Contato
- [x] Acabamento: imagem OG, sitemap/robots, passe de acessibilidade e Lighthouse

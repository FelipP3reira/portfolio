import { portfolio, type RepoNaVitrine } from '@/config/portfolio';
import type { LinguagensGitHub, Projeto, RepoGitHub } from './github-tipos';

// Roda só no servidor (usa o token do env). Chamado de Server Components.

const API = 'https://api.github.com';
// Cache de 1 hora: no build e depois via ISR. Segura o limite de 60 req/h da
// API não autenticada — sem token, o site ainda funciona.
const REVALIDAR = 3600;
// Quantas tags de linguagem mostrar por card, as de maior peso primeiro.
const MAX_LINGUAGENS = 6;

function cabecalhos(): Record<string, string> {
  const base: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    // O GitHub exige User-Agent; sem ele a requisição é recusada.
    'User-Agent': `portfolio-${portfolio.usuarioGitHub}`,
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    base.Authorization = `Bearer ${token}`;
  }
  return base;
}

async function pegar<T>(url: string): Promise<T | null> {
  try {
    const resposta = await fetch(url, {
      headers: cabecalhos(),
      next: { revalidate: REVALIDAR },
    });
    if (!resposta.ok) {
      return null;
    }
    return (await resposta.json()) as T;
  } catch {
    // Rede fora, limite estourado, JSON inválido: o chamador decide o fallback.
    return null;
  }
}

// A ordem dos destaques no config é a ordem exibida no topo.
function indiceDestaque(nome: string): number {
  return portfolio.destaques.findIndex((d) => d.repo === nome);
}

function noIndice(nome: string): RepoNaVitrine | undefined {
  return portfolio.indice.find((d) => d.repo === nome);
}

// Allowlist: aparece quem é destaque ou está no índice. O resto (exercícios de
// curso, o próprio site) fica fora sem precisar listar cada um.
function deveMostrar(repo: RepoGitHub): boolean {
  return indiceDestaque(repo.name) >= 0 || noIndice(repo.name) !== undefined;
}

async function linguagensDo(repo: RepoGitHub): Promise<string[]> {
  const dados = await pegar<LinguagensGitHub>(repo.languages_url);
  if (!dados) {
    // Se o endpoint de linguagens falhar, cai na linguagem principal do repo.
    return repo.language ? [repo.language] : [];
  }
  return Object.entries(dados)
    .sort(([, a], [, b]) => b - a)
    .slice(0, MAX_LINGUAGENS)
    .map(([nome]) => nome);
}

function normalizar(repo: RepoGitHub, linguagens: string[]): Projeto {
  const idx = indiceDestaque(repo.name);
  const config = idx >= 0 ? portfolio.destaques[idx] : noIndice(repo.name);
  return {
    nome: repo.name,
    titulo: config?.titulo,
    descricao: config?.descricao ?? repo.description,
    url: repo.html_url,
    demo: repo.homepage && repo.homepage.trim() !== '' ? repo.homepage : null,
    linguagens,
    estrelas: repo.stargazers_count,
    atualizadoEm: repo.pushed_at,
    destaque: idx >= 0,
    status: config?.status,
  };
}

// Peso de cada grupo entre os destaques: trabalho de cliente abre a lista
// (software entregue diz mais a quem recruta do que projeto de estudo), depois
// os repositórios na ordem do config, e por fim os projetos pessoais fechados.
function grupo(p: Projeto): number {
  if (p.origem === 'cliente') return 0;
  if (p.origem === 'pessoal') return 2;
  return 1;
}

function ordenar(a: Projeto, b: Projeto): number {
  if (a.destaque !== b.destaque) return a.destaque ? -1 : 1;

  if (a.destaque && b.destaque) {
    if (grupo(a) !== grupo(b)) return grupo(a) - grupo(b);
    return indiceDestaque(a.nome) - indiceDestaque(b.nome);
  }

  // No índice, vale a ordem em que você listou no config.
  const ordemA = portfolio.indice.findIndex((d) => d.repo === a.nome);
  const ordemB = portfolio.indice.findIndex((d) => d.repo === b.nome);
  return ordemA - ordemB;
}

// Sem a API: monta o mínimo a partir do config para a página não quebrar. É o
// "modo offline" — some assim que a API responder de novo.
function fallbackDoConfig(): Projeto[] {
  const montar = (d: RepoNaVitrine, destaque: boolean): Projeto => ({
    nome: d.repo,
    titulo: d.titulo,
    descricao: d.descricao ?? null,
    url: `https://github.com/${portfolio.usuarioGitHub}/${d.repo}`,
    demo: null,
    linguagens: [],
    estrelas: 0,
    atualizadoEm: '',
    destaque,
    status: d.status,
  });
  return [
    ...portfolio.destaques.map((d) => montar(d, true)),
    ...portfolio.indice.map((d) => montar(d, false)),
  ];
}

// Projetos sem repositório público entram pelo config: não há o que buscar na
// API. Todos sobem como destaque.
function projetosPrivados(): Projeto[] {
  return portfolio.projetosPrivados.map((p) => ({
    nome: p.nome,
    descricao: p.descricao,
    url: null,
    demo: p.demo ?? null,
    linguagens: p.stack,
    estrelas: 0,
    atualizadoEm: '',
    destaque: true,
    origem: p.origem,
    status: p.status,
  }));
}

export interface ResultadoProjetos {
  projetos: Projeto[];
  // true quando a API não respondeu e caímos no config.
  offline: boolean;
}

export async function buscarProjetos(): Promise<ResultadoProjetos> {
  const repos = await pegar<RepoGitHub[]>(
    `${API}/users/${portfolio.usuarioGitHub}/repos?per_page=100&sort=pushed`,
  );

  if (!repos) {
    // Mesmo sem a API, o trabalho de cliente aparece: ele não depende dela.
    const projetos = [...projetosPrivados(), ...fallbackDoConfig()];
    projetos.sort(ordenar);
    return { projetos, offline: true };
  }

  const visiveis = repos.filter(deveMostrar);
  const doGitHub = await Promise.all(
    visiveis.map(async (repo) => normalizar(repo, await linguagensDo(repo))),
  );

  const projetos = [...doGitHub, ...projetosPrivados()];
  projetos.sort(ordenar);

  return { projetos, offline: false };
}

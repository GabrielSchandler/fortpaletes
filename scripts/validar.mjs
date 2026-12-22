// Validações automáticas do site. Uso: node scripts/validar.mjs   (sai com código 1 se algo falhar)
// 1) regra do seletor de modelos; 2) cards do index.html x conteudo/dados.mjs; 3) links, âncoras, imagens e WhatsApp;
// 4) texto que não pode ir ao ar; 5) coerência de noindex/robots/sitemap.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { CONTATO, MODELOS } from '../conteudo/dados.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const { classificar, resumir } = require('../assets/js/filtro.js');

let falhas = 0;
const ok = (msg) => console.log('  ok   ' + msg);
const falha = (msg) => { falhas++; console.log('  FALHA ' + msg); };
const confere = (cond, msg) => (cond ? ok(msg) : falha(msg));
const ler = (rel) => fs.readFileSync(path.join(raiz, rel), 'utf8');
const existe = (rel) => fs.existsSync(path.join(raiz, rel));

// ---------- 1. Seletor ----------
console.log('\n1. Seletor de modelos');
const valores = { entradas: ['', '2', '4'], rev: ['', 'sim', 'nao'], uso: ['', 'geral', 'pbr', 'eur', 'bobina'] };
let combos = 0, violacoes = [];
for (const e of valores.entradas) for (const r of valores.rev) for (const u of valores.uso) {
  combos++;
  const f = { entradas: e, rev: r, uso: u };
  const res = resumir(MODELOS, f);
  if (res.ok.length + res.validar.length + res.fora.length !== MODELOS.length) violacoes.push(`${JSON.stringify(f)}: soma diferente do total`);
  for (const m of res.ok) for (const a of ['entradas', 'rev', 'uso']) {
    if (f[a] && m[a] !== f[a]) violacoes.push(`${JSON.stringify(f)}: ${m.nome} marcado compatível, mas ${a}=${m[a]}`);
  }
  for (const m of res.validar) {
    const incerto = ['entradas', 'rev', 'uso'].some((a) => f[a] && m[a] === '?');
    if (!incerto) violacoes.push(`${JSON.stringify(f)}: ${m.nome} em "a validar" sem atributo desconhecido`);
  }
  for (const m of res.fora) {
    const contradiz = ['entradas', 'rev', 'uso'].some((a) => f[a] && m[a] !== '?' && m[a] !== f[a]);
    if (!contradiz) violacoes.push(`${JSON.stringify(f)}: ${m.nome} excluído sem contradição`);
  }
}
confere(violacoes.length === 0, `${combos} combinações respeitam a regra (compatível só com dado confirmado)` + (violacoes.length ? '\n         ' + violacoes.slice(0, 5).join('\n         ') : ''));

const nomes = (l) => l.map((m) => m.nome).join(', ');
const casos = [
  [{ entradas: '', rev: '', uso: '' }, 10, 0, 0, 'estado inicial'],
  [{ entradas: '4', rev: '', uso: '' }, 3, 3, 4, '4 entradas (antes o site dizia 6 compatíveis)'],
  [{ entradas: '4', rev: 'sim', uso: '' }, 1, 3, 6, '4 entradas + reversível'],
  [{ entradas: '', rev: '', uso: 'pbr' }, 2, 0, 8, 'uso PBR'],
  [{ entradas: '2', rev: '', uso: 'pbr' }, 0, 2, 8, '2 entradas + PBR (sem confirmado)'],
  [{ entradas: '4', rev: 'sim', uso: 'eur' }, 0, 0, 10, '4 entradas + reversível + EUR (sem resultado)'],
];
for (const [f, nOk, nVal, nFora, nome] of casos) {
  const r = resumir(MODELOS, f);
  confere(r.ok.length === nOk && r.validar.length === nVal && r.fora.length === nFora,
    `${nome}: ${r.ok.length} confirmados · ${r.validar.length} a validar · ${r.fora.length} fora` +
    (r.ok.length ? ` [${nomes(r.ok)}]` : ''));
}

// ---------- 2. Cards x dados ----------
console.log('\n2. Cards do index.html x conteudo/dados.mjs');
const home = ler('index.html');
const cards = [...home.matchAll(/<li class="card" data-id="([^"]+)" data-entradas="([^"]+)" data-rev="([^"]+)" data-uso="([^"]+)"/g)];
confere(cards.length === MODELOS.length, `${cards.length} cards no HTML, ${MODELOS.length} modelos em dados.mjs`);
for (const m of MODELOS) {
  const c = cards.find((x) => x[1] === m.id);
  confere(!!c && c[2] === m.entradas && c[3] === m.rev && c[4] === m.uso, `card ${m.nome} bate com os dados`);
  confere(existe(`assets/img/produtos/${m.img}.webp`), `imagem de ${m.nome} existe`);
}
const opcoesSel = [...home.matchAll(/<option>([^<]+)<\/option>/g)].map((x) => x[1]);
confere(MODELOS.every((m) => opcoesSel.includes(m.nome)), 'formulário lista todos os modelos');

// ---------- 3. Links, âncoras, imagens, WhatsApp ----------
console.log('\n3. Links, âncoras, imagens e WhatsApp');
const paginas = ['index.html', '404.html', 'blog/index.html', 'politica-de-privacidade/index.html',
  ...fs.readdirSync(path.join(raiz, 'blog'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => `blog/${d.name}/index.html`)];
const ids = (html) => new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
const idsHome = ids(home);
let problemas = [];
for (const rel of paginas) {
  const html = ler(rel);
  const base = path.posix.dirname(rel);
  for (const m of html.matchAll(/\b(?:href|src|srcset)="([^"]+)"/g)) {
    let u = m[1].trim().split(/\s+/)[0];
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(u)) {
      if (u.startsWith('https://wa.me/') && !u.startsWith(`https://wa.me/${CONTATO.wa}`)) problemas.push(`${rel}: WhatsApp diferente do cadastrado (${u.slice(0, 40)})`);
      if (u.startsWith('tel:') && u !== `tel:${CONTATO.tel}`) problemas.push(`${rel}: telefone diferente do cadastrado (${u})`);
      if (u.startsWith('mailto:') && !u.startsWith(`mailto:${CONTATO.email}`)) problemas.push(`${rel}: e-mail diferente do cadastrado (${u})`);
      continue;
    }
    const [alvoBruto, ancora] = u.split('#'); const alvo = alvoBruto.split('?')[0];
    let arq = alvo === '' ? rel : alvo.startsWith('/') ? alvo.slice(1) : path.posix.normalize(path.posix.join(base, alvo));
    if (arq === '' || arq.endsWith('/')) arq += 'index.html';
    if (!existe(arq)) {
      // mídia opcional (fotos de ambiente e vídeo) ainda não entregue pela Fort
      if (/assets\/(img\/ambiente|video)\//.test(arq)) continue;
      problemas.push(`${rel}: arquivo não existe → ${u}`);
      continue;
    }
    if (ancora && arq === 'index.html' && !idsHome.has(ancora)) problemas.push(`${rel}: âncora inexistente → ${u}`);
    if (ancora && arq === rel && !ids(html).has(ancora)) problemas.push(`${rel}: âncora inexistente → ${u}`);
  }
}
confere(problemas.length === 0, `${paginas.length} páginas: links, âncoras, imagens, WhatsApp, telefone e e-mail` + (problemas.length ? '\n         ' + problemas.slice(0, 12).join('\n         ') : ''));

const semAlt = [...home.matchAll(/<img\b(?![^>]*\balt=)[^>]*>/g)];
confere(semAlt.length === 0, 'toda imagem do index.html tem atributo alt');
const semDim = [...home.matchAll(/<img\b(?![^>]*\bwidth=)[^>]*>/g)];
confere(semDim.length === 0, 'toda imagem do index.html tem dimensões explícitas (evita salto de layout)');

// ---------- 4. Texto que não pode ir ao ar ----------
console.log('\n4. Conteúdo sem aprovação');
const proibidos = [
  [/\b30\+|mais de 30 anos|há 30 anos/i, 'número de anos de mercado (divergente entre as fontes)'],
  [/\b100\s?%/, 'afirmação absoluta "100%"'],
  [/sem produtos químicos/i, 'afirmação ambiental absoluta'],
  [/homologados? pela ABRAS/i, 'homologação PBR sem documento'],
  [/ano a confirmar|em validação|a confirmar com a Fort/i, 'placeholder visível'],
  [/FSC/, 'selo FSC sem licença confirmada'],
];
const visivel = (html) => html.replace(/<!--[\s\S]*?-->/g, '').replace(/<script[\s\S]*?<\/script>/g, '');
for (const rel of ['index.html']) {
  const txt = visivel(ler(rel));
  for (const [re, desc] of proibidos) confere(!re.test(txt), `${rel}: sem ${desc}`);
}

// ---------- 5. Prévia, robots e sitemap ----------
console.log('\n5. Prévia, robots e sitemap');
const robots = ler('robots.txt');
const previa = /Disallow: \//.test(robots);
for (const rel of paginas) {
  const temNoindex = /name="robots" content="noindex/.test(ler(rel));
  if (temNoindex !== previa) falha(`${rel}: noindex (${temNoindex}) não combina com o robots.txt (${previa ? 'bloqueado' : 'liberado'})`);
}
ok(`todas as páginas seguem o modo ${previa ? 'PRÉVIA (noindex + Disallow)' : 'PUBLICAÇÃO (index + Allow)'}`);
const sitemap = ler('sitemap.xml');
confere(!sitemap.includes('404'), 'sitemap sem a página 404');
confere(paginas.filter((p) => p !== '404.html').every((p) => sitemap.includes('/' + p.replace(/index\.html$/, ''))), 'sitemap lista todas as páginas');

console.log(falhas ? `\n${falhas} FALHA(S).` : '\nTudo certo.');
process.exit(falhas ? 1 : 0);

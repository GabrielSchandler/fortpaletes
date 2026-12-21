// Monta o blog, a política de privacidade e o sitemap. Uso: node scripts/montar.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { artigos, privacidade, WA } from '../conteudo/artigos.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://fortpaletes.com.br';
const msgGeral = encodeURIComponent('Olá! Vim pelo site e quero um orçamento de paletes.');

const grava = (rel, texto) => {
  const arq = path.join(raiz, rel);
  fs.mkdirSync(path.dirname(arq), { recursive: true });
  fs.writeFileSync(arq, texto);
  console.log('gerado', rel);
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const data = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });

// p = prefixo para voltar à raiz ('../' ou '../../')
function pagina({ p, titulo, descricao, caminho, corpo, extraHead = '' }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(titulo)} | Fort Paletes</title>
<meta name="description" content="${esc(descricao)}">
<meta name="theme-color" content="#262626">
<!-- PRÉVIA: remover a linha abaixo quando a gerência da Fort aprovar a publicação -->
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="${SITE}${caminho}">
<meta property="og:type" content="article">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:image" content="${SITE}/assets/img/matriz.jpg">
<link rel="preload" href="${p}assets/fonts/bricolage-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${p}assets/css/site.css">
<script>document.documentElement.className='js';setTimeout(function(){if(!window.__fort)document.documentElement.classList.add('sem-js-ok')},2500);</script>
${extraHead}
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<nav class="nav" aria-label="Principal">
  <a class="nav-logo" href="${p}" aria-label="Fort Paletes, ir à página inicial"><img src="${p}assets/img/marca/logo-branco.png" width="106" height="40" alt="Fort Paletes"></a>
  <ul>
    <li><a href="${p}#modelos">Modelos</a></li>
    <li><a href="${p}#servicos">Serviços</a></li>
    <li><a href="${p}#sustentabilidade">Sustentabilidade</a></li>
    <li><a href="${p}#historia">História</a></li>
    <li><a href="${p}blog/">Guia técnico</a></li>
    <li><a href="${p}#contato">Contato</a></li>
  </ul>
  <a class="btn btn-verde" href="${WA}${msgGeral}">Orçar no WhatsApp</a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu-painel">Menu</button>
</nav>
<div class="menu-painel" id="menu-painel" hidden>
  <a href="${p}#modelos">Modelos</a>
  <a href="${p}#servicos">Serviços</a>
  <a href="${p}#sustentabilidade">Sustentabilidade</a>
  <a href="${p}#historia">História</a>
  <a href="${p}blog/">Guia técnico</a>
  <a href="${p}#contato">Contato</a>
</div>
<main id="conteudo">
${corpo}
</main>
<footer class="rodape">
  <div class="grade rod-grade">
    <div class="rod-contatos">
      <a href="https://wa.me/5515996191239" target="_blank" rel="noopener">(15) 99619-1239</a>
      <a href="tel:+551535324754">(15) 3532-4754</a>
      <a href="mailto:contato@fortpaletes.com.br">contato@fortpaletes.com.br</a>
    </div>
    <nav class="rod-links" aria-label="Rodapé">
      <div><h3>A página</h3><a href="${p}#modelos">Modelos</a><a href="${p}#servicos">Serviços</a><a href="${p}#sustentabilidade">Sustentabilidade</a><a href="${p}#historia">História</a></div>
      <div><h3>Fort</h3><a href="${p}blog/">Guia técnico</a><a href="https://www.instagram.com/fortpaletes/" target="_blank" rel="noopener">Instagram</a><a href="https://br.linkedin.com/company/fort-industria-e-comercio-de-embalagens-ltda" target="_blank" rel="noopener">LinkedIn</a></div>
    </nav>
  </div>
  <div class="rod-legal">
    <span>© <span id="ano">2026</span> Fort Indústria e Comércio de Embalagens Ltda. Itararé e Itatinga, SP.</span>
    <span><a href="${p}politica-de-privacidade/">Política de privacidade</a> · <a href="#conteudo">Voltar ao topo</a></span>
  </div>
  <span class="rod-marca" aria-hidden="true">FORT.</span>
</footer>
<div class="barra-celular" role="group" aria-label="Contato rápido">
  <a class="btn btn-verde" href="${WA}${msgGeral}">Orçar no WhatsApp</a>
  <a class="btn btn-papel" href="tel:+551535324754">Ligar</a>
</div>
<script src="${p}assets/js/site.js" defer></script>
</body>
</html>
`;
}

const rascunho = `<p class="aviso-rascunho"><strong>Rascunho para validação.</strong> Normas, medidas e afirmações técnicas deste texto precisam ser conferidas na fonte oficial e aprovadas pela Fort antes da publicação.</p>`;

// --- artigos ---
for (const a of artigos) {
  const ld = {
    '@context': 'https://schema.org', '@type': 'Article', headline: a.titulo, description: a.descricao,
    datePublished: a.data, inLanguage: 'pt-BR',
    author: { '@type': 'Organization', name: 'Fort Paletes' },
    publisher: { '@type': 'Organization', name: 'Fort Paletes' },
    mainEntityOfPage: `${SITE}/blog/${a.slug}/`,
  };
  const corpo = `<article class="pagina">
  <div class="miolo">
    <h1 class="rv">${esc(a.titulo)}</h1>
    <p class="meta rv" style="--i:1">${data(a.data)} · ${a.leitura} de leitura · <a href="../">Voltar ao guia técnico</a></p>
    <div class="tile capa rv ${a.tom}" style="--i:2"><img src="../../assets/img/${a.imagem}" width="450" height="300" alt=""></div>
    ${rascunho}
    <div class="texto rv" style="--i:3">${a.corpo}</div>
    <div class="cta-artigo rv">
      <p>${esc(a.cta.texto)}</p>
      <a class="btn" href="${WA}${encodeURIComponent(a.cta.msg)}" target="_blank" rel="noopener">Falar no WhatsApp</a>
    </div>
  </div>
</article>`;
  grava(`blog/${a.slug}/index.html`, pagina({
    p: '../../', titulo: a.titulo, descricao: a.descricao, caminho: `/blog/${a.slug}/`, corpo,
    extraHead: `<script type="application/ld+json">${JSON.stringify(ld)}</script>`,
  }));
}

// --- índice do blog ---
const cartoes = artigos.map((a, i) => `<a class="post rv" href="${a.slug}/" style="--i:${i}">
  <div class="tile ${a.tom}"><img src="../assets/img/${a.imagem}" width="450" height="300" loading="lazy" alt=""></div>
  <h2 class="h3-post">${esc(a.titulo)}</h2>
  <p>${esc(a.resumo)}</p>
  <span class="mais">Ler o artigo · ${a.leitura}</span>
</a>`).join('\n');
grava('blog/index.html', pagina({
  p: '../', titulo: 'Guia técnico', caminho: '/blog/',
  descricao: 'Artigos da Fort Paletes sobre PBR, longarina e bloco, ISPM-15 e outros temas técnicos para quem compra e usa paletes de madeira.',
  corpo: `<section class="pagina">
  <div class="miolo" style="max-width:none">
    <h1 class="rv">Guia técnico.</h1>
    <p class="lead rv" style="margin-top:20px;--i:1">Normas, padrões e escolhas de quem compra, usa e exporta com paletes de madeira.</p>
    <div class="lista-posts">
${cartoes}
    </div>
  </div>
</section>`,
}));

// --- privacidade ---
grava('politica-de-privacidade/index.html', pagina({
  p: '../', titulo: privacidade.titulo, descricao: privacidade.descricao, caminho: '/politica-de-privacidade/',
  corpo: `<section class="pagina">
  <div class="miolo">
    <h1 class="rv">${privacidade.titulo}</h1>
    ${rascunho.replace('Normas, medidas e afirmações técnicas deste texto precisam ser conferidas na fonte oficial', 'Este texto precisa ser revisado por quem responde pela Fort em matéria de proteção de dados')}
    <div class="texto rv" style="--i:2">${privacidade.corpo}</div>
  </div>
</section>`,
}));

// --- sitemap ---
const urls = ['/', '/blog/', ...artigos.map((a) => `/blog/${a.slug}/`), '/politica-de-privacidade/'];
grava('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`);

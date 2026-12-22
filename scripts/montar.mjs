// Monta o blog, a política de privacidade e o sitemap. Uso: node scripts/montar.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { artigos, privacidade, WA } from '../conteudo/artigos.mjs';
import { CONTATO, MODELOS, SERVICOS, MSG_GERAL, wa } from '../conteudo/dados.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://fortpaletes.com.br';
const msgGeral = encodeURIComponent(MSG_GERAL);

// PRÉVIA: enquanto a gerência da Fort não aprovar, todas as páginas saem com noindex e o robots.txt bloqueia.
// Para a publicação final (só após o aceite): FORT_PUBLICAR=1 node scripts/montar.mjs
const PREVIA = process.env.FORT_PUBLICAR !== '1';
const META_ROBOTS = PREVIA
  ? '<meta name="robots" content="noindex, nofollow">'
  : '<meta name="robots" content="index, follow">';

const NAV = (p) => [
  [`${p}#modelos`, 'Produtos'],
  [`${p}#servicos`, 'Serviços'],
  [`${p}#tecnologia`, 'Tecnologia'],
  [`${p}#sustentabilidade`, 'Sustentabilidade'],
  [`${p}#qualidade`, 'Qualidade'],
  [`${p}blog/`, 'Guia técnico'],
  [`${p}#contato`, 'Contato'],
];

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
${META_ROBOTS}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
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
${NAV(p).map(([h, t]) => `    <li><a href="${h}">${t}</a></li>`).join('\n')}
  </ul>
  <a class="btn btn-verde" href="${WA}${msgGeral}">Orçar no WhatsApp</a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu-painel">Menu</button>
</nav>
<div class="menu-painel" id="menu-painel" hidden>
${NAV(p).map(([h, t]) => `  <a href="${h}">${t}</a>`).join('\n')}
</div>
<main id="conteudo">
${corpo}
</main>
<footer class="rodape">
  <div class="grade rod-grade">
    <div class="rod-contatos">
      <a href="${wa()}" target="_blank" rel="noopener">${CONTATO.waExibe}</a>
      <a href="tel:${CONTATO.tel}">${CONTATO.telExibe}</a>
      <a href="mailto:${CONTATO.email}">${CONTATO.email}</a>
    </div>
    <nav class="rod-links" aria-label="Rodapé">
      <div><p class="rod-tit">O site</p>${NAV(p).slice(0, 5).map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div>
      <div><p class="rod-tit">Fort</p><a href="${p}blog/">Guia técnico</a><a href="https://www.instagram.com/fortpaletes/" target="_blank" rel="noopener">Instagram</a><a href="https://br.linkedin.com/company/fort-industria-e-comercio-de-embalagens-ltda" target="_blank" rel="noopener">LinkedIn</a></div>
    </nav>
  </div>
  <div class="rod-legal">
    <span>© <span id="ano">2026</span> ${CONTATO.razao}${CONTATO.cnpj ? ' · CNPJ ' + CONTATO.cnpj : ''}. Itararé e Itatinga, SP.</span>
    <span><a href="${p}politica-de-privacidade/">Política de privacidade</a> · <a href="#conteudo">Voltar ao topo</a></span>
  </div>
  <span class="rod-marca" aria-hidden="true">FORT.</span>
</footer>
<nav class="barra-celular" aria-label="Contato rápido">
  <a class="btn btn-verde" href="${WA}${msgGeral}">Orçar no WhatsApp</a>
  <a class="btn btn-papel" href="tel:${CONTATO.tel}">Ligar</a>
</nav>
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

// --- 404 ---
grava('404.html', pagina({
  p: '/', titulo: 'Página não encontrada', caminho: '/404.html',
  descricao: 'A página que você procura não existe ou mudou de endereço.',
  corpo: `<section class="pagina">
  <div class="miolo">
    <h1 class="rv">Não encontramos esta página.</h1>
    <div class="texto rv" style="--i:1">
      <p>O endereço pode ter mudado. Volte para a <a href="/">página inicial</a>, veja os <a href="/#modelos">modelos de palete</a> ou fale com o comercial.</p>
    </div>
    <div class="cta-artigo rv">
      <p>Precisa de um orçamento de paletes?</p>
      <a class="btn" href="${wa(MSG_GERAL)}" target="_blank" rel="noopener">Falar no WhatsApp</a>
    </div>
  </div>
</section>`,
}));

// --- peças da página inicial que vêm de conteudo/dados.mjs ---
const esc2 = esc;
const mensagemModelo = (m) => `Olá! Vim pelo site e quero orçamento do ${m.nome}.`;
const mensagemFicha = (m) => `Olá! Vim pelo site e preciso da ficha técnica do ${m.nome}.`;

const cartoes_modelos = MODELOS.map((m, i) => `    <li class="card" data-id="${m.id}" data-entradas="${m.entradas}" data-rev="${m.rev}" data-uso="${m.uso}" data-modelo="${esc2(m.nome)}">
      <div class="tile t${(i % 3) + 1}"><img src="assets/img/produtos/${m.img}.webp" width="${m.w}" height="${m.h}" loading="lazy" decoding="async" alt="${esc2(m.alt)}"></div>
      <h3>${esc2(m.nome)}</h3>
      <p class="fatos">${esc2(m.fatos)}</p>
      <p class="validar-nota" hidden>Dado técnico em confirmação. Consulte a engenharia da Fort antes de decidir.</p>
      <div class="card-acoes">
        <a class="link" href="#contato" data-modelo="${esc2(m.nome)}">Orçar este modelo</a>
        <a class="link" href="${wa(mensagemFicha(m))}" target="_blank" rel="noopener" data-produto="${m.id}">Ficha técnica</a>
      </div>
    </li>`).join('\n');

const bloco_cards = `${cartoes_modelos}
    <li class="grupo-validar" hidden>
      <h3>A validar com a engenharia</h3>
      <p>Estes modelos ainda não têm todos os dados confirmados para a sua seleção. Não os trate como compatíveis sem falar com o comercial.</p>
    </li>
    <li class="card-nota card-fixo">
      <h3>Medidas e carga de cada modelo</h3>
      <p>Dimensões, carga e peso saem na ficha técnica, enviada pelo comercial.</p>
      <a class="link" href="${wa('Olá! Vim pelo site e preciso da ficha técnica dos paletes.')}" target="_blank" rel="noopener">Pedir a ficha técnica</a>
    </li>
    <li class="card-nota card-fixo card-duvida">
      <h3>Ainda não sei o modelo</h3>
      <p>Conte o que você movimenta e a quantidade. Indicamos o palete.</p>
      <a class="link" href="#contato" data-modelo="">Pedir indicação</a>
    </li>`;

const opcoes_form = `<option value="">Ainda não sei: quero ajuda para escolher</option>
          <optgroup label="Modelos">
${MODELOS.map((m) => `            <option>${esc2(m.nome)}</option>`).join('\n')}
          </optgroup>
          <optgroup label="Serviços">
${SERVICOS.map((s) => `            <option>${esc2(s.opcao)}</option>`).join('\n')}
          </optgroup>`;

const troca = (html, nome, miolo) => {
  const re = new RegExp(`(<!--@${nome}-->)[\\s\\S]*?(<!--/@${nome}-->)`);
  if (!re.test(html)) throw new Error(`marcador @${nome} não encontrado no index.html`);
  return html.replace(re, (_, a, b) => `${a}\n${miolo}\n    ${b}`);
};

// Serviços: a foto só entra se o arquivo existir (evita imagem quebrada e erro no console)
const tem = (rel) => fs.existsSync(path.join(raiz, rel));
const bloco_servicos = SERVICOS.map((sv, i) => `    <li class="srv rv"${i ? ` style="--i:${i}"` : ''}>
${tem('assets/img/ambiente/' + sv.foto) ? `      <div class="srv-foto"><img src="assets/img/ambiente/${sv.foto}" width="1600" height="900" loading="lazy" decoding="async" alt="${esc2(sv.fotoAlt)}"></div>\n` : ''}      <h3>${esc2(sv.nome)}</h3>
      <p>${esc2(sv.desc)}</p>
      <a class="btn btn-verde" href="${wa(sv.msg)}" target="_blank" rel="noopener" data-servico="${sv.id}">${esc2(sv.botao)}</a>
    </li>`).join('\n');

// Vídeo: as fontes e o botão do vídeo completo só entram se os arquivos existirem
const fontes = [['webm', 'video/webm'], ['mp4', 'video/mp4']].filter(([e]) => tem(`assets/video/institucional-loop.${e}`));
const bloco_video = fontes.length
  ? `<video id="video-loop" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" poster="assets/img/matriz.webp">
${fontes.map(([e, t]) => `      <source src="assets/video/institucional-loop.${e}" type="${t}">`).join('\n')}
    </video>
    <button class="pausa" type="button" id="pausar-video" aria-pressed="false" hidden>Pausar vídeo</button>`
  : '<!-- sem vídeo: salve assets/video/institucional-loop.mp4 e .webm e rode node scripts/montar.mjs -->';
const bloco_dialogo = tem('assets/video/institucional.mp4')
  ? `<dialog class="dlg" id="dlg-video" aria-label="Vídeo institucional da Fort Paletes">
  <video controls playsinline preload="none" src="assets/video/institucional.mp4"></video>
  <form method="dialog"><button aria-label="Fechar o vídeo">Fechar</button></form>
</dialog>`
  : '<!-- sem vídeo completo: salve assets/video/institucional.mp4 e rode node scripts/montar.mjs -->';
const bloco_btn_video = tem('assets/video/institucional.mp4')
  ? '<button class="link" type="button" id="abrir-video">Assistir ao vídeo completo</button>' : '';

let home = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
home = troca(home, 'cards', bloco_cards);
home = troca(home, 'servicos', bloco_servicos);
home = troca(home, 'video', `    ${bloco_video}`);
home = troca(home, 'dialogo', bloco_dialogo);
home = troca(home, 'btn-video', bloco_btn_video);
home = troca(home, 'opcoes-form', `          ${opcoes_form}`);
home = home.replace(/(<!--@robots-->)[\s\S]*?(<!--\/@robots-->)/, `$1\n${META_ROBOTS}\n$2`);
fs.writeFileSync(path.join(raiz, 'index.html'), home);
console.log('atualizado index.html (cards, opções do formulário, robots)');

// --- robots.txt ---
grava('robots.txt', PREVIA
  ? `# PRÉVIA de homologação: não indexar.\nUser-agent: *\nDisallow: /\n`
  : `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(PREVIA ? '\nMODO PRÉVIA (noindex).' : '\nMODO PUBLICAÇÃO: sem noindex. Só use após o aceite da Fort.');

// Monta o site: blog, privacidade, 404, sitemap, robots e as partes da página inicial que vêm de conteudo/*.mjs
// (cabeçalho, rodapé, ícones, cards de modelos, opções do formulário, mídia opcional).
// Uso: node scripts/montar.mjs          (prévia, com noindex)
//      FORT_PUBLICAR=1 node scripts/montar.mjs   (publicação: só após o aceite da Fort)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { artigos, privacidade, WA } from '../conteudo/artigos.mjs';
import { CONTATO, MODELOS, SERVICOS, MSG_GERAL, wa } from '../conteudo/dados.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://fortpaletes.com.br';

const PREVIA = process.env.FORT_PUBLICAR !== '1';
const META_ROBOTS = PREVIA
  ? '<meta name="robots" content="noindex, nofollow">'
  : '<meta name="robots" content="index, follow">';

const grava = (rel, texto) => {
  const arq = path.join(raiz, rel);
  fs.mkdirSync(path.dirname(arq), { recursive: true });
  fs.writeFileSync(arq, texto);
  console.log('gerado', rel);
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const data = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
const tem = (rel) => fs.existsSync(path.join(raiz, rel));

const NAV = (p) => [
  [`${p}#empresa`, 'Empresa'],
  [`${p}#modelos`, 'Produtos'],
  [`${p}#servicos`, 'Serviços'],
  [`${p}#tecnologia`, 'Tecnologia'],
  [`${p}#sustentabilidade`, 'Sustentabilidade'],
  [`${p}blog/`, 'Guia técnico'],
  [`${p}#contato`, 'Contato'],
];

/* ---------- Ícones (linha fina, 24×24) ---------- */
const ICONES = {
  seta: 'M5 12h14M13 6l6 6-6 6',
  'seta-diag': 'M7 17L17 7M8 7h9v9',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  chat: 'M4 5h16v11H9l-5 4V5z',
  tel: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A15 15 0 014 5a1 1 0 011-1z',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  pin: 'M12 21s6-5.2 6-10a6 6 0 10-12 0c0 4.8 6 10 6 10zM12 11.5a2 2 0 100-4 2 2 0 000 4z',
  fabrica: 'M3 20h18M4 20V11l5 3v-3l5 3V5h4v15',
  arvore: 'M12 3l5 7h-3l4 6H6l4-6H7l5-7zM12 16v5',
  escudo: 'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3zM9 12l2 2 4-4',
  camadas: 'M12 3l9 5-9 5-9-5 9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5',
  caminhao: 'M3 6h11v10H3zM14 9h4l3 3v4h-7M7 19.3a1.8 1.8 0 100-.01M17 19.3a1.8 1.8 0 100-.01',
  reciclar: 'M20 11a8 8 0 00-14-4L4 9M4 4v5h5M4 13a8 8 0 0014 4l2-2M20 20v-5h-5',
  relogio: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
  medalha: 'M12 3a6 6 0 100 12 6 6 0 000-12zM8.5 14L7 21l5-3 5 3-1.5-7',
  caixa: 'M3 8l9-5 9 5v8l-9 5-9-5V8zM3 8l9 5 9-5M12 13v8',
  folha: 'M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19l8-8',
  energia: 'M13 3L5 13h6l-1 8 8-10h-6l1-8z',
  mais: 'M12 5v14M5 12h14',
  play: 'M8 5l11 7-11 7V5z',
  instagram: 'M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zM12 8a4 4 0 100 8 4 4 0 000-8zM17.5 6.5h.01',
  linkedin: 'M5 9v10M5 5.5v.01M10 19V9m0 4c0-2 1.5-4 4-4s3.5 1.7 3.5 4v6',
  facebook: 'M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z',
};
const SPRITE = `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>${Object.entries(ICONES).map(([id, d]) => `<symbol id="i-${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></symbol>`).join('')}<symbol id="i-whatsapp" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></symbol></defs></svg>`;
const ico = (id, cls = '') => `<svg class="ico ${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

/* ---------- Cabeçalho, rodapé e barras (iguais em todas as páginas) ---------- */
const cabecalho = (p, solido) => `<header class="cab${solido ? ' solida' : ''}" id="cabecalho">
  <div class="wrap cab-in">
    <a class="cab-logo" href="${p || './'}" aria-label="Fort Paletes, página inicial"><img src="${p}assets/img/marca/logo-branco.png" width="106" height="40" alt="Fort Paletes"></a>
    <nav class="cab-nav" aria-label="Principal">
      <ul>
${NAV(p).map(([h, t]) => `        <li><a href="${h}">${t}</a></li>`).join('\n')}
      </ul>
    </nav>
    <div class="cab-acoes">
      <a class="cab-tel" href="tel:${CONTATO.tel}">${ico('tel')}<span>${CONTATO.telExibe}</span></a>
      <a class="btn btn-verde btn-sm cab-cta" href="${wa(MSG_GERAL)}" target="_blank" rel="noopener">Solicitar orçamento<span class="btn-ico">${ico('whatsapp')}</span></a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu-painel" aria-label="Abrir menu"><span></span><span></span></button>
    </div>
  </div>
</header>
<div class="menu-painel" id="menu-painel" hidden>
  <nav aria-label="Menu móvel">
${NAV(p).map(([h, t], i) => `    <a href="${h}" style="--i:${i}">${t}</a>`).join('\n')}
  </nav>
  <div class="menu-contato">
    <a class="btn btn-verde" href="${wa(MSG_GERAL)}" target="_blank" rel="noopener">Orçar no WhatsApp<span class="btn-ico">${ico('whatsapp')}</span></a>
    <a class="menu-tel" href="tel:${CONTATO.tel}">${ico('tel')} ${CONTATO.telExibe}</a>
  </div>
</div>`;

const rodape = (p) => `<footer class="rodape">
  <div class="wrap rod-topo">
    <div class="rod-marca">
      <img src="${p}assets/img/marca/logo-branco.png" width="140" height="53" alt="Fort Paletes" loading="lazy">
      <p>A base forte da distribuição. Fabricação, locação e reforma de paletes de madeira em Itararé e Itatinga, SP.</p>
      <div class="rod-redes">
        <a href="https://www.instagram.com/fortpaletes/" target="_blank" rel="noopener" aria-label="Instagram da Fort Paletes">${ico('instagram')}</a>
        <a href="https://br.linkedin.com/company/fort-industria-e-comercio-de-embalagens-ltda" target="_blank" rel="noopener" aria-label="LinkedIn da Fort Paletes">${ico('linkedin')}</a>
        <a href="https://m.facebook.com/profile.php?id=777739915690867" target="_blank" rel="noopener" aria-label="Facebook da Fort Paletes">${ico('facebook')}</a>
      </div>
    </div>
    <nav class="rod-col" aria-label="Empresa">
      <p class="rod-tit">Empresa</p>
      <a href="${p}#empresa">Sobre a Fort</a><a href="${p}#tecnologia">Tecnologia</a><a href="${p}#qualidade">Qualidade</a><a href="${p}#sustentabilidade">Sustentabilidade</a><a href="${p}#historia">História</a>
    </nav>
    <nav class="rod-col" aria-label="Produtos e serviços">
      <p class="rod-tit">Produtos e serviços</p>
      <a href="${p}#modelos">Modelos de paletes</a><a href="${p}#servicos">Fabricação na planta</a><a href="${p}#servicos">Just in time</a><a href="${p}#servicos">Locação</a><a href="${p}#servicos">Reforma</a><a href="${p}blog/">Guia técnico</a>
    </nav>
    <div class="rod-col">
      <p class="rod-tit">Contato</p>
      <a href="${wa()}" target="_blank" rel="noopener">${CONTATO.waExibe} (WhatsApp)</a>
      <a href="tel:${CONTATO.tel}">${CONTATO.telExibe}</a>
      <a href="mailto:${CONTATO.email}">${CONTATO.email}</a>
      <p class="rod-end">${CONTATO.matriz.rua}, ${CONTATO.matriz.bairro}<br>${CONTATO.matriz.cidade}-${CONTATO.matriz.uf} · CEP ${CONTATO.matriz.cep}</p>
    </div>
  </div>
  <div class="wrap rod-legal">
    <span>© <span id="ano">2026</span> ${CONTATO.razao}${CONTATO.cnpj ? ' · CNPJ ' + CONTATO.cnpj : ''}. Todos os direitos reservados.</span>
    <span><a href="${p}politica-de-privacidade/">Política de privacidade</a> · <a href="#topo">Voltar ao topo</a></span>
  </div>
  <div class="rod-assinatura">
    <div class="wrap">
      <p>Desenvolvimento:</p>
      <a href="https://www.octo.net.br/" target="_blank" rel="noopener" aria-label="OCTO Tecnologia, www.octo.net.br (abre em nova aba)">
        <picture><source srcset="${p}assets/img/marca/octo.webp" type="image/webp"><img src="${p}assets/img/marca/octo.png" width="260" height="72" alt="OCTO Tecnologia" loading="lazy" decoding="async"></picture>
        <span>www.octo.net.br</span>
      </a>
    </div>
  </div>
</footer>`;

const flutuantes = () => `<aside aria-label="Atalho de contato"><a class="fab" href="${wa(MSG_GERAL)}" target="_blank" rel="noopener" aria-label="Falar com o comercial pelo WhatsApp">${ico('whatsapp')}<span>Fale com o comercial</span></a></aside>
<nav class="barra-celular" aria-label="Contato rápido">
  <a class="btn btn-verde" href="${wa(MSG_GERAL)}" target="_blank" rel="noopener">${ico('whatsapp', 'ico-wa')}Orçar no WhatsApp</a>
  <a class="btn btn-claro" href="tel:${CONTATO.tel}">Ligar</a>
</nav>`;

// p = prefixo para voltar à raiz ('../' ou '../../' ou '/')
function pagina({ p, titulo, descricao, caminho, corpo, extraHead = '' }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(titulo)} | Fort Paletes</title>
<meta name="description" content="${esc(descricao)}">
<meta name="theme-color" content="#10241a">
${META_ROBOTS}
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="canonical" href="${SITE}${caminho}">
<meta property="og:type" content="article">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:image" content="${SITE}/assets/img/matriz.jpg">
<link rel="preload" href="${p}assets/fonts/jakarta-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${p}assets/css/site.css?v=20261222e">
<script>document.documentElement.className='js';setTimeout(function(){if(!window.__fort)document.documentElement.classList.add('sem-js-ok')},2500);</script>
${extraHead}
</head>
<body class="interna" id="topo">
${SPRITE}
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
${cabecalho(p, true)}
<main id="conteudo">
${corpo}
</main>
${rodape(p)}
${flutuantes()}
<script src="${p}assets/js/site.js?v=20261222e" defer></script>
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
    <p class="migalha rv"><a href="../">Guia técnico</a></p>
    <h1 class="rv">${esc(a.titulo)}</h1>
    <p class="meta rv" style="--i:1">${data(a.data)} · ${a.leitura} de leitura</p>
    <div class="capa rv" style="--i:2"><img src="../../assets/img/${a.imagem}" width="450" height="300" alt=""></div>
    ${rascunho}
    <div class="texto rv" style="--i:3">${a.corpo}</div>
    <div class="cta-artigo rv">
      <p>${esc(a.cta.texto)}</p>
      <a class="btn btn-verde" href="${WA}${encodeURIComponent(a.cta.msg)}" target="_blank" rel="noopener">Falar no WhatsApp<span class="btn-ico">${ico('whatsapp')}</span></a>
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
  <div class="post-img"><img src="../assets/img/${a.imagem}" width="450" height="300" loading="lazy" alt=""></div>
  <h2>${esc(a.titulo)}</h2>
  <p>${esc(a.resumo)}</p>
  <span class="mais">Ler o artigo · ${a.leitura}${ico('seta')}</span>
</a>`).join('\n');
grava('blog/index.html', pagina({
  p: '../', titulo: 'Guia técnico', caminho: '/blog/',
  descricao: 'Artigos da Fort Paletes sobre PBR, longarina e bloco, ISPM-15 e outros temas técnicos para quem compra e usa paletes de madeira.',
  corpo: `<section class="pagina">
  <div class="miolo largo">
    <h1 class="rv">Guia técnico</h1>
    <p class="lead rv" style="--i:1">Normas, padrões e escolhas de quem compra, usa e exporta com paletes de madeira.</p>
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
      <a class="btn btn-verde" href="${wa(MSG_GERAL)}" target="_blank" rel="noopener">Falar no WhatsApp<span class="btn-ico">${ico('whatsapp')}</span></a>
    </div>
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

/* ---------- Peças da página inicial que vêm de conteudo/dados.mjs ---------- */
const mensagemFicha = (m) => `Olá! Vim pelo site e preciso da ficha técnica do ${m.nome}.`;

const cartoes_modelos = MODELOS.map((m) => `    <li class="card" data-id="${m.id}" data-entradas="${m.entradas}" data-rev="${m.rev}" data-uso="${m.uso}" data-modelo="${esc(m.nome)}">
      <div class="card-img"><img src="assets/img/produtos/${m.img}.webp" width="${m.w}" height="${m.h}" loading="lazy" decoding="async" alt="${esc(m.alt)}"></div>
      <div class="card-corpo">
        <h3>${esc(m.nome)}</h3>
        <p class="fatos">${esc(m.fatos)}</p>
        <p class="validar-nota" hidden>Dado técnico em confirmação. Consulte a engenharia da Fort antes de decidir.</p>
        <div class="card-acoes">
          <a class="btn btn-escuro btn-sm" href="#contato" data-modelo="${esc(m.nome)}">Orçar<span class="btn-ico">${ico('seta')}</span></a>
          <a class="link" href="${wa(mensagemFicha(m))}" target="_blank" rel="noopener" data-produto="${m.id}">Ficha técnica</a>
        </div>
      </div>
    </li>`).join('\n');

const bloco_cards = `${cartoes_modelos}
    <li class="grupo-validar" hidden>
      <h3>A validar com a engenharia</h3>
      <p>Estes modelos ainda não têm todos os dados confirmados para a sua seleção. Não os trate como compatíveis sem falar com o comercial.</p>
    </li>
    <li class="card-nota card-fixo">
      ${ico('caixa')}
      <h3>Medidas e carga de cada modelo</h3>
      <p>Dimensões, carga e peso saem na ficha técnica, enviada pelo comercial.</p>
      <a class="link" href="${wa('Olá! Vim pelo site e preciso da ficha técnica dos paletes.')}" target="_blank" rel="noopener">Pedir a ficha técnica</a>
    </li>
    <li class="card-nota card-fixo card-duvida">
      ${ico('chat')}
      <h3>Ainda não sei o modelo</h3>
      <p>Conte o que você movimenta e a quantidade. Indicamos o palete.</p>
      <a class="link" href="#contato" data-modelo="">Pedir indicação</a>
    </li>`;

const opcoes_form = `<option value="">Ainda não sei: quero ajuda para escolher</option>
          <optgroup label="Modelos">
${MODELOS.map((m) => `            <option>${esc(m.nome)}</option>`).join('\n')}
          </optgroup>
          <optgroup label="Serviços">
${SERVICOS.map((s) => `            <option>${esc(s.opcao)}</option>`).join('\n')}
          </optgroup>`;

// Vídeo: as fontes e o botão do vídeo completo só entram se os arquivos existirem
const fontes = [['webm', 'video/webm'], ['mp4', 'video/mp4']].filter(([e]) => tem(`assets/video/institucional-loop.${e}`));
const bloco_video = fontes.length
  ? `<video id="video-loop" autoplay muted loop playsinline preload="auto" aria-hidden="true" tabindex="-1" poster="assets/img/hero-poster.webp">
${fontes.map(([e, t]) => `        <source src="assets/video/institucional-loop.${e}" type="${t}">`).join('\n')}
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
  ? `<button class="btn btn-fantasma" type="button" id="abrir-video">${ico('play')} Assistir ao vídeo</button>` : '<!-- sem vídeo completo -->';

const troca = (html, nome, miolo) => {
  const re = new RegExp(`(<!--@${nome}-->)[\\s\\S]*?(<!--/@${nome}-->)`);
  if (!re.test(html)) throw new Error(`marcador @${nome} não encontrado no index.html`);
  return html.replace(re, (_, a, b) => `${a}\n${miolo}\n${b}`);
};
let home = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
home = troca(home, 'robots', META_ROBOTS);
home = troca(home, 'sprite', SPRITE);
home = troca(home, 'cabecalho', cabecalho('', false));
home = troca(home, 'rodape', rodape(''));
home = troca(home, 'flutuantes', flutuantes());
home = troca(home, 'cards', bloco_cards);
home = troca(home, 'opcoes-form', `          ${opcoes_form}`);
home = troca(home, 'opcoes-rapido', `          ${opcoes_form}`);
home = troca(home, 'video', `      ${bloco_video}`);
home = troca(home, 'dialogo', bloco_dialogo);
home = troca(home, 'btn-video', bloco_btn_video);
fs.writeFileSync(path.join(raiz, 'index.html'), home);
console.log('atualizado index.html (cabeçalho, rodapé, cards, formulário, mídia, robots)');

// --- robots.txt ---
grava('robots.txt', PREVIA
  ? `# PRÉVIA de homologação: não indexar.\nUser-agent: *\nDisallow: /\n`
  : `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(PREVIA ? '\nMODO PRÉVIA (noindex).' : '\nMODO PUBLICAÇÃO: sem noindex. Só use após o aceite da Fort.');

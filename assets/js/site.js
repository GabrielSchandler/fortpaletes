/* Fort Paletes — comportamento da página. JavaScript puro; sem ele, tudo continua legível e os links funcionam. */
(function () {
  'use strict';
  window.__fort = 1;

  var d = document;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WA = '5515996191239';
  var EMAIL = 'contato@fortpaletes.com.br';

  /* Medição: cada clique de contato vai para o dataLayer, com a seção de origem (liga o GA4 depois). */
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="https://wa.me"], a[href^="tel:"], a[href^="mailto:"]');
    if (!a) return;
    var h = a.getAttribute('href');
    var tipo = h.indexOf('tel:') === 0 ? 'telefone' : h.indexOf('mailto:') === 0 ? 'email' : 'whatsapp';
    var sec = a.closest('[id]');
    (window.dataLayer = window.dataLayer || []).push({ event: 'contato_clique', tipo: tipo, secao: sec ? sec.id : 'barra' });
  });

  /* Menu do celular */
  var btnMenu = $('.menu-btn');
  var painel = $('#menu-painel');
  if (btnMenu && painel) {
    var fecha = function () { painel.hidden = true; btnMenu.setAttribute('aria-expanded', 'false'); btnMenu.textContent = 'Menu'; };
    btnMenu.addEventListener('click', function () {
      var abre = painel.hidden;
      painel.hidden = !abre;
      btnMenu.setAttribute('aria-expanded', String(abre));
      btnMenu.textContent = abre ? 'Fechar' : 'Menu';
    });
    painel.addEventListener('click', function (e) { if (e.target.closest('a')) fecha(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !painel.hidden) { fecha(); btnMenu.focus(); } });
    window.matchMedia('(min-width: 1001px)').addEventListener('change', fecha);
  }

  /* Entrada das partes de cada seção */
  var rv = $$('.rv');
  if (reduz || !('IntersectionObserver' in window)) {
    rv.forEach(function (el) { el.classList.add('vis'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    rv.forEach(function (el) { io.observe(el); });
  }

  /* Fotos de ambiente opcionais: só aparecem quando o arquivo existe */
  $$('[data-opcional]').forEach(function (w) {
    var img = $('img', w);
    if (!img) return;
    var ok = function () { w.classList.add('ok'); };
    if (img.complete && img.naturalWidth) ok(); else img.addEventListener('load', ok, { once: true });
  });

  /* Seletor de modelos */
  var form = $('#seletor');
  if (form) {
    var cards = $$('#cards .card');
    var saida = $('#contagem');
    var vazio = $('#sem-resultado');
    var limpar = $('#limpar');
    var valor = function (n) { var r = form.querySelector('input[name="' + n + '"]:checked'); return r ? r.value : ''; };
    var aplica = function () {
      var f = { entradas: valor('entradas'), rev: valor('rev'), uso: valor('uso') };
      var n = 0;
      cards.forEach(function (c) {
        var ok = (!f.entradas || c.dataset.entradas === '?' || c.dataset.entradas === f.entradas) &&
                 (!f.rev || c.dataset.rev === '?' || c.dataset.rev === f.rev) &&
                 (!f.uso || c.dataset.uso === f.uso);
        c.classList.toggle('fora', !ok);
        if ('inert' in c) c.inert = !ok;
        if (ok) n++;
      });
      var filtrando = !!(f.entradas || f.rev || f.uso);
      saida.innerHTML = filtrando
        ? '<strong>' + n + '</strong> ' + (n === 1 ? 'modelo atende' : 'modelos atendem') + ' ao que você precisa'
        : '<strong>10</strong> modelos';
      vazio.classList.toggle('ativo', n === 0);
      limpar.hidden = !filtrando;
    };
    form.addEventListener('change', aplica);
    limpar.addEventListener('click', function () {
      $$('input[value=""]', form).forEach(function (r) { r.checked = true; });
      aplica();
    });
  }

  /* Barra do celular: some ao descer a página e volta ao subir, para não cobrir o texto */
  var barra = $('.barra-celular');
  if (barra) {
    var ultimo = window.scrollY, pend = false;
    window.addEventListener('scroll', function () {
      if (pend) return;
      pend = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        var fim = y + window.innerHeight >= d.documentElement.scrollHeight - 8;
        if (fim) barra.classList.add('oculta');
        else if (y < 120 || y < ultimo - 4) barra.classList.remove('oculta');
        else if (y > ultimo + 4) barra.classList.add('oculta');
        ultimo = y; pend = false;
      });
    }, { passive: true });
  }

  /* Linha do tempo */
  var tempo = $('#tempo');
  if (tempo) {
    var setas = $('.setas');
    var confere = function () { if (setas) setas.hidden = tempo.scrollWidth <= tempo.clientWidth + 2; };
    confere(); window.addEventListener('resize', confere);
    $$('.seta').forEach(function (b) {
      b.addEventListener('click', function () {
        var passo = ($('.marco', tempo).getBoundingClientRect().width + 10) * Number(b.dataset.dir);
        tempo.scrollBy({ left: passo, behavior: reduz ? 'auto' : 'smooth' });
      });
    });
    tempo.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        tempo.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * 380, behavior: reduz ? 'auto' : 'smooth' });
      }
    });
  }

  /* Vídeo do topo: o loop só toca se o arquivo existir, sem economia de dados e sem movimento reduzido */
  var midia = $('#midia');
  var loop = $('#video-loop');
  var conn = navigator.connection || {};
  if (loop && !reduz && !conn.saveData) {
    loop.addEventListener('playing', function () { midia.classList.add('tocando'); });
    loop.preload = 'auto';
    var tenta = loop.play();
    if (tenta && tenta.catch) tenta.catch(function () {});
  }

  /* Vídeo completo em janela: o botão só aparece se o arquivo existir */
  var btnVideo = $('#abrir-video');
  var dlg = $('#dlg-video');
  if (btnVideo && dlg && location.protocol.indexOf('http') === 0) {
    var v = $('video', dlg);
    fetch(v.dataset.src, { method: 'HEAD' }).then(function (r) {
      if (r.ok) btnVideo.hidden = false;
    }).catch(function () {});
    btnVideo.addEventListener('click', function () {
      if (!v.src) v.src = v.dataset.src;
      if (typeof dlg.showModal === 'function') dlg.showModal(); else window.open(v.dataset.src, '_blank');
      v.play().catch(function () {});
    });
    dlg.addEventListener('close', function () { v.pause(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }

  /* Formulário: monta a mensagem e abre o WhatsApp (ou o e-mail) */
  var fo = $('#form-orcamento');
  if (fo) {
    var ler = function (n) { var el = fo.elements[n]; return el ? el.value.trim() : ''; };
    var erro = function (id, campo, msg) {
      var e = $('#' + id); if (e) e.textContent = msg;
      if (campo) { if (msg) campo.setAttribute('aria-invalid', 'true'); else campo.removeAttribute('aria-invalid'); }
    };
    var valida = function () {
      var ok = true;
      var nome = fo.elements.nome, tel = fo.elements.telefone;
      erro('e-nome', nome, ''); erro('e-tel', tel, '');
      if (!ler('nome')) { erro('e-nome', nome, 'Diga seu nome.'); ok = false; }
      if (ler('telefone').replace(/\D/g, '').length < 10) { erro('e-tel', tel, 'Informe o telefone com DDD.'); ok = false; }
      if (!ok) { var primeiro = fo.querySelector('[aria-invalid="true"]'); if (primeiro) primeiro.focus(); }
      return ok;
    };
    var mensagem = function () {
      var p = ['Olá! Vim pelo site da Fort Paletes e quero um orçamento.'];
      p.push('Nome: ' + ler('nome') + (ler('empresa') ? ' (' + ler('empresa') + ')' : ''));
      p.push('Telefone: ' + ler('telefone'));
      p.push('Modelo: ' + (ler('modelo') || 'ainda não sei, preciso de ajuda para escolher'));
      if (ler('quantidade')) p.push('Quantidade por mês: ' + ler('quantidade'));
      if (ler('cidade')) p.push('Cidade de entrega: ' + ler('cidade'));
      return p.join('\n');
    };
    fo.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!valida()) return;
      (window.dataLayer = window.dataLayer || []).push({ event: 'formulario_enviado', canal: 'whatsapp' });
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(mensagem()), '_blank', 'noopener');
    });
    $('#enviar-email').addEventListener('click', function () {
      if (!valida()) return;
      (window.dataLayer = window.dataLayer || []).push({ event: 'formulario_enviado', canal: 'email' });
      location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Orçamento de paletes — site') + '&body=' + encodeURIComponent(mensagem());
    });
    fo.addEventListener('input', function (e) { if (e.target.getAttribute('aria-invalid')) { erro('e-' + (e.target.name === 'nome' ? 'nome' : 'tel'), e.target, ''); } });
  }

  var ano = $('#ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();

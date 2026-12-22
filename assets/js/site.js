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
  var empurra = function (ev) { (window.dataLayer = window.dataLayer || []).push(ev); };

  /* Medição: cada clique de contato vai para o dataLayer, com a seção de origem (liga o GA4 depois). */
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="https://wa.me"], a[href^="tel:"], a[href^="mailto:"]');
    if (!a) return;
    var h = a.getAttribute('href');
    var tipo = h.indexOf('tel:') === 0 ? 'telefone' : h.indexOf('mailto:') === 0 ? 'email' : 'whatsapp';
    var sec = a.closest('[id]');
    var ev = { event: 'contato_clique', tipo: tipo, secao: sec ? sec.id : 'barra' };
    if (a.dataset.produto) ev.produto = a.dataset.produto;
    if (a.dataset.servico) ev.servico = a.dataset.servico;
    empurra(ev);
  });

  /* Cabeçalho: transparente sobre o topo, sólido depois de rolar */
  var cab = $('.cab');
  if (cab && !cab.classList.contains('solida')) {
    var marca = function () { cab.classList.toggle('rolou', window.scrollY > 24); };
    var pend = false;
    window.addEventListener('scroll', function () {
      if (pend) return;
      pend = true;
      requestAnimationFrame(function () { marca(); pend = false; });
    }, { passive: true });
    marca();
  }

  /* Menu do celular: o botão vira X; os links entram em sequência */
  var btnMenu = $('.menu-btn');
  var painel = $('#menu-painel');
  if (btnMenu && painel) {
    var fechaTimer = 0;
    var abre = function () {
      clearTimeout(fechaTimer);
      painel.hidden = false;
      d.documentElement.classList.add('menu-aberto');
      requestAnimationFrame(function () { requestAnimationFrame(function () { painel.classList.add('aberto'); }); });
      btnMenu.setAttribute('aria-expanded', 'true');
      btnMenu.setAttribute('aria-label', 'Fechar o menu');
    };
    var fecha = function (devolveFoco) {
      painel.classList.remove('aberto');
      d.documentElement.classList.remove('menu-aberto');
      btnMenu.setAttribute('aria-expanded', 'false');
      btnMenu.setAttribute('aria-label', 'Abrir o menu');
      fechaTimer = setTimeout(function () { painel.hidden = true; }, reduz ? 0 : 520);
      if (devolveFoco) btnMenu.focus();
    };
    btnMenu.addEventListener('click', function () {
      if (btnMenu.getAttribute('aria-expanded') === 'true') fecha(false); else abre();
    });
    painel.addEventListener('click', function (e) { if (e.target.closest('a')) fecha(false); });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btnMenu.getAttribute('aria-expanded') === 'true') fecha(true);
    });
    window.matchMedia('(min-width: 1101px)').addEventListener('change', function (m) { if (m.matches) fecha(false); });
  }

  /* Títulos de seção: cada palavra sobe de uma máscara, em sequência */
  if (!reduz) {
    $$('main .h2.rv').forEach(function (h) {
      var palavras = h.textContent.trim().split(/\s+/);
      h.setAttribute('aria-label', palavras.join(' '));
      h.textContent = '';
      palavras.forEach(function (w, i) {
        var o = d.createElement('span'); o.className = 'pal'; o.setAttribute('aria-hidden', 'true');
        var m = d.createElement('span'); m.textContent = w; m.style.setProperty('--w', i);
        o.appendChild(m); h.appendChild(o);
        if (i < palavras.length - 1) h.appendChild(d.createTextNode(' '));
      });
      h.classList.add('dividido');
    });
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

  /* Contadores: sobem até o valor quando entram na tela. O valor final já está no HTML. */
  var contas = $$('[data-conta]');
  var conta = function (el) {
    var alvo = parseInt(el.dataset.conta, 10);
    if (!alvo) return;
    var t0 = null, dur = 1500;
    var passo = function (t) {
      if (t0 === null) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(alvo * e));
      if (p < 1) requestAnimationFrame(passo); else el.textContent = String(alvo);
    };
    requestAnimationFrame(passo);
  };
  if (!reduz && 'IntersectionObserver' in window) {
    var ioc = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { conta(e.target); ioc.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    contas.forEach(function (el) { ioc.observe(el); });
  }

  /* Faixa de clientes: duplica a lista para a rolagem ser contínua (cópias escondidas dos leitores de tela) */
  var lista = $('.trilho-lista');
  if (lista) {
    $$('li', lista).forEach(function (li) {
      var c = li.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      $$('img', c).forEach(function (im) { im.alt = ''; });
      lista.appendChild(c);
    });
  }

  /* Seletor de modelos: três estados (confirmado, a validar, fora). A regra está em filtro.js. */
  var form = $('#seletor');
  if (form && window.FortFiltro) {
    var cards = $$('#cards .card:not(.card-fixo)');
    var grupo = $('#cards .grupo-validar');
    var fixos = $$('#cards .card-fixo');
    var saida = $('#contagem');
    var vazio = $('#sem-resultado');
    var limpar = $('#limpar');
    var total = cards.length;
    var valor = function (n) { var r = form.querySelector('input[name="' + n + '"]:checked'); return r ? r.value : ''; };
    var plural = function (n, um, varios) { return n === 1 ? um : varios; };
    var aplica = function () {
      var f = { entradas: valor('entradas'), rev: valor('rev'), uso: valor('uso') };
      var filtrando = !!(f.entradas || f.rev || f.uso);
      var nOk = 0, nVal = 0;
      cards.forEach(function (c, i) {
        var estado = FortFiltro.classificar({ entradas: c.dataset.entradas, rev: c.dataset.rev, uso: c.dataset.uso }, f);
        var fora = estado === 'fora';
        var validar = estado === 'validar';
        c.hidden = fora;
        c.classList.toggle('validar', validar);
        var nota = $('.validar-nota', c);
        if (nota) nota.hidden = !validar;
        c.style.order = validar ? 60 + i : i;
        if (estado === 'ok') nOk++; else if (validar) nVal++;
      });
      if (grupo) { grupo.hidden = nVal === 0; grupo.style.order = 50; }
      fixos.forEach(function (c) { c.style.order = 100; });
      if (!filtrando) {
        saida.innerHTML = '<strong>' + total + '</strong> modelos';
      } else {
        var t = '<strong>' + nOk + '</strong> ' + plural(nOk, 'modelo confirmado', 'modelos confirmados');
        if (nVal) t += ' · <strong>' + nVal + '</strong> a validar';
        saida.innerHTML = t;
      }
      var semConfirmado = filtrando && nOk === 0;
      vazio.classList.toggle('ativo', semConfirmado);
      vazio.classList.toggle('com-validar', semConfirmado && nVal > 0);
      limpar.hidden = !filtrando;
      if (filtrando) empurra({ event: 'filtro_aplicado', entradas: f.entradas || 'qualquer', reversivel: f.rev || 'qualquer', uso: f.uso || 'qualquer', confirmados: nOk, a_validar: nVal });
    };
    form.addEventListener('change', aplica);
    limpar.addEventListener('click', function () {
      $$('input[value=""]', form).forEach(function (r) { r.checked = true; });
      aplica();
    });
    aplica();
  }

  /* Rola até o formulário e põe o foco no primeiro campo */
  var vaiAoForm = function () {
    var alvo = $('#contato');
    if (!alvo) return;
    alvo.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
    setTimeout(function () { var n = $('#f-nome'); if (n) n.focus({ preventScroll: true }); }, reduz ? 0 : 700);
  };

  /* "Orçar este modelo": leva ao formulário já com o modelo escolhido */
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-modelo]');
    if (!a) return;
    var sel = $('#f-modelo');
    if (!sel) return;
    var nome = a.dataset.modelo;
    var achou = false;
    $$('option', sel).forEach(function (o) { if ((o.value || o.textContent) === nome) achou = true; });
    sel.value = achou ? nome : '';
    empurra({ event: 'modelo_selecionado', produto: nome || 'nao_sei' });
  });

  /* Orçamento rápido do topo: passa produto e quantidade para o formulário completo */
  var rapido = $('#rapido');
  if (rapido) {
    rapido.addEventListener('submit', function (e) {
      e.preventDefault();
      var sel = $('#f-modelo'), q = $('#f-qtd');
      var m = $('#r-modelo').value;
      if (sel) sel.value = m;
      if (q) q.value = $('#r-qtd').value.trim();
      empurra({ event: 'modelo_selecionado', produto: m || 'nao_sei' });
      vaiAoForm();
    });
  }

  /* Barra do celular: some ao descer a página e volta ao subir, para não cobrir o texto */
  var barra = $('.barra-celular');
  if (barra) {
    var ultimo = window.scrollY, pende = false;
    window.addEventListener('scroll', function () {
      if (pende) return;
      pende = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        var fim = y + window.innerHeight >= d.documentElement.scrollHeight - 8;
        if (fim) barra.classList.add('oculta');
        else if (y < 120 || y < ultimo - 4) barra.classList.remove('oculta');
        else if (y > ultimo + 4) barra.classList.add('oculta');
        ultimo = y; pende = false;
      });
    }, { passive: true });
  }

  /* Vídeo do topo: toca sempre que o arquivo existir (pedido do cliente), inclusive com "reduzir movimento" ligado no sistema;
     o botão de pausa fica visível para quem quiser parar. Só não baixa quando o navegador pede economia de dados. */
  var midia = $('#midia');
  var loop = $('#video-loop');
  var conn = navigator.connection || {};
  var btnPausa = $('#pausar-video');
  /* O botão nasce junto do vídeo, atrás do véu; leva-o para a frente do topo, onde pode ser clicado */
  if (btnPausa && $('.hero')) $('.hero').appendChild(btnPausa);
  if (loop && !conn.saveData) {
    loop.addEventListener('playing', function () {
      midia.classList.add('tocando');
      if (btnPausa) btnPausa.hidden = false;
    });
    loop.preload = 'auto';
    var tenta = loop.play();
    if (tenta && tenta.catch) tenta.catch(function () {});
    if (btnPausa) btnPausa.addEventListener('click', function () {
      var pausado = btnPausa.getAttribute('aria-pressed') === 'true';
      if (pausado) { loop.play().catch(function () {}); } else { loop.pause(); }
      btnPausa.setAttribute('aria-pressed', String(!pausado));
      btnPausa.textContent = pausado ? 'Pausar vídeo' : 'Reproduzir vídeo';
    });
  }

  /* Vídeo completo em janela: o botão e a janela só existem na página quando o arquivo existe (montar.mjs) */
  var btnVideo = $('#abrir-video');
  var dlg = $('#dlg-video');
  if (btnVideo && dlg) {
    var v = $('video', dlg);
    btnVideo.addEventListener('click', function () {
      v.preload = 'auto';
      if (typeof dlg.showModal === 'function') dlg.showModal(); else window.open(v.currentSrc || v.src, '_blank');
      v.play().catch(function () {});
    });
    dlg.addEventListener('close', function () { v.pause(); btnVideo.focus(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }

  /* Formulário: valida, monta a mensagem e abre o WhatsApp (ou o e-mail). O envio acontece no aplicativo, não aqui. */
  var fo = $('#form-orcamento');
  if (fo) {
    var ler = function (n) { var el = fo.elements[n]; return el ? el.value.trim() : ''; };
    var erro = function (id, campo, msg) {
      var e = $('#' + id); if (e) e.textContent = msg;
      if (campo) { if (msg) campo.setAttribute('aria-invalid', 'true'); else campo.removeAttribute('aria-invalid'); }
    };
    /* Telefone brasileiro: 10 dígitos (fixo) ou 11 (celular com 9), DDD de 11 a 99; aceita +55 na frente. */
    var telefoneValido = function (txt) {
      var n = txt.replace(/\D/g, '');
      if ((n.length === 12 || n.length === 13) && n.indexOf('55') === 0) n = n.slice(2);
      if (n.length !== 10 && n.length !== 11) return false;
      if (!/^[1-9][1-9]/.test(n)) return false;
      if (n.length === 11 && n.charAt(2) !== '9') return false;
      if (n.length === 10 && /^[01]/.test(n.slice(2))) return false;
      return !/^(\d)\1+$/.test(n.slice(2));
    };
    var quantidade = function (txt) {
      var n = txt.replace(/[.\s]/g, '');
      if (!/^\d+$/.test(n)) return null;
      var v = parseInt(n, 10);
      return v > 0 && v <= 9999999 ? v : null;
    };
    var campos = { nome: 'e-nome', telefone: 'e-tel', email: 'e-email', quantidade: 'e-qtd' };
    var valida = function () {
      var ok = true;
      Object.keys(campos).forEach(function (k) { erro(campos[k], fo.elements[k], ''); });
      if (!ler('nome')) { erro('e-nome', fo.elements.nome, 'Diga seu nome.'); ok = false; }
      if (!telefoneValido(ler('telefone'))) { erro('e-tel', fo.elements.telefone, 'Informe um telefone com DDD, por exemplo (15) 99999-9999.'); ok = false; }
      if (ler('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(ler('email'))) { erro('e-email', fo.elements.email, 'Esse e-mail parece incompleto.'); ok = false; }
      if (ler('quantidade') && quantidade(ler('quantidade')) === null) { erro('e-qtd', fo.elements.quantidade, 'Use um número maior que zero, por exemplo 500.'); ok = false; }
      if (!ok) { var primeiro = fo.querySelector('[aria-invalid="true"]'); if (primeiro) primeiro.focus(); }
      return ok;
    };
    var mensagem = function () {
      var q = ler('quantidade') ? quantidade(ler('quantidade')) : null;
      var p = ['Olá! Vim pelo site da Fort Paletes e quero um orçamento.'];
      p.push('Nome: ' + ler('nome') + (ler('empresa') ? ' (' + ler('empresa') + ')' : ''));
      p.push('Telefone: ' + ler('telefone'));
      if (ler('email')) p.push('E-mail: ' + ler('email'));
      p.push('Produto ou serviço: ' + (ler('modelo') || 'ainda não sei, preciso de ajuda para escolher'));
      if (q) p.push('Quantidade por mês: ' + q.toLocaleString('pt-BR'));
      if (ler('cidade')) p.push('Cidade de entrega: ' + ler('cidade'));
      if (ler('obs')) p.push('Observações: ' + ler('obs'));
      return p.join('\n');
    };
    /* Só registra a escolha (sem nome, telefone, e-mail ou textos livres). É a intenção de pedir, não um lead recebido. */
    var inicia = function (canal) {
      empurra({ event: 'orcamento_iniciado', canal: canal, produto: ler('modelo') || 'nao_sei' });
    };
    fo.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!valida()) return;
      inicia('whatsapp');
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(mensagem()), '_blank', 'noopener');
    });
    $('#enviar-email').addEventListener('click', function () {
      if (!valida()) return;
      inicia('email');
      location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Orçamento de paletes — site') + '&body=' + encodeURIComponent(mensagem());
    });
    fo.addEventListener('input', function (e) {
      var t = e.target;
      if (t.getAttribute && t.getAttribute('aria-invalid') && campos[t.name]) erro(campos[t.name], t, '');
    });
  }

  var ano = $('#ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();

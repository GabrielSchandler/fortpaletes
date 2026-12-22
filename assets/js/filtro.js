/* Regra do seletor de modelos. Fica num arquivo próprio para o site e o teste automático (scripts/validar.mjs) usarem a mesma lógica.
 *
 * classificar(modelo, filtros) devolve:
 *   'ok'      todos os atributos filtrados estão confirmados e batem com a seleção;
 *   'validar' nenhum atributo contradiz, mas algum atributo filtrado ainda não foi confirmado ('?');
 *   'fora'    pelo menos um atributo confirmado contradiz a seleção.
 * Filtro vazio ('') significa "tanto faz" e não entra na conta.
 */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica();
  else raiz.FortFiltro = fabrica();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var ATRIBUTOS = ['entradas', 'rev', 'uso'];

  function classificar(modelo, filtros) {
    var pendente = false;
    for (var i = 0; i < ATRIBUTOS.length; i++) {
      var a = ATRIBUTOS[i];
      var quer = filtros[a];
      if (!quer) continue;
      var tem = modelo[a];
      if (tem === '?' || tem === undefined || tem === '') pendente = true;
      else if (tem !== quer) return 'fora';
    }
    return pendente ? 'validar' : 'ok';
  }

  function resumir(modelos, filtros) {
    var r = { ok: [], validar: [], fora: [] };
    modelos.forEach(function (m) { r[classificar(m, filtros)].push(m); });
    return r;
  }

  return { classificar: classificar, resumir: resumir };
});

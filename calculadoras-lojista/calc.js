/* Calculadoras do Lojista — lógica pura, sem dependências (MVP local, ideia #430) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.LojistaCalc = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /** Aceita "1.234,56", "1234,56", "1234.56", "R$ 1.234,56", "12%". Retorna NaN se inválido. */
  function parseNumero(valor) {
    if (typeof valor === 'number') return valor;
    if (valor == null) return NaN;
    var s = String(valor).trim().replace(/R\$\s?/gi, '').replace(/%\s?$/g, '').replace(/\s+/g, '');
    if (!s) return NaN;
    if (s.indexOf(',') !== -1) s = s.replace(/\./g, '').replace(',', '.');
    var n = Number(s);
    return isFinite(n) ? n : NaN;
  }

  function validar(campos) {
    for (var i = 0; i < campos.length; i++) {
      var c = campos[i];
      if (!isFinite(c.valor)) return 'Informe um valor válido em "' + c.nome + '".';
      if (c.min != null && c.valor < c.min) return '"' + c.nome + '" não pode ser menor que ' + c.min + '.';
      if (c.minExclusivo != null && c.valor <= c.minExclusivo)
        return '"' + c.nome + '" precisa ser maior que ' + c.minExclusivo + '.';
      if (c.max != null && c.valor > c.max) return '"' + c.nome + '" não pode passar de ' + c.max + '.';
    }
    return null;
  }

  /** 1) Margem: quanto sobra de verdade em cada venda. */
  function margem(e) {
    var erro = validar([
      { nome: 'Custo do produto', valor: e.custo, min: 0 },
      { nome: 'Preço de venda', valor: e.preco, minExclusivo: 0 },
      { nome: 'Taxas e impostos (%)', valor: e.taxasPct, min: 0, max: 100 },
      { nome: 'Outros custos por venda', valor: e.outros, min: 0 }
    ]);
    if (erro) return { erro: erro };
    var taxasValor = e.preco * e.taxasPct / 100;
    var lucro = e.preco - e.custo - e.outros - taxasValor;
    return {
      taxasValor: taxasValor,
      custoTotal: e.custo + e.outros + taxasValor,
      lucro: lucro,
      margemPct: lucro / e.preco * 100,
      markupPct: e.custo > 0 ? (e.preco / e.custo - 1) * 100 : null
    };
  }

  /** 2) Preço ideal: preço para atingir a margem desejada já descontando taxas. */
  function precoIdeal(e) {
    var erro = validar([
      { nome: 'Custo do produto', valor: e.custo, min: 0 },
      { nome: 'Outros custos por venda', valor: e.outros, min: 0 },
      { nome: 'Taxas e impostos (%)', valor: e.taxasPct, min: 0, max: 100 },
      { nome: 'Margem desejada (%)', valor: e.margemPct, min: 0, max: 100 }
    ]);
    if (erro) return { erro: erro };
    var denominador = 1 - (e.taxasPct + e.margemPct) / 100;
    if (denominador <= 0)
      return { erro: 'Taxas + margem somam 100% ou mais: nenhum preço fecha essa conta. Reduza um dos dois.' };
    var preco = (e.custo + e.outros) / denominador;
    var taxasValor = preco * e.taxasPct / 100;
    return {
      preco: preco,
      taxasValor: taxasValor,
      lucro: preco * e.margemPct / 100,
      margemPct: e.margemPct
    };
  }

  /** 3) Ponto de equilíbrio: quantas vendas pagam os custos fixos do mês. */
  function pontoEquilibrio(e) {
    var erro = validar([
      { nome: 'Custos fixos do mês', valor: e.fixos, min: 0 },
      { nome: 'Preço de venda', valor: e.preco, minExclusivo: 0 },
      { nome: 'Custo variável por venda', valor: e.custoVariavel, min: 0 },
      { nome: 'Taxas e impostos (%)', valor: e.taxasPct, min: 0, max: 100 }
    ]);
    if (erro) return { erro: erro };
    var taxasValor = e.preco * e.taxasPct / 100;
    var contribuicao = e.preco - e.custoVariavel - taxasValor;
    if (contribuicao <= 0)
      return { erro: 'Cada venda não sobra nada (ou dá prejuízo): assim nunca cobre os custos fixos. Suba o preço ou baixe o custo.' };
    var unidadesExatas = e.fixos / contribuicao;
    var unidades = Math.ceil(unidadesExatas);
    return {
      taxasValor: taxasValor,
      contribuicao: contribuicao,
      contribuicaoPct: contribuicao / e.preco * 100,
      unidadesExatas: unidadesExatas,
      unidades: unidades,
      unidadesPorDia: Math.ceil(unidades / 30),
      receitaEquilibrio: unidades * e.preco
    };
  }

  return { parseNumero: parseNumero, margem: margem, precoIdeal: precoIdeal, pontoEquilibrio: pontoEquilibrio };
});

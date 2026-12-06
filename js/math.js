/* Офлайн-форматтер физических формул (без внешних зависимостей) */
(function () {
  function span(cls, html) {
    return '<span class="' + cls + '">' + html + '</span>';
  }

  window.M = {
    inline: function (html) {
      return span('math', html);
    },
    block: function (html) {
      return span('math-block', html);
    },
    frac: function (num, den) {
      return '<span class="frac"><span class="frac-num">' + num + '</span><span class="frac-den">' + den + '</span></span>';
    },
    vec: function (sym) {
      return '<span class="vec">' + sym + '</span>';
    },
    sub: function (base, s) {
      return base + '<sub>' + s + '</sub>';
    },
    sup: function (base, s) {
      return base + '<sup>' + s + '</sup>';
    },
    sqrt: function (inner) {
      return '<span class="sqrt-wrap"><span class="sqrt-sign">√</span><span class="sqrt-body">' + inner + '</span></span>';
    },
    lim: function (cond, expr) {
      return '<span class="lim-wrap"><span>lim</span><span class="lim-sub">' + cond + '</span></span>' + expr;
    },
    sys: function (rows) {
      return '<span class="sys-wrap"><span class="sys-brace">{</span><span class="sys-rows">' +
        rows.map(function (r) { return '<span>' + r + '</span>'; }).join('') +
        '</span></span>';
    },
    abs: function (inner) {
      return '|' + inner + '|';
    },
    unit: function (u) {
      return '<span style="font-family:var(--font-ui);font-size:0.92em;color:var(--text-secondary)">' + u + '</span>';
    }
  };
})();

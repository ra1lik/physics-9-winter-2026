/* 14 авторских SVG-чертежей и интерактивных стендов для билетов 1–14 */
(function () {
  function defsArrows(idPrefix) {
    return '<defs>' +
      '<marker id="' + idPrefix + '-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diag-ink)"/></marker>' +
      '<marker id="' + idPrefix + '-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diag-red)"/></marker>' +
      '<marker id="' + idPrefix + '-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diag-green)"/></marker>' +
      '<marker id="' + idPrefix + '-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 2 L 8 5 L 0 8 z" fill="var(--diag-axis)"/></marker>' +
      '</defs>';
  }

  function formatSvgMarkup(markup) {
    return String(markup)
      .replace(/\^\{([^}]+)\}/g, '<tspan baseline-shift="super" font-size="72%">$1</tspan>')
      .replace(/_\{([^}]+)\}/g, '<tspan baseline-shift="sub" font-size="72%">$1</tspan>');
  }

  function svgText(x, y, txt, color, anchor, size, weight) {
    return '<text x="' + x + '" y="' + y + '" fill="' + (color || 'var(--text-primary)') + '" text-anchor="' + (anchor || 'start') + '" font-family="var(--font-ui)" font-size="' + (size || 13) + '" font-weight="' + (weight || 500) + '">' + formatSvgMarkup(txt) + '</text>';
  }

  /* ========================================================================
     1. Траектория, путь l и вектор перемещения Δr
     ======================================================================== */
  function render1(el) {
    el.innerHTML =
      '<div class="diagram-header">' +
      '<h3 class="diagram-title">Траектория, путь и вектор перемещения</h3>' +
      '<span class="diagram-caption">Длина дуги l всегда больше или равна модулю вектора перемещения |Δr|</span>' +
      '</div>' +
      '<div class="diagram-stage">' +
      '<svg viewBox="0 0 640 270" role="img" aria-label="Траектория, путь и вектор перемещения">' +
      defsArrows('d1') +
      '<line x1="60" y1="220" x2="580" y2="220" stroke="var(--diag-axis)" stroke-width="1.5" marker-end="url(#d1-axis)"/>' +
      '<line x1="80" y1="238" x2="80" y2="28" stroke="var(--diag-axis)" stroke-width="1.5" marker-end="url(#d1-axis)"/>' +
      svgText(588, 224, 'x, м', 'var(--diag-axis)', 'start', 13) +
      svgText(88, 32, 'y, м', 'var(--diag-axis)', 'start', 13) +
      svgText(66, 236, 'O', 'var(--diag-axis)', 'end', 13) +
      /* Радиус-векторы r_нач и r_кон */
      '<line x1="80" y1="220" x2="176" y2="164" stroke="var(--diag-axis)" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#d1-axis)"/>' +
      '<line x1="80" y1="220" x2="496" y2="108" stroke="var(--diag-axis)" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#d1-axis)"/>' +
      svgText(116, 182, 'r_{нач}', 'var(--text-secondary)', 'end', 13) +
      svgText(320, 178, 'r_{кон}', 'var(--text-secondary)', 'start', 13) +
      /* Криволинейная траектория (путь l) */
      '<path d="M 180 162 C 250 48, 390 42, 500 106" fill="none" stroke="var(--diag-ink)" stroke-width="2.5"/>' +
      svgText(330, 56, 'Траектория (путь l)', 'var(--diag-ink)', 'middle', 14) +
      /* Вектор перемещения Δr */
      '<line x1="180" y1="162" x2="496" y2="107" stroke="var(--diag-red)" stroke-width="2.5" marker-end="url(#d1-red)"/>' +
      svgText(348, 124, 'Δr = r_{кон} − r_{нач}', 'var(--diag-red)', 'middle', 14) +
      /* Точки A и B */
      '<circle cx="180" cy="162" r="5" fill="var(--bg-card)" stroke="var(--diag-ink)" stroke-width="2"/>' +
      '<circle cx="500" cy="106" r="5" fill="var(--bg-card)" stroke="var(--diag-ink)" stroke-width="2"/>' +
      svgText(172, 150, 'A (t_{0})', 'var(--text-primary)', 'end', 13) +
      svgText(512, 102, 'B (t)', 'var(--text-primary)', 'start', 13) +
      '</svg>' +
      '</div>';
  }

  /* ========================================================================
     2. Интерактивные графики РПД: x(t), vx(t), l(t)
     ======================================================================== */
  function render2(el) {
    var vx = 3;
    var x0 = 2;

    el.innerHTML =
      '<div class="diagram-header">' +
      '<h3 class="diagram-title">Графики равномерного прямолинейного движения</h3>' +
      '<span class="diagram-caption">Наклон x(t) равен v<sub>x</sub>; площадь под v<sub>x</sub>(t) со знаком — перемещение Δx, а l(t) никогда не убывает</span>' +
      '</div>' +
      '<div class="diagram-stage"><svg id="d2-svg" viewBox="0 0 680 230" role="img" aria-label="Графики РПД"></svg></div>' +
      '<div class="diagram-controls"><div class="controls-row">' +
      '<div class="control-field"><div class="control-label"><span>Скорость v<sub>x</sub></span><span class="control-value" id="d2-vx-val"></span></div><input id="d2-vx" type="range" min="-4" max="4" step="1" value="3"></div>' +
      '<div class="control-field"><div class="control-label"><span>Начальная координата x<sub>0</sub></span><span class="control-value" id="d2-x0-val"></span></div><input id="d2-x0" type="range" min="-4" max="6" step="1" value="2"></div>' +
      '</div><div class="readout-grid" id="d2-readout"></div></div>';

    var svg = el.querySelector('#d2-svg');
    var vxInput = el.querySelector('#d2-vx');
    var x0Input = el.querySelector('#d2-x0');
    var vxVal = el.querySelector('#d2-vx-val');
    var x0Val = el.querySelector('#d2-x0-val');
    var readout = el.querySelector('#d2-readout');

    function draw() {
      vx = parseFloat(vxInput.value);
      x0 = parseFloat(x0Input.value);
      vxVal.textContent = (vx > 0 ? '+' : '') + vx + ' м/с';
      x0Val.textContent = x0 + ' м';

      var tMax = 4;
      var xEnd = x0 + vx * tMax;
      var lEnd = Math.abs(vx) * tMax;

      function panel(ox, title, yLabel, yMin, yMax, fn, color, fillArea) {
        var pw = 175, ph = 150, oy = 38;
        var zeroY = oy + ph * (yMax / (yMax - yMin));
        var s = '';
        s += svgText(ox + pw / 2, 22, title, 'var(--text-primary)', 'middle', 13.5, 500);
        // Оси
        s += '<line x1="' + ox + '" y1="' + zeroY + '" x2="' + (ox + pw + 12) + '" y2="' + zeroY + '" stroke="var(--diag-axis)" stroke-width="1.3" marker-end="url(#d2-axis)"/>';
        s += '<line x1="' + ox + '" y1="' + (oy + ph + 10) + '" x2="' + ox + '" y2="' + (oy - 8) + '" stroke="var(--diag-axis)" stroke-width="1.3" marker-end="url(#d2-axis)"/>';
        s += svgText(ox + pw + 14, zeroY + 4, 't, с', 'var(--diag-axis)', 'start', 11.5);
        s += svgText(ox + 6, oy - 4, yLabel, 'var(--diag-axis)', 'start', 11.5);
        s += svgText(ox - 6, zeroY + 4, '0', 'var(--diag-axis)', 'end', 11.5);

        var y0Px = oy + ph * ((yMax - fn(0)) / (yMax - yMin));
        var y1Px = oy + ph * ((yMax - fn(tMax)) / (yMax - yMin));
        var x1Px = ox + pw;

        if (fillArea && vx !== 0) {
          s += '<polygon points="' + ox + ',' + zeroY + ' ' + ox + ',' + y0Px + ' ' + x1Px + ',' + y1Px + ' ' + x1Px + ',' + zeroY + '" fill="' + (vx > 0 ? 'var(--accent-soft)' : 'var(--err-soft)') + '"/>';
        }
        s += '<line x1="' + ox + '" y1="' + y0Px + '" x2="' + x1Px + '" y2="' + y1Px + '" stroke="' + color + '" stroke-width="2.5"/>';
        s += '<circle cx="' + ox + '" cy="' + y0Px + '" r="3.5" fill="' + color + '"/>';
        s += '<circle cx="' + x1Px + '" cy="' + y1Px + '" r="3.5" fill="' + color + '"/>';
        s += svgText(x1Px - 4, Math.min(Math.max(y1Px - 8, oy + 10), oy + ph - 4), fn(tMax).toFixed(0), color, 'end', 12);
        return s;
      }

      svg.innerHTML = defsArrows('d2') +
        panel(34, 'x(t) = x_{0} + v_{x}t', 'x, м', -16, 22, function (t) { return x0 + vx * t; }, 'var(--diag-ink)', false) +
        panel(256, 'v_{x}(t) = const', 'v_{x}, м/с', -5, 5, function () { return vx; }, 'var(--diag-red)', true) +
        panel(478, 'l(t) = |v_{x}|t', 'l, м', 0, 18, function (t) { return Math.abs(vx) * t; }, 'var(--diag-green)', false);

      readout.innerHTML =
        '<div class="readout-item"><div class="readout-label">Координата при t = 4 с</div><div class="readout-val">' + xEnd + ' м</div></div>' +
        '<div class="readout-item"><div class="readout-label">Перемещение Δx</div><div class="readout-val">' + (vx * tMax > 0 ? '+' : '') + (vx * tMax) + ' м</div></div>' +
        '<div class="readout-item"><div class="readout-label">Путь l(4 с)</div><div class="readout-val">' + lEnd + ' м</div></div>';
    }

    vxInput.addEventListener('input', draw);
    x0Input.addEventListener('input', draw);
    draw();
  }

  /* ========================================================================
     3. Интерактивные графики РУД (с разворотом и без)
     ======================================================================== */
  function render3(el) {
    var mode = 'turn';
    el.innerHTML =
      '<div class="diagram-header">' +
      '<h3 class="diagram-title">Графики равноускоренного движения: разгон и разворот</h3>' +
      '<span class="diagram-caption">После остановки v<sub>x</sub> меняет знак, парабола x(t) поворачивает, а путь l(t) продолжает расти</span>' +
      '</div>' +
      '<div class="diagram-stage"><svg id="d3-svg" viewBox="0 0 700 230" role="img" aria-label="Графики РУД"></svg></div>' +
      '<div class="diagram-controls"><div class="controls-row">' +
      '<div class="seg-group" id="d3-modes">' +
      '<button type="button" class="seg-btn active" data-mode="turn">Торможение и разворот (v<sub>0</sub> = +8, a<sub>x</sub> = −2)</button>' +
      '<button type="button" class="seg-btn" data-mode="accel">Разгон в одну сторону (v<sub>0</sub> = 0, a<sub>x</sub> = +2)</button>' +
      '</div></div><div class="readout-grid" id="d3-readout"></div></div>';

    var svg = el.querySelector('#d3-svg');
    var readout = el.querySelector('#d3-readout');
    var buttons = el.querySelectorAll('#d3-modes .seg-btn');

    function draw() {
      var v0 = mode === 'turn' ? 8 : 0;
      var ax = mode === 'turn' ? -2 : 2;
      var tMax = 6;
      var tTurn = ax < 0 && v0 > 0 ? -v0 / ax : null;

      function xFn(t) { return v0 * t + 0.5 * ax * t * t; }
      function vFn(t) { return v0 + ax * t; }
      function lFn(t) {
        if (tTurn === null || t <= tTurn) return Math.abs(xFn(t));
        var xT = xFn(tTurn);
        return Math.abs(xT) + Math.abs(xFn(t) - xT);
      }

      function buildPlot(ox, title, yLabel, yMin, yMax, fn, color) {
        var pw = 132, ph = 148, oy = 40;
        var zeroY = oy + ph * (yMax / (yMax - yMin));
        var s = svgText(ox + pw / 2, 22, title, 'var(--text-primary)', 'middle', 13, 500);
        s += '<line x1="' + ox + '" y1="' + zeroY + '" x2="' + (ox + pw + 10) + '" y2="' + zeroY + '" stroke="var(--diag-axis)" stroke-width="1.2" marker-end="url(#d3-axis)"/>';
        s += '<line x1="' + ox + '" y1="' + (oy + ph + 8) + '" x2="' + ox + '" y2="' + (oy - 8) + '" stroke="var(--diag-axis)" stroke-width="1.2" marker-end="url(#d3-axis)"/>';
        s += svgText(ox + pw + 12, zeroY + 4, 't', 'var(--diag-axis)', 'start', 11);
        s += svgText(ox + 5, oy - 4, yLabel, 'var(--diag-axis)', 'start', 11);

        var pts = [];
        for (var i = 0; i <= 36; i++) {
          var t = (tMax * i) / 36;
          var px = ox + (t / tMax) * pw;
          var py = oy + ph * ((yMax - fn(t)) / (yMax - yMin));
          pts.push(px.toFixed(1) + ',' + py.toFixed(1));
        }
        s += '<polyline fill="none" stroke="' + color + '" stroke-width="2.4" points="' + pts.join(' ') + '"/>';
        if (tTurn !== null) {
          var tx = ox + (tTurn / tMax) * pw;
          s += '<line x1="' + tx + '" y1="' + oy + '" x2="' + tx + '" y2="' + (oy + ph) + '" stroke="var(--diag-axis)" stroke-width="1" stroke-dasharray="3 3"/>';
        }
        return s;
      }

      svg.innerHTML = defsArrows('d3') +
        buildPlot(22, 'a_{x}(t), м/с^{2}', 'a_{x}', -4, 4, function () { return ax; }, 'var(--diag-red)') +
        buildPlot(194, 'v_{x}(t), м/с', 'v_{x}', -6, 14, vFn, 'var(--diag-ink)') +
        buildPlot(366, 'x(t), м', 'x', -4, 40, xFn, 'var(--diag-ink)') +
        buildPlot(538, 'l(t), м', 'l', 0, 40, lFn, 'var(--diag-green)');

      readout.innerHTML =
        '<div class="readout-item"><div class="readout-label">Момент разворота</div><div class="readout-val">' + (tTurn !== null ? tTurn + ' с' : 'нет') + '</div></div>' +
        '<div class="readout-item"><div class="readout-label">Координата x(6 с)</div><div class="readout-val">' + xFn(6) + ' м</div></div>' +
        '<div class="readout-item"><div class="readout-label">Путь l(6 с)</div><div class="readout-val">' + lFn(6) + ' м</div></div>';
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        mode = btn.getAttribute('data-mode');
        buttons.forEach(function (b) { b.classList.toggle('active', b === btn); });
        draw();
      });
    });
    draw();
  }

  /* ========================================================================
     4. Вертикальный бросок вверх и свободное падение
     ======================================================================== */
  function render4(el) {
    el.innerHTML =
      '<div class="diagram-header">' +
      '<h3 class="diagram-title">Вертикальный бросок вверх: y(t) и v<sub>y</sub>(t)</h3>' +
      '<span class="diagram-caption">Ось Oy направлена вверх (a<sub>y</sub> = −g). В верхней точке v<sub>y</sub> = 0, но ускорение равно −g</span>' +
      '</div>' +
      '<div class="diagram-stage">' +
      '<svg viewBox="0 0 640 250" role="img" aria-label="Графики вертикального броска вверх">' +
      defsArrows('d4') +
      /* Левая панель y(t) */
      svgText(165, 24, 'Высота y(t) — парабола', 'var(--text-primary)', 'middle', 13.5) +
      '<line x1="50" y1="210" x2="290" y2="210" stroke="var(--diag-axis)" stroke-width="1.4" marker-end="url(#d4-axis)"/>' +
      '<line x1="50" y1="220" x2="50" y2="38" stroke="var(--diag-axis)" stroke-width="1.4" marker-end="url(#d4-axis)"/>' +
      svgText(296, 214, 't, с', 'var(--diag-axis)', 'start', 12) +
      svgText(58, 42, 'y, м', 'var(--diag-axis)', 'start', 12) +
      '<path d="M 50 210 Q 160 -40 270 210" fill="none" stroke="var(--diag-ink)" stroke-width="2.6"/>' +
      '<line x1="160" y1="85" x2="160" y2="210" stroke="var(--diag-axis)" stroke-width="1" stroke-dasharray="4 3"/>' +
      '<line x1="50" y1="85" x2="160" y2="85" stroke="var(--diag-axis)" stroke-width="1" stroke-dasharray="4 3"/>' +
      '<circle cx="160" cy="85" r="4.5" fill="var(--diag-red)"/>' +
      svgText(44, 89, 'H', 'var(--diag-red)', 'end', 13) +
      svgText(160, 226, 't_{под}', 'var(--text-secondary)', 'middle', 12.5) +
      svgText(270, 226, '2t_{под}', 'var(--text-secondary)', 'middle', 12.5) +
      svgText(170, 74, 'v_{y} = 0, a_{y} = −g', 'var(--diag-red)', 'start', 12) +
      /* Правая панель vy(t) */
      svgText(475, 24, 'Проекция скорости v_{y}(t) — прямая', 'var(--text-primary)', 'middle', 13.5) +
      '<line x1="360" y1="130" x2="600" y2="130" stroke="var(--diag-axis)" stroke-width="1.4" marker-end="url(#d4-axis)"/>' +
      '<line x1="360" y1="220" x2="360" y2="38" stroke="var(--diag-axis)" stroke-width="1.4" marker-end="url(#d4-axis)"/>' +
      svgText(606, 134, 't, с', 'var(--diag-axis)', 'start', 12) +
      svgText(368, 42, 'v_{y}, м/с', 'var(--diag-axis)', 'start', 12) +
      '<polygon points="360,130 360,55 470,130" fill="var(--accent-soft)"/>' +
      '<line x1="360" y1="55" x2="580" y2="205" stroke="var(--diag-red)" stroke-width="2.6"/>' +
      '<circle cx="470" cy="130" r="4" fill="var(--diag-ink)"/>' +
      svgText(354, 59, '+v_{0}', 'var(--diag-red)', 'end', 12.5) +
      svgText(354, 209, '−v_{0}', 'var(--diag-red)', 'end', 12.5) +
      svgText(470, 148, 't_{под}', 'var(--text-secondary)', 'middle', 12.5) +
      svgText(580, 148, '2t_{под}', 'var(--text-secondary)', 'middle', 12.5) +
      svgText(405, 112, 'S = H', 'var(--diag-ink)', 'middle', 12) +
      '</svg>' +
      '</div>';
  }

  /* ========================================================================
     5. Секрет Галилея: треугольники под графиком v<sub>x</sub>(t) = at
     ======================================================================== */
  function render5(el) {
    var rects = '';
    var colW = 75, rowH = 38, ox = 90, oy = 215;
    for (var i = 0; i < 4; i++) {
      var x = ox + i * colW;
      for (var j = 0; j < i; j++) {
        var y = oy - (j + 1) * rowH;
        rects += '<rect x="' + x + '" y="' + y + '" width="' + colW + '" height="' + rowH + '" fill="var(--accent-soft)" stroke="var(--border-strong)" stroke-width="1"/>';
        rects += '<line x1="' + x + '" y1="' + (y + rowH) + '" x2="' + (x + colW) + '" y2="' + y + '" stroke="var(--border-strong)" stroke-width="1"/>';
      }
      var topY = oy - (i + 1) * rowH;
      rects += '<polygon points="' + x + ',' + (topY + rowH) + ' ' + (x + colW) + ',' + (topY + rowH) + ' ' + (x + colW) + ',' + topY + '" fill="var(--ok-soft)" stroke="var(--border-strong)" stroke-width="1"/>';
    }
    var counts = ['1', '3', '5', '7'];
    var labels = '';
    for (var k = 0; k < 4; k++) {
      labels += svgText(ox + k * colW + colW / 2, oy + 20, (k + 1) + 'Δt', 'var(--diag-axis)', 'middle', 12.5);
      labels += svgText(ox + k * colW + colW / 2, oy - k * rowH / 2 - 10, counts[k], 'var(--diag-ink)', 'middle', 15, 600);
    }

    el.innerHTML =
      '<div class="diagram-header">' +
      '<h3 class="diagram-title">Геометрическое доказательство «секрета» Галилея</h3>' +
      '<span class="diagram-caption">Площадь каждого интервала складывается из 1, 3, 5, 7… равных треугольников площадью aΔt<sup>2</sup>/2</span>' +
      '</div>' +
      '<div class="diagram-stage">' +
      '<svg viewBox="0 0 600 255" role="img" aria-label="Секрет Галилея">' +
      defsArrows('d5') +
      rects +
      '<line x1="70" y1="215" x2="430" y2="215" stroke="var(--diag-axis)" stroke-width="1.5" marker-end="url(#d5-axis)"/>' +
      '<line x1="90" y1="230" x2="90" y2="30" stroke="var(--diag-axis)" stroke-width="1.5" marker-end="url(#d5-axis)"/>' +
      '<line x1="90" y1="215" x2="390" y2="63" stroke="var(--diag-red)" stroke-width="2.8"/>' +
      labels +
      svgText(438, 219, 't', 'var(--diag-axis)', 'start', 13) +
      svgText(98, 34, 'v_{x} = at', 'var(--diag-axis)', 'start', 13) +
      svgText(448, 92, 'l_{1} : l_{2} : l_{3} : l_{4}', 'var(--text-secondary)', 'start', 13) +
      svgText(448, 114, '= 1 : 3 : 5 : 7', 'var(--diag-ink)', 'start', 15, 600) +
      svgText(448, 148, 'L_{n} / L_{1} = n^{2}', 'var(--text-secondary)', 'start', 13) +
      '</svg>' +
      '</div>';
  }

  /* ========================================================================
     6. Интерактивный стенд: бросок под углом + радиус кривизны R(t)
     ======================================================================== */
  function render6(el) {
    el.innerHTML =
      '<div class="diagram-header">' +
      '<h3 class="diagram-title">Интерактивный стенд: бросок под углом и радиус кривизны</h3>' +
      '<span class="diagram-caption">Меняйте угол α, скорость v<sub>0</sub> и момент времени t — смотрите разложение ускорения g и окружность кривизны</span>' +
      '</div>' +
      '<div class="diagram-stage"><svg id="d6-svg" viewBox="0 0 680 300" role="img" aria-label="Бросок под углом к горизонту"></svg></div>' +
      '<div class="diagram-controls"><div class="controls-row">' +
      '<div class="control-field"><div class="control-label"><span>Начальная скорость v<sub>0</sub></span><span class="control-value" id="d6-v0-val"></span></div><input id="d6-v0" type="range" min="12" max="24" step="1" value="18"></div>' +
      '<div class="control-field"><div class="control-label"><span>Угол броска α</span><span class="control-value" id="d6-a-val"></span></div><input id="d6-a" type="range" min="20" max="75" step="5" value="50"></div>' +
      '<div class="control-field"><div class="control-label"><span>Момент времени t / T</span><span class="control-value" id="d6-t-val"></span></div><input id="d6-t" type="range" min="0" max="100" step="2" value="30"></div>' +
      '</div><div class="readout-grid" id="d6-readout"></div></div>';

    var svg = el.querySelector('#d6-svg');
    var v0El = el.querySelector('#d6-v0');
    var aEl = el.querySelector('#d6-a');
    var tEl = el.querySelector('#d6-t');
    var v0Val = el.querySelector('#d6-v0-val');
    var aVal = el.querySelector('#d6-a-val');
    var tVal = el.querySelector('#d6-t-val');
    var readout = el.querySelector('#d6-readout');

    function draw() {
      var g = 9.8;
      var v0 = parseFloat(v0El.value);
      var deg = parseFloat(aEl.value);
      var rad = deg * Math.PI / 180;
      var fracT = parseFloat(tEl.value) / 100;

      var T = 2 * v0 * Math.sin(rad) / g;
      var L = v0 * v0 * Math.sin(2 * rad) / g;
      var H = v0 * v0 * Math.sin(rad) * Math.sin(rad) / (2 * g);
      var t = fracT * T;

      var x = v0 * Math.cos(rad) * t;
      var y = v0 * Math.sin(rad) * t - 0.5 * g * t * t;
      var vx = v0 * Math.cos(rad);
      var vy = v0 * Math.sin(rad) - g * t;
      var v = Math.sqrt(vx * vx + vy * vy);
      var cosGamma = vx / v;
      var an = g * cosGamma;
      var R = (v * v) / an;

      v0Val.textContent = v0 + ' м/с';
      aVal.textContent = deg + '°';
      tVal.textContent = t.toFixed(2) + ' с';

      // Масштабирование в SVG
      var ox = 54, oy = 258;
      var scale = Math.min(560 / Math.max(L, 10), 195 / Math.max(H, 5));

      function sx(xm) { return ox + xm * scale; }
      function sy(ym) { return oy - ym * scale; }

      var pts = [];
      for (var i = 0; i <= 48; i++) {
        var ti = (T * i) / 48;
        var xi = v0 * Math.cos(rad) * ti;
        var yi = v0 * Math.sin(rad) * ti - 0.5 * g * ti * ti;
        pts.push(sx(xi).toFixed(1) + ',' + sy(yi).toFixed(1));
      }

      var px = sx(x), py = sy(y);
      // Единичный вектор касательной и нормали (в экранных координатах y вниз!)
      var tx = vx / v, ty = -vy / v;
      var nx = -ty, ny = tx; // смотрит внутрь кривизны (вниз-вправо/вниз-влево)
      if (ny < 0) { nx = -nx; ny = -ny; }

      var rPx = Math.min(R * scale, 1800);
      var cx = px + nx * rPx;
      var cy = py + ny * rPx;

      var vLen = 48;
      var gLen = 42;
      var gDotT = 0 * tx + gLen * ty; // g направлен вниз: (0, +gLen)
      var gDotN = 0 * nx + gLen * ny;

      var s = defsArrows('d6') +
        '<line x1="' + ox + '" y1="' + oy + '" x2="645" y2="' + oy + '" stroke="var(--diag-axis)" stroke-width="1.4" marker-end="url(#d6-axis)"/>' +
        '<line x1="' + ox + '" y1="' + oy + '" x2="' + ox + '" y2="22" stroke="var(--diag-axis)" stroke-width="1.4" marker-end="url(#d6-axis)"/>' +
        svgText(650, oy + 4, 'x, м', 'var(--diag-axis)', 'start', 12) +
        svgText(ox + 8, 28, 'y, м', 'var(--diag-axis)', 'start', 12) +
        /* Соприкасающаяся окружность (ограниченная viewBox клиппингом) */
        '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + rPx.toFixed(1) + '" fill="none" stroke="var(--border-strong)" stroke-width="1.3" stroke-dasharray="5 4"/>' +
        '<polyline fill="none" stroke="var(--diag-ink)" stroke-width="2.5" points="' + pts.join(' ') + '"/>' +
        /* Вектор скорости v */
        '<line x1="' + px.toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + (px + tx * vLen).toFixed(1) + '" y2="' + (py + ty * vLen).toFixed(1) + '" stroke="var(--diag-ink)" stroke-width="2.2" marker-end="url(#d6-ink)"/>' +
        svgText((px + tx * vLen + 6).toFixed(1), (py + ty * vLen - 4).toFixed(1), 'v', 'var(--diag-ink)', 'start', 13) +
        /* Ускорение g, a<sub>n</sub>, a_tau */
        '<line x1="' + px.toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + px.toFixed(1) + '" y2="' + (py + gLen).toFixed(1) + '" stroke="var(--diag-red)" stroke-width="2" marker-end="url(#d6-red)"/>' +
        svgText((px - 8).toFixed(1), (py + gLen + 6).toFixed(1), 'g', 'var(--diag-red)', 'end', 13, 600) +
        '<line x1="' + px.toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + (px + nx * gDotN).toFixed(1) + '" y2="' + (py + ny * gDotN).toFixed(1) + '" stroke="var(--diag-green)" stroke-width="2" marker-end="url(#d6-green)"/>' +
        svgText((px + nx * gDotN + 8).toFixed(1), (py + ny * gDotN + 8).toFixed(1), 'a_{n}', 'var(--diag-green)', 'start', 13, 600) +
        '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="4.5" fill="var(--bg-card)" stroke="var(--diag-ink)" stroke-width="2"/>' +
        svgText(sx(L).toFixed(1), oy + 18, 'L = ' + L.toFixed(1) + ' м', 'var(--text-secondary)', 'middle', 12);

      svg.innerHTML = s;

      readout.innerHTML =
        '<div class="readout-item"><div class="readout-label">Время полёта T</div><div class="readout-val">' + T.toFixed(2) + ' с</div></div>' +
        '<div class="readout-item"><div class="readout-label">Макс. высота H</div><div class="readout-val">' + H.toFixed(1) + ' м</div></div>' +
        '<div class="readout-item"><div class="readout-label">Дальность L</div><div class="readout-val">' + L.toFixed(1) + ' м</div></div>' +
        '<div class="readout-item"><div class="readout-label">Радиус кривизны R(t)</div><div class="readout-val">' + R.toFixed(1) + ' м</div></div>';
    }

    v0El.addEventListener('input', draw);
    aEl.addEventListener('input', draw);
    tEl.addEventListener('input', draw);
    draw();
  }

  /* ========================================================================
     7. Движение по окружности: v, a<sub>n</sub>, a_tau, a и правило буравчика
     ======================================================================== */
  function render7(el) {
    el.innerHTML =
      '<div class="diagram-header">' +
      '<h3 class="diagram-title">Ускорения и угловые векторы при движении по окружности</h3>' +
      '<span class="diagram-caption">Скорость направлена по касательной, нормальное ускорение — к центру, ω и β — вдоль оси вращения</span>' +
      '</div>' +
      '<div class="diagram-stage">' +
      '<svg viewBox="0 0 640 265" role="img" aria-label="Движение по окружности">' +
      defsArrows('d7') +
      /* Окружность слева */
      '<circle cx="170" cy="135" r="88" fill="none" stroke="var(--diag-axis)" stroke-width="1.8" stroke-dasharray="6 4"/>' +
      '<circle cx="170" cy="135" r="3.5" fill="var(--diag-axis)"/>' +
      svgText(158, 146, 'O', 'var(--diag-axis)', 'end', 13) +
      /* Радиус к точке M (угол 35° сверху-справа) */
      '<line x1="170" y1="135" x2="242" y2="85" stroke="var(--diag-axis)" stroke-width="1.4"/>' +
      svgText(202, 122, 'R', 'var(--text-secondary)', 'start', 13) +
      /* Точка M = (242, 85) */
      /* Касательная вверх-влево (-0.57, -0.82) -> v */
      '<line x1="242" y1="85" x2="206" y2="33" stroke="var(--diag-ink)" stroke-width="2.4" marker-end="url(#d7-ink)"/>' +
      svgText(198, 32, 'v, a_{τ}', 'var(--diag-ink)', 'end', 13) +
      /* Нормальное ускорение к центру */
      '<line x1="242" y1="85" x2="193" y2="119" stroke="var(--diag-red)" stroke-width="2.4" marker-end="url(#d7-red)"/>' +
      svgText(224, 120, 'a_{n}', 'var(--diag-red)', 'start', 13) +
      /* Полное ускорение (пример при разгоне) */
      '<line x1="242" y1="85" x2="167" y2="80" stroke="var(--diag-green)" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#d7-green)"/>' +
      svgText(162, 76, 'a', 'var(--diag-green)', 'end', 13.5) +
      '<circle cx="242" cy="85" r="4.5" fill="var(--bg-card)" stroke="var(--diag-ink)" stroke-width="2"/>' +
      /* Справа — ось вращения и правило буравчика */
      '<ellipse cx="480" cy="165" rx="95" ry="28" fill="none" stroke="var(--diag-axis)" stroke-width="1.6"/>' +
      '<line x1="480" y1="225" x2="480" y2="38" stroke="var(--diag-axis)" stroke-width="1.5" stroke-dasharray="5 4"/>' +
      '<line x1="480" y1="165" x2="480" y2="66" stroke="var(--diag-ink)" stroke-width="2.8" marker-end="url(#d7-ink)"/>' +
      '<line x1="480" y1="165" x2="480" y2="105" stroke="var(--diag-green)" stroke-width="2.2" marker-end="url(#d7-green)"/>' +
      svgText(492, 70, 'ω (по правилу буравчика)', 'var(--diag-ink)', 'start', 13) +
      svgText(492, 110, 'β (при разгоне)', 'var(--diag-green)', 'start', 12.5) +
      '<path d="M 415 186 A 75 22 0 0 0 545 186" fill="none" stroke="var(--diag-red)" stroke-width="2" marker-end="url(#d7-red)"/>' +
      svgText(480, 212, 'Направление вращения', 'var(--diag-red)', 'middle', 12.5) +
      '</svg>' +
      '</div>';
  }

  /* ========================================================================
     8. Инерция и шарик в разгоняющемся вагоне (ИСО vs НИСО)
     ======================================================================== */
  function render8(el) {
    el.innerHTML =
      '<div class="diagram-header">' +
      '<h3 class="diagram-title">Первый закон Ньютона: вагон (НИСО) и земля (ИСО)</h3>' +
      '<span class="diagram-caption">При разгоне вагона вправо на гладкий шарик горизонтальные силы не действуют: относительно земли он покоится</span>' +
      '</div>' +
      '<div class="diagram-stage">' +
      '<svg viewBox="0 0 640 230" role="img" aria-label="Инерция шарика в вагоне">' +
      defsArrows('d8') +
      '<line x1="40" y1="190" x2="600" y2="190" stroke="var(--diag-axis)" stroke-width="2"/>' +
      svgText(58, 212, 'Земля (ИСО)', 'var(--text-secondary)', 'start', 13) +
      /* Вагон */
      '<rect x="130" y="60" width="320" height="110" rx="6" fill="var(--bg-card)" stroke="var(--diag-axis)" stroke-width="2"/>' +
      '<circle cx="185" cy="178" r="11" fill="var(--bg-raised)" stroke="var(--diag-axis)" stroke-width="2"/>' +
      '<circle cx="395" cy="178" r="11" fill="var(--bg-raised)" stroke="var(--diag-axis)" stroke-width="2"/>' +
      '<line x1="465" y1="115" x2="545" y2="115" stroke="var(--diag-red)" stroke-width="2.5" marker-end="url(#d8-red)"/>' +
      svgText(505, 102, 'a_{вагона}', 'var(--diag-red)', 'middle', 13.5) +
      /* Стол в вагоне и шарик */
      '<line x1="210" y1="138" x2="380" y2="138" stroke="var(--diag-axis)" stroke-width="2"/>' +
      '<circle cx="290" cy="126" r="11" fill="var(--accent-soft)" stroke="var(--diag-ink)" stroke-width="2"/>' +
      '<line x1="290" y1="126" x2="290" y2="162" stroke="var(--diag-ink)" stroke-width="1.8" marker-end="url(#d8-ink)"/>' +
      '<line x1="290" y1="126" x2="290" y2="90" stroke="var(--diag-green)" stroke-width="1.8" marker-end="url(#d8-green)"/>' +
      svgText(302, 95, 'N', 'var(--diag-green)', 'start', 13) +
      svgText(302, 160, 'mg', 'var(--diag-ink)', 'start', 13) +
      '<line x1="274" y1="126" x2="225" y2="126" stroke="var(--diag-red)" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#d8-red)"/>' +
      svgText(235, 114, 'смещение в НИСО', 'var(--diag-red)', 'middle', 11.5) +
      '</svg>' +
      '</div>';
  }

  /* ========================================================================
     9. Преобразования Галилея и треугольник скоростей (ЛСО и ДСО)
     ======================================================================== */
  function render9(el) {
    el.innerHTML =
      '<div class="diagram-header">' +
      '<h3 class="diagram-title">Закон сложения скоростей и преобразования Галилея</h3>' +
      '<span class="diagram-caption">Абсолютная скорость (в ЛСО) равна векторной сумме относительной (в ДСО) и переносной (ДСО отн. ЛСО)</span>' +
      '</div>' +
      '<div class="diagram-stage">' +
      '<svg viewBox="0 0 640 245" role="img" aria-label="Треугольник скоростей и преобразования Галилея">' +
      defsArrows('d9') +
      /* Слева: треугольник скоростей */
      svgText(165, 26, 'Треугольник скоростей', 'var(--text-primary)', 'middle', 13.5) +
      '<line x1="60" y1="190" x2="255" y2="190" stroke="var(--diag-green)" stroke-width="2.6" marker-end="url(#d9-green)"/>' +
      '<line x1="260" y1="190" x2="222" y2="75" stroke="var(--diag-red)" stroke-width="2.6" marker-end="url(#d9-red)"/>' +
      '<line x1="60" y1="190" x2="218" y2="75" stroke="var(--diag-ink)" stroke-width="2.8" marker-end="url(#d9-ink)"/>' +
      svgText(160, 212, 'v_{пер} (скорость ДСО отн. ЛСО)', 'var(--diag-green)', 'middle', 12.5) +
      svgText(252, 132, 'v_{отн} (в ДСО)', 'var(--diag-red)', 'start', 12.5) +
      svgText(125, 116, 'v_{абс} = v_{отн} + v_{пер}', 'var(--diag-ink)', 'end', 13) +
      /* Справа: две системы отсчёта K и K' */
      svgText(490, 26, 'Системы K (ЛСО) и K′ (ДСО)', 'var(--text-primary)', 'middle', 13.5) +
      '<line x1="365" y1="190" x2="600" y2="190" stroke="var(--diag-axis)" stroke-width="1.5" marker-end="url(#d9-axis)"/>' +
      '<line x1="365" y1="190" x2="365" y2="55" stroke="var(--diag-axis)" stroke-width="1.5" marker-end="url(#d9-axis)"/>' +
      svgText(355, 206, 'O (K)', 'var(--diag-axis)', 'middle', 12) +
      '<line x1="455" y1="155" x2="600" y2="155" stroke="var(--diag-ink)" stroke-width="1.5" marker-end="url(#d9-ink)"/>' +
      '<line x1="455" y1="155" x2="455" y2="62" stroke="var(--diag-ink)" stroke-width="1.5" marker-end="url(#d9-ink)"/>' +
      svgText(455, 173, 'O′ (K′)', 'var(--diag-ink)', 'middle', 12) +
      '<line x1="465" y1="88" x2="530" y2="88" stroke="var(--diag-green)" stroke-width="2.2" marker-end="url(#d9-green)"/>' +
      svgText(498, 78, 'u', 'var(--diag-green)', 'middle', 13) +
      svgText(490, 220, 'x′ = x − ut,  t′ = t', 'var(--text-secondary)', 'middle', 13) +
      '</svg>' +
      '</div>';
  }

  /* ========================================================================
     10. Сравнение сил II и III законов Ньютона (ящик на опоре)
     ======================================================================== */
  function render10(el) {
    el.innerHTML =
      '<div class="diagram-header">' +
      '<h3 class="diagram-title">Разграничение сил II и III законов Ньютона</h3>' +
      '<span class="diagram-caption">II закон связывает силы на одном теле (mg и N при a = 0); III закон — пару на разных телах (N и P)</span>' +
      '</div>' +
      '<div class="diagram-stage">' +
      '<svg viewBox="0 0 640 250" role="img" aria-label="Сравнение сил II и III законов Ньютона">' +
      defsArrows('d10') +
      /* Опора */
      '<rect x="90" y="152" width="460" height="22" rx="3" fill="var(--bg-raised)" stroke="var(--diag-axis)" stroke-width="1.5"/>' +
      svgText(104, 168, 'Опора (стол)', 'var(--text-secondary)', 'start', 12) +
      /* Тело */
      '<rect x="260" y="76" width="120" height="76" rx="6" fill="var(--bg-card)" stroke="var(--diag-ink)" stroke-width="2"/>' +
      svgText(320, 118, 'Тело m', 'var(--text-primary)', 'middle', 14) +
      /* Силы на тело: mg вниз, N вверх */
      '<line x1="320" y1="114" x2="320" y2="215" stroke="var(--diag-ink)" stroke-width="2.4" marker-end="url(#d10-ink)"/>' +
      svgText(330, 212, 'mg (гравитац., на тело)', 'var(--diag-ink)', 'start', 12.5) +
      '<line x1="320" y1="152" x2="320" y2="34" stroke="var(--diag-green)" stroke-width="2.4" marker-end="url(#d10-green)"/>' +
      svgText(330, 44, 'N (упругая, опора → тело)', 'var(--diag-green)', 'start', 12.5) +
      /* Вес тела P на опору */
      '<line x1="286" y1="152" x2="286" y2="226" stroke="var(--diag-red)" stroke-width="2.4" marker-end="url(#d10-red)"/>' +
      svgText(276, 224, 'P (упругая, тело → опора)', 'var(--diag-red)', 'end', 12.5) +
      /* Скобки-пояснения */
      svgText(36, 58, 'По II закону (a = 0):', 'var(--text-secondary)', 'start', 12.5) +
      svgText(36, 78, 'N + mg = 0 (одно тело)', 'var(--diag-ink)', 'start', 13) +
      svgText(435, 58, 'По III закону (всегда):', 'var(--text-secondary)', 'start', 12.5) +
      svgText(435, 78, 'P = −N (разные тела)', 'var(--diag-red)', 'start', 13) +
      '</svg>' +
      '</div>';
  }

  /* ========================================================================
     11. Сложение сил (принцип суперпозиции)
     ======================================================================== */
  function render11(el) {
    el.innerHTML =
      '<div class="diagram-header">' +
      '<h3 class="diagram-title">Принцип суперпозиции и равнодействующая сила</h3>' +
      '<span class="diagram-caption">Действие нескольких сил на материальную точку заменяется их векторной суммой R = F<sub>1</sub> + F<sub>2</sub></span>' +
      '</div>' +
      '<div class="diagram-stage">' +
      '<svg viewBox="0 0 640 245" role="img" aria-label="Сложение сил по правилу параллелограмма">' +
      defsArrows('d11') +
      '<line x1="70" y1="205" x2="570" y2="205" stroke="var(--diag-axis)" stroke-width="1.3" marker-end="url(#d11-axis)"/>' +
      '<line x1="90" y1="220" x2="90" y2="25" stroke="var(--diag-axis)" stroke-width="1.3" marker-end="url(#d11-axis)"/>' +
      svgText(576, 209, 'x', 'var(--diag-axis)', 'start', 12) +
      svgText(98, 28, 'y', 'var(--diag-axis)', 'start', 12) +
      /* Параллелограмм */
      '<line x1="210" y1="95" x2="490" y2="55" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="5 4"/>' +
      '<line x1="370" y1="165" x2="490" y2="55" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="5 4"/>' +
      /* F1, F2, R */
      '<line x1="90" y1="205" x2="366" y2="166" stroke="var(--diag-ink)" stroke-width="2.5" marker-end="url(#d11-ink)"/>' +
      '<line x1="90" y1="205" x2="207" y2="98" stroke="var(--diag-green)" stroke-width="2.5" marker-end="url(#d11-green)"/>' +
      '<line x1="90" y1="205" x2="486" y2="56" stroke="var(--diag-red)" stroke-width="2.8" marker-end="url(#d11-red)"/>' +
      svgText(240, 194, 'F_{1}', 'var(--diag-ink)', 'middle', 14) +
      svgText(134, 134, 'F_{2}', 'var(--diag-green)', 'end', 14) +
      svgText(315, 112, 'R = F_{1} + F_{2}', 'var(--diag-red)', 'middle', 14.5, 600) +
      '</svg>' +
      '</div>';
  }

  /* ========================================================================
     12. Опыт Кавендиша (вид сверху) и тяготение к центру Земли
     ======================================================================== */
  function render12(el) {
    el.innerHTML =
      '<div class="diagram-header">' +
      '<h3 class="diagram-title">Опыт Кавендиша (крутильные весы Митчелла) и тяготение</h3>' +
      '<span class="diagram-caption">Вид сверху на крутильные весы: большие шары M = 158 кг притягивают малые шарики m = 0,73 кг, закручивая нить</span>' +
      '</div>' +
      '<div class="diagram-stage">' +
      '<svg viewBox="0 0 640 245" role="img" aria-label="Схема опыта Кавендиша и тяготение">' +
      defsArrows('d12') +
      /* Слева: весы Кавендиша (вид сверху) */
      svgText(175, 24, 'Крутильные весы (вид сверху)', 'var(--text-primary)', 'middle', 13.5) +
      /* Коромысло */
      '<line x1="88" y1="150" x2="262" y2="100" stroke="var(--diag-axis)" stroke-width="2.5"/>' +
      '<circle cx="175" cy="125" r="4" fill="var(--diag-ink)"/>' +
      svgText(175, 146, 'Нить', 'var(--text-muted)', 'middle', 11.5) +
      /* Малые шары m */
      '<circle cx="88" cy="150" r="8" fill="var(--diag-ink)"/>' +
      '<circle cx="262" cy="100" r="8" fill="var(--diag-ink)"/>' +
      svgText(74, 168, 'm', 'var(--diag-ink)', 'end', 13) +
      svgText(274, 96, 'm', 'var(--diag-ink)', 'start', 13) +
      /* Большие шары M */
      '<circle cx="88" cy="86" r="22" fill="var(--bg-card)" stroke="var(--diag-axis)" stroke-width="2"/>' +
      '<circle cx="262" cy="164" r="22" fill="var(--bg-card)" stroke="var(--diag-axis)" stroke-width="2"/>' +
      svgText(88, 91, 'M', 'var(--text-primary)', 'middle', 13.5) +
      svgText(262, 169, 'M', 'var(--text-primary)', 'middle', 13.5) +
      /* Силы притяжения */
      '<line x1="88" y1="142" x2="88" y2="112" stroke="var(--diag-red)" stroke-width="2" marker-end="url(#d12-red)"/>' +
      '<line x1="262" y1="108" x2="262" y2="138" stroke="var(--diag-red)" stroke-width="2" marker-end="url(#d12-red)"/>' +
      svgText(100, 126, 'F_{гр}', 'var(--diag-red)', 'start', 12) +
      svgText(250, 130, 'F_{гр}', 'var(--diag-red)', 'end', 12) +
      svgText(175, 224, 'ρ_{З} ≈ 5,45 г/см^{3};  G ≈ 6,67·10^{−11} Н·м^{2}/кг^{2}', 'var(--text-secondary)', 'middle', 12) +
      /* Справа: центральность тяготения к Земле */
      svgText(490, 24, 'Сила тяготения направлена к центру', 'var(--text-primary)', 'middle', 13.5) +
      '<circle cx="490" cy="130" r="46" fill="var(--accent-soft)" stroke="var(--diag-ink)" stroke-width="2"/>' +
      svgText(490, 135, 'Земля', 'var(--diag-ink)', 'middle', 13.5) +
      '<circle cx="490" cy="48" r="5" fill="var(--diag-green)"/>' +
      '<line x1="490" y1="53" x2="490" y2="80" stroke="var(--diag-red)" stroke-width="2" marker-end="url(#d12-red)"/>' +
      '<circle cx="578" cy="108" r="5" fill="var(--diag-green)"/>' +
      '<line x1="573" y1="109" x2="540" y2="117" stroke="var(--diag-red)" stroke-width="2" marker-end="url(#d12-red)"/>' +
      '<circle cx="404" cy="158" r="5" fill="var(--diag-green)"/>' +
      '<line x1="409" y1="156" x2="442" y2="145" stroke="var(--diag-red)" stroke-width="2" marker-end="url(#d12-red)"/>' +
      svgText(490, 224, 'g(h) = G·M_{З} / (R_{З} + h)^{2}', 'var(--text-secondary)', 'middle', 12.5) +
      '</svg>' +
      '</div>';
  }

  /* ========================================================================
     13. Интерактивная диаграмма растяжения σ(ε) (участки OA..EF/EF')
     ======================================================================== */
  function render13(el) {
    var stages = [
      { id: 'OA', label: 'OA: Закон Гука', desc: 'Линейная упругая деформация (σ = Eε, tgφ = E). В точке A — предел пропорциональности σ<sub>п</sub>.' },
      { id: 'AB', label: 'AB: Нелинейная упругость', desc: 'Закон Гука уже не выполняется, но после снятия нагрузки образец полностью восстанавливает форму. Точка B — предел упругости σ<sub>упр</sub>.' },
      { id: 'BC', label: 'BC: Пластическая область', desc: 'После снятия нагрузки остаётся необратимая остаточная деформация.' },
      { id: 'CD', label: 'CD: Площадка текучести', desc: 'Деформация заметно растёт практически без роста нагрузки; σ<sub>т</sub> — предел текучести.' },
      { id: 'DE', label: 'DE: Упрочнение', desc: 'Перестройка кристаллической решётки: чтобы деформировать образец дальше, нужно большее усилие. Точка E — предел прочности σ<sub>пр</sub>.' },
      { id: 'EF', label: 'EF / EF′: Шейка и разрыв', desc: 'В слабом месте сечение резко сужается (шейка, S ↓): условное напряжение F/S<sub>0</sub> падает (EF), а истинное F/S<sub>тек</sub> растёт до разрыва (EF′).' }
    ];
    var activeIdx = 0;

    el.innerHTML =
      '<div class="diagram-header">' +
      '<h3 class="diagram-title">Диаграмма растяжения металлического образца σ(ε)</h3>' +
      '<span class="diagram-caption">Выберите участок, чтобы увидеть физический смысл и пределы</span>' +
      '</div>' +
      '<div class="diagram-stage"><svg id="d13-svg" viewBox="0 0 640 265" role="img" aria-label="Диаграмма растяжения σ(ε)"></svg></div>' +
      '<div class="diagram-controls">' +
      '<div class="seg-group" id="d13-btns"></div>' +
      '<div class="callout" id="d13-info"></div>' +
      '</div>';

    var svg = el.querySelector('#d13-svg');
    var btnsWrap = el.querySelector('#d13-btns');
    var info = el.querySelector('#d13-info');

    btnsWrap.innerHTML = stages.map(function (st, idx) {
      return '<button type="button" class="seg-btn' + (idx === 0 ? ' active' : '') + '" data-idx="' + idx + '">' + st.label + '</button>';
    }).join('');

    function draw() {
      var pts = {
        O: [70, 225],
        A: [115, 130],
        B: [138, 108],
        C: [175, 100],
        D: [275, 100],
        E: [425, 48],
        F: [500, 92],
        Fp: [520, 28]
      };

      var segPaths = [
        'M ' + pts.O.join(' ') + ' L ' + pts.A.join(' '),
        'M ' + pts.A.join(' ') + ' Q 124 116 ' + pts.B.join(' '),
        'M ' + pts.B.join(' ') + ' Q 152 102 ' + pts.C.join(' '),
        'M ' + pts.C.join(' ') + ' L ' + pts.D.join(' '),
        'M ' + pts.D.join(' ') + ' Q 345 48 ' + pts.E.join(' '),
        'M ' + pts.E.join(' ') + ' Q 465 55 ' + pts.F.join(' ')
      ];

      var s = defsArrows('d13') +
        '<line x1="60" y1="225" x2="590" y2="225" stroke="var(--diag-axis)" stroke-width="1.5" marker-end="url(#d13-axis)"/>' +
        '<line x1="70" y1="240" x2="70" y2="20" stroke="var(--diag-axis)" stroke-width="1.5" marker-end="url(#d13-axis)"/>' +
        svgText(596, 229, 'ε = Δl/l_{0}', 'var(--diag-axis)', 'start', 12) +
        svgText(78, 24, 'σ = F/S', 'var(--diag-axis)', 'start', 12);

      // Пределы (пунктир на ось σ)
      s += '<line x1="70" y1="130" x2="115" y2="130" stroke="var(--border-strong)" stroke-dasharray="3 3"/>' + svgText(64, 134, 'σ_{п}', 'var(--text-muted)', 'end', 11.5);
      s += '<line x1="70" y1="108" x2="138" y2="108" stroke="var(--border-strong)" stroke-dasharray="3 3"/>' + svgText(64, 112, 'σ_{упр}', 'var(--text-muted)', 'end', 11.5);
      s += '<line x1="70" y1="100" x2="175" y2="100" stroke="var(--border-strong)" stroke-dasharray="3 3"/>' + svgText(64, 96, 'σ_{т}', 'var(--text-muted)', 'end', 11.5);
      s += '<line x1="70" y1="48" x2="425" y2="48" stroke="var(--border-strong)" stroke-dasharray="3 3"/>' + svgText(64, 52, 'σ_{пр}', 'var(--text-muted)', 'end', 11.5);

      // Кривая
      segPaths.forEach(function (d, idx) {
        var isActive = idx === activeIdx;
        s += '<path d="' + d + '" fill="none" stroke="' + (isActive ? 'var(--diag-red)' : 'var(--diag-ink)') + '" stroke-width="' + (isActive ? '3.5' : '2') + '"/>';
      });
      // Истинное напряжение EF'
      s += '<path d="M ' + pts.E.join(' ') + ' Q 485 38 ' + pts.Fp.join(' ') + '" fill="none" stroke="' + (activeIdx === 5 ? 'var(--diag-green)' : 'var(--diag-axis)') + '" stroke-width="' + (activeIdx === 5 ? '2.5' : '1.5') + '" stroke-dasharray="5 4"/>';

      // Подписи точек
      Object.keys(pts).forEach(function (k) {
        var p = pts[k];
        var label = k === 'Fp' ? 'F′' : k;
        s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="var(--bg-card)" stroke="var(--diag-ink)" stroke-width="1.6"/>';
        var dy = (k === 'O' || k === 'A' || k === 'F') ? 16 : -10;
        var dx = k === 'O' ? -10 : 4;
        s += svgText(p[0] + dx, p[1] + dy, label, 'var(--text-primary)', 'middle', 12.5, 500);
      });
      svgText(225, 118, 'площадка текучести', 'var(--text-muted)', 'middle', 11.5);

      svg.innerHTML = s;
      info.innerHTML = '<strong>' + stages[activeIdx].label + ':</strong> ' + stages[activeIdx].desc;
    }

    btnsWrap.querySelectorAll('.seg-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeIdx = parseInt(btn.getAttribute('data-idx'), 10);
        btnsWrap.querySelectorAll('.seg-btn').forEach(function (b) { b.classList.toggle('active', b === btn); });
        draw();
      });
    });
    draw();
  }

  /* ========================================================================
     14. Интерактивный стенд: сухое трение покоя/скольжения + кривая Штрибека
     ======================================================================== */
  function render14(el) {
    el.innerHTML =
      '<div class="diagram-header">' +
      '<h3 class="diagram-title">Сухое трение и кривая Штрибека</h3>' +
      '<span class="diagram-caption">Слева — зависимость F<sub>тр</sub> от тяги (покой до μ<sub>s</sub>N, затем срыв в скольжение μ<sub>k</sub>N); справа — кривая Штрибека μ(v)</span>' +
      '</div>' +
      '<div class="diagram-stage"><svg id="d14-svg" viewBox="0 0 660 245" role="img" aria-label="Сухое трение и кривая Штрибека"></svg></div>' +
      '<div class="diagram-controls"><div class="controls-row">' +
      '<div class="control-field"><div class="control-label"><span>Приложенная тяга F<sub>тяги</sub> (при F<sub>пок,max</sub> = 10 Н, F<sub>ск</sub> = 8 Н)</span><span class="control-value" id="d14-f-val"></span></div><input id="d14-f" type="range" min="0" max="16" step="1" value="6"></div>' +
      '</div><div class="readout-grid" id="d14-readout"></div></div>';

    var svg = el.querySelector('#d14-svg');
    var fEl = el.querySelector('#d14-f');
    var fVal = el.querySelector('#d14-f-val');
    var readout = el.querySelector('#d14-readout');

    function draw() {
      var fPull = parseFloat(fEl.value);
      var fMax = 10, fSlide = 8;
      var moving = fPull > fMax;
      var fFric = moving ? fSlide : fPull;
      fVal.textContent = fPull + ' Н';

      // Левый график: F<sub>тр</sub>(F<sub>тяги</sub>)
      var ox = 52, oy = 205, pw = 230, ph = 155;
      var xScale = pw / 16, yScale = ph / 12;
      var mx = ox + fMax * xScale;
      var myMax = oy - fMax * yScale;
      var mySlide = oy - fSlide * yScale;
      var curX = ox + fPull * xScale;
      var curY = oy - fFric * yScale;

      var s = defsArrows('d14') +
        svgText(167, 22, 'Сухое трение: F_{тр}(F_{тяги})', 'var(--text-primary)', 'middle', 13.5) +
        '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + pw + 12) + '" y2="' + oy + '" stroke="var(--diag-axis)" stroke-width="1.4" marker-end="url(#d14-axis)"/>' +
        '<line x1="' + ox + '" y1="' + (oy + 10) + '" x2="' + ox + '" y2="36" stroke="var(--diag-axis)" stroke-width="1.4" marker-end="url(#d14-axis)"/>' +
        svgText(ox + pw + 14, oy + 4, 'F_{тяги}, Н', 'var(--diag-axis)', 'start', 11.5) +
        svgText(ox + 6, 40, 'F_{тр}, Н', 'var(--diag-axis)', 'start', 11.5) +
        /* Линия покоя y = x до 10 */
        '<line x1="' + ox + '" y1="' + oy + '" x2="' + mx + '" y2="' + myMax + '" stroke="var(--diag-ink)" stroke-width="2.5"/>' +
        /* Плавный спад (Штрибек) и скольжение */
        '<path d="M ' + mx + ' ' + myMax + ' Q ' + (mx + 6) + ' ' + mySlide + ' ' + (mx + 14) + ' ' + mySlide + ' L ' + (ox + pw) + ' ' + mySlide + '" fill="none" stroke="var(--diag-red)" stroke-width="2.5"/>' +
        '<line x1="' + ox + '" y1="' + myMax + '" x2="' + mx + '" y2="' + myMax + '" stroke="var(--border-strong)" stroke-dasharray="3 3"/>' +
        svgText(ox - 6, myMax + 4, 'μ_{s}N', 'var(--text-muted)', 'end', 11.5) +
        svgText(ox - 6, mySlide + 4, 'μ_{k}N', 'var(--text-muted)', 'end', 11.5) +
        '<circle cx="' + curX.toFixed(1) + '" cy="' + curY.toFixed(1) + '" r="5" fill="var(--bg-card)" stroke="var(--diag-green)" stroke-width="2.5"/>' +

        /* Правый график: кривая Штрибека */
        svgText(495, 22, 'Кривая Штрибека μ(v) со смазкой', 'var(--text-primary)', 'middle', 13.5) +
        '<line x1="365" y1="205" x2="625" y2="205" stroke="var(--diag-axis)" stroke-width="1.4" marker-end="url(#d14-axis)"/>' +
        '<line x1="365" y1="215" x2="365" y2="36" stroke="var(--diag-axis)" stroke-width="1.4" marker-end="url(#d14-axis)"/>' +
        svgText(630, 209, 'v', 'var(--diag-axis)', 'start', 12) +
        svgText(372, 40, 'μ', 'var(--diag-axis)', 'start', 12) +
        '<path d="M 372 62 C 392 148, 422 178, 468 178 C 520 178, 565 156, 615 138" fill="none" stroke="var(--diag-ink)" stroke-width="2.6"/>' +
        '<line x1="468" y1="178" x2="468" y2="205" stroke="var(--border-strong)" stroke-dasharray="3 3"/>' +
        '<circle cx="468" cy="178" r="4" fill="var(--diag-red)"/>' +
        svgText(468, 195, 'минимум', 'var(--diag-red)', 'middle', 11.5) +
        svgText(405, 88, 'плёнка', 'var(--text-muted)', 'start', 11.5) +
        svgText(545, 130, 'вязкое сопр.', 'var(--text-muted)', 'start', 11.5);

      svg.innerHTML = s;

      readout.innerHTML =
        '<div class="readout-item"><div class="readout-label">Режим</div><div class="readout-val">' + (moving ? 'Скольжение' : 'Покой') + '</div></div>' +
        '<div class="readout-item"><div class="readout-label">Сила трения F<sub>тр</sub></div><div class="readout-val">' + fFric + ' Н</div></div>' +
        '<div class="readout-item"><div class="readout-label">Равнодействующая</div><div class="readout-val">' + (moving ? (fPull - fSlide) + ' Н' : '0 Н') + '</div></div>';
    }

    fEl.addEventListener('input', draw);
    draw();
  }

  window.DIAGRAMS = {
    1: render1, 2: render2, 3: render3, 4: render4, 5: render5, 6: render6, 7: render7,
    8: render8, 9: render9, 10: render10, 11: render11, 12: render12, 13: render13, 14: render14
  };
})();

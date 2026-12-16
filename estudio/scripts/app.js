(function () {
  'use strict';
  var D = window.OMEGA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var KEY = 'omega-estudio-v1';
  var st = { done: {}, qmark: {}, oral: {}, cards: {}, quiz: [], theme: '' };
  try { var raw = localStorage.getItem(KEY); if (raw) { var o = JSON.parse(raw); for (var k in o) st[k] = o[k]; } } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function md(s) { // markdown mínimo en línea: **negrita**, *cursiva*
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<i>$2</i>');
  }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var LV = {}; D.niveles.forEach(function (n) { LV[n.n] = n; });
  var AR = {}; D.areas.forEach(function (a) { AR[a.id] = a; });

  // ---------- tema ----------
  function applyTheme() { if (st.theme) document.documentElement.setAttribute('data-theme', st.theme); else document.documentElement.removeAttribute('data-theme'); }
  applyTheme();

  // ---------- barra lateral ----------
  function secPct(b) { var n = b.secs.length, d = 0; b.secs.forEach(function (s) { if (st.done[s.id]) d++; }); return n ? Math.round((100 * d) / n) : 0; }
  function renderSide(cur) {
    var h = '<h4>Contenido</h4>';
    D.bloques.forEach(function (b) {
      var p = secPct(b);
      h += '<a class="b' + (cur && cur.b === b.id ? ' on' : '') + '" href="#/leer/' + b.id + '">' + esc(b.corto) + (p === 100 ? '<span class="ck">✓</span>' : '') + '</a>';
      h += '<div class="bar"><i style="width:' + p + '%"></i></div>';
      if (cur && cur.b === b.id) b.secs.forEach(function (s) {
        h += '<a class="s' + (cur.s === s.id ? ' on' : '') + '" href="#/leer/' + b.id + '/' + s.id + '">' + esc(s.t) + (st.done[s.id] ? '<span class="ck">✓</span>' : '') + '</a>';
      });
    });
    h += '<h4>Práctica</h4><a href="#/preguntas">Banco de preguntas (' + D.preguntas.length + ')</a><a href="#/tarjetas">Tarjetas de memoria (' + D.tarjetas.length + ')</a><a href="#/quiz">Cuestionario (' + D.quiz.length + ')</a><a href="#/oral">Simulador de examen oral</a><a href="#/progreso">Mi progreso</a>';
    $('#side').innerHTML = h;
  }

  // ---------- router ----------
  function show(mode) {
    $$('.view').forEach(function (v) { v.hidden = v.id !== 'view-' + mode; });
    $$('.modes a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-mode') === mode); });
    document.body.classList.remove('side-open');
  }
  function route() {
    var h = location.hash.replace(/^#\/?/, '').split('/');
    var mode = h[0] || 'inicio';
    if (mode === 'leer') {
      var b = h[1] || D.bloques[0].id, s = h[2];
      show('leer');
      $$('.bloque').forEach(function (a) { a.hidden = a.getAttribute('data-b') !== b; });
      pager(b);
      renderSide({ b: b, s: s });
      syncChecks();
      if (s) { var el = document.getElementById(s); if (el) el.scrollIntoView(); } else window.scrollTo(0, 0);
      return;
    }
    if (!VIEWS[mode]) mode = 'inicio';
    show(mode);
    renderSide(null);
    VIEWS[mode]();
    window.scrollTo(0, 0);
  }
  function pager(b) {
    var i = D.bloques.findIndex(function (x) { return x.id === b; });
    var p = D.bloques[i - 1], n = D.bloques[i + 1];
    $('#pager').innerHTML = (p ? '<a href="#/leer/' + p.id + '"><small>← Anterior</small>' + esc(p.corto) + '</a>' : '<span></span>') + (n ? '<a class="next" href="#/leer/' + n.id + '"><small>Siguiente →</small>' + esc(n.corto) + '</a>' : '<a class="next" href="#/preguntas"><small>Siguiente →</small>Banco de preguntas</a>');
  }
  function syncChecks() { $$('input[data-sec]').forEach(function (c) { c.checked = !!st.done[c.getAttribute('data-sec')]; }); }
  document.addEventListener('change', function (e) {
    var c = e.target;
    if (c.matches && c.matches('input[data-sec]')) {
      if (c.checked) st.done[c.getAttribute('data-sec')] = 1; else delete st.done[c.getAttribute('data-sec')];
      save();
      var h = location.hash.split('/'); renderSide({ b: h[2], s: h[3] });
    }
  });

  // ---------- vistas ----------
  var VIEWS = {};
  VIEWS.inicio = function () {
    var cards = D.bloques.map(function (b) {
      return '<a class="gc" href="#/leer/' + b.id + '"><b>' + esc(b.corto) + '</b><span>' + b.secs.length + ' secciones</span><div class="pbar"><i style="width:' + secPct(b) + '%"></i></div></a>';
    }).join('');
    $('#view-inicio').innerHTML =
      '<div class="hero"><h1>Defender OMEGA desde cualquier pregunta.</h1><p>Material de estudio para el examen final oral de Simulación Empresarial. No es para memorizar respuestas: es para entender por qué decidimos lo que decidimos, qué pasó después y cómo se razona cualquier indicador que señalen las profesoras.</p></div>' +
      '<div class="how"><h3>Cómo usarlo</h3><ol>' +
      '<li><b>Contenido</b>: catorce bloques. Las cajas grises son <b>teoría general</b> (no son datos de OMEGA); las azules son <b>OMEGA</b>; las verdes enseñan <b>cómo razonar</b>; las rojas, <b>errores frecuentes</b>. Marcá cada sección como «estudiado».</li>' +
      '<li><b>Preguntas</b>: ' + D.preguntas.length + ' preguntas en cinco niveles, con respuesta oral, explicación, datos, repregunta y errores a evitar. Filtrá por área y nivel.</li>' +
      '<li><b>Tarjetas</b> para cifras y conceptos, <b>Cuestionario</b> de opción múltiple y <b>Simulador oral</b>: pregunta al azar, reloj, respuesta modelo y autoevaluación.</li>' +
      '<li>El progreso se guarda solo en este navegador. Con <b>/</b> se abre el buscador.</li></ol>' +
      '<p><b>Plan sugerido (4 días):</b> día 1, bloques I, II y III · día 2, IV a VI · día 3, VII, VIII y IX · día 4, X a XIII, banco de preguntas nivel 4–5 y simulador oral. La mañana del examen: Bloque XIV.</p></div>' +
      '<div class="grid-cards">' + cards + '</div>' +
      '<div class="grid-cards"><a class="gc" href="#/preguntas"><b>Banco de preguntas</b><span>' + D.preguntas.length + ' preguntas · 5 niveles</span></a><a class="gc" href="#/tarjetas"><b>Tarjetas de memoria</b><span>' + D.tarjetas.length + ' tarjetas</span></a><a class="gc" href="#/quiz"><b>Cuestionario</b><span>' + D.quiz.length + ' preguntas de opción múltiple</span></a><a class="gc" href="#/oral"><b>Simulador de examen oral</b><span>pregunta al azar con reloj</span></a></div>';
  };

  // Preguntas
  var qf = { area: '', niveles: {}, txt: '', marcadas: false, orden: 'area' };
  function qCard(p, open) {
    var a = AR[p.area];
    return '<details class="q"' + (open ? ' open' : '') + ' id="q-' + p.id + '"><summary><span class="tag n' + p.nivel + '">N' + p.nivel + '</span><span class="qt">' + esc(p.q) + '<br><small class="slide-ref">' + esc(a ? a.t : '') + ' · ' + esc(p.id) + '</small></span><button class="mark-q' + (st.qmark[p.id] ? ' on' : '') + '" data-mark="' + p.id + '" title="Marcar para repasar">★</button></summary><div class="qb">' +
      '<span class="lbl">Respuesta oral breve</span><div class="oral">' + md(p.oral) + '</div>' +
      '<span class="lbl">Explicación desarrollada</span><p>' + md(p.desarrollo) + '</p>' +
      '<span class="lbl">Aplicación a OMEGA</span><p>' + md(p.omega) + '</p>' +
      '<span class="lbl">Datos relevantes</span><p>' + md(p.datos) + '</p>' +
      '<span class="lbl">Posible repregunta</span><p><b>' + md(p.repregunta) + '</b><br>' + md(p.rr) + '</p>' +
      '<span class="lbl">Errores frecuentes</span><p class="err">' + md(p.errores) + '</p>' +
      '<p class="slide-ref">Diapositiva relacionada: ' + esc(p.slide) + '</p></div></details>';
  }
  VIEWS.preguntas = function () {
    var v = $('#view-preguntas');
    var opts = '<option value="">Todas las áreas</option>' + D.areas.map(function (a) { return '<option value="' + a.id + '"' + (qf.area === a.id ? ' selected' : '') + '>' + esc(a.t) + ' (' + D.preguntas.filter(function (p) { return p.area === a.id; }).length + ')</option>'; }).join('');
    v.innerHTML = '<h1>Banco de preguntas</h1><p>' + D.niveles.map(function (n) { return '<span class="tag n' + n.n + '">N' + n.n + '</span> ' + esc(n.t); }).join(' · ') + '</p>' +
      '<div class="filters"><select id="qa">' + opts + '</select>' + D.niveles.map(function (n) { return '<button class="chip' + (qf.niveles[n.n] ? ' on' : '') + '" data-lv="' + n.n + '">Nivel ' + n.n + '</button>'; }).join('') +
      '<input id="qt" type="search" placeholder="Filtrar texto" value="' + esc(qf.txt) + '"><button class="chip' + (qf.marcadas ? ' on' : '') + '" id="qm">★ Marcadas</button><button class="chip" id="qr">Orden aleatorio</button><button class="chip" id="qx">Abrir todas</button></div><div id="qlist"></div>';
    drawQ();
    $('#qa').onchange = function () { qf.area = this.value; drawQ(); };
    $('#qt').oninput = function () { qf.txt = this.value; drawQ(); };
    $('#qm').onclick = function () { qf.marcadas = !qf.marcadas; this.classList.toggle('on'); drawQ(); };
    $('#qr').onclick = function () { qf.orden = qf.orden === 'rand' ? 'area' : 'rand'; this.classList.toggle('on'); drawQ(); };
    $('#qx').onclick = function () { var all = $$('#qlist details'); var o = all.some(function (d) { return !d.open; }); all.forEach(function (d) { d.open = o; }); };
    $$('[data-lv]', v).forEach(function (b) { b.onclick = function () { var n = this.getAttribute('data-lv'); if (qf.niveles[n]) delete qf.niveles[n]; else qf.niveles[n] = 1; this.classList.toggle('on'); drawQ(); }; });
  };
  function drawQ() {
    var t = norm(qf.txt), lv = Object.keys(qf.niveles);
    var list = D.preguntas.filter(function (p) {
      if (qf.area && p.area !== qf.area) return false;
      if (lv.length && lv.indexOf(String(p.nivel)) < 0) return false;
      if (qf.marcadas && !st.qmark[p.id]) return false;
      if (t && norm(p.q + ' ' + p.oral + ' ' + p.desarrollo + ' ' + p.omega).indexOf(t) < 0) return false;
      return true;
    });
    if (qf.orden === 'rand') list = shuffle(list);
    $('#qlist').innerHTML = '<p class="counter">' + list.length + ' preguntas</p>' + list.map(function (p) { return qCard(p, false); }).join('');
  }
  document.addEventListener('click', function (e) {
    var m = e.target.closest && e.target.closest('[data-mark]');
    if (m) { e.preventDefault(); var id = m.getAttribute('data-mark'); if (st.qmark[id]) delete st.qmark[id]; else st.qmark[id] = 1; m.classList.toggle('on'); save(); }
  });

  // Tarjetas
  var fc = { list: [], i: 0, tema: '', solo: false };
  VIEWS.tarjetas = function () {
    var temas = []; D.tarjetas.forEach(function (t) { if (temas.indexOf(t.tema) < 0) temas.push(t.tema); });
    $('#view-tarjetas').innerHTML = '<h1>Tarjetas de memoria</h1><p>Tocá la tarjeta para darla vuelta. Respondé en voz alta antes de mirar.</p><div class="filters"><select id="ft"><option value="">Todos los temas</option>' + temas.map(function (t) { return '<option' + (fc.tema === t ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select><button class="chip' + (fc.solo ? ' on' : '') + '" id="fs">Solo las que no sé</button><button class="chip" id="fr">Mezclar</button></div><div class="fc-wrap"><div class="counter" id="fn"></div><div class="fc" id="fcard"><div class="fc-in"><div class="fc-f"></div><div class="fc-b"></div></div></div><div class="fc-ctl"><button class="btn ghost" id="fp">← Anterior</button><button class="btn bad" id="fno">Repasar</button><button class="btn ok" id="fyes">La sé</button><button class="btn ghost" id="fnx">Siguiente →</button></div></div>';
    function build() {
      fc.list = D.tarjetas.filter(function (t) { return (!fc.tema || t.tema === fc.tema) && (!fc.solo || st.cards[t.id] !== 'si'); });
      fc.i = 0; draw();
    }
    function draw() {
      var c = fc.list[fc.i];
      $('#fcard').classList.remove('flip');
      if (!c) { $('.fc-f').innerHTML = '¡No quedan tarjetas en este filtro!'; $('.fc-b').innerHTML = ''; $('#fn').textContent = ''; return; }
      $('.fc-f').innerHTML = '<small>' + esc(c.tema) + '</small>' + md(c.f);
      $('.fc-b').innerHTML = '<small>' + esc(c.tema) + '</small>' + md(c.b);
      var known = D.tarjetas.filter(function (t) { return st.cards[t.id] === 'si'; }).length;
      $('#fn').textContent = (fc.i + 1) + ' / ' + fc.list.length + ' · sabés ' + known + ' de ' + D.tarjetas.length + (st.cards[c.id] ? ' · esta: ' + (st.cards[c.id] === 'si' ? 'la sé' : 'a repasar') : '');
    }
    function mv(d) { if (!fc.list.length) return; fc.i = (fc.i + d + fc.list.length) % fc.list.length; draw(); }
    function mark(v) { var c = fc.list[fc.i]; if (!c) return; st.cards[c.id] = v; save(); mv(1); }
    $('#fcard').onclick = function () { this.classList.toggle('flip'); };
    $('#fp').onclick = function () { mv(-1); }; $('#fnx').onclick = function () { mv(1); };
    $('#fyes').onclick = function () { mark('si'); }; $('#fno').onclick = function () { mark('no'); };
    $('#ft').onchange = function () { fc.tema = this.value; build(); };
    $('#fs').onclick = function () { fc.solo = !fc.solo; this.classList.toggle('on'); build(); };
    $('#fr').onclick = function () { fc.list = shuffle(fc.list); fc.i = 0; draw(); };
    build();
  };

  // Cuestionario
  VIEWS.quiz = function () {
    var v = $('#view-quiz');
    var temas = []; D.quiz.forEach(function (q) { if (temas.indexOf(q.tema) < 0) temas.push(q.tema); });
    v.innerHTML = '<h1>Cuestionario</h1><p>Preguntas de opción múltiple con explicación. Sirven para chequear conceptos y cifras; el oral exige además explicarlos.</p><div class="panel"><div class="filters"><select id="zt"><option value="">Todos los temas</option>' + temas.map(function (t) { return '<option>' + esc(t) + '</option>'; }).join('') + '</select><select id="zn"><option value="10">10 preguntas</option><option value="20">20 preguntas</option><option value="999">Todas</option></select><button class="btn" id="zgo">Empezar</button></div></div><div id="zbox"></div>';
    $('#zgo').onclick = function () {
      var t = $('#zt').value, n = +$('#zn').value;
      var list = shuffle(D.quiz.filter(function (q) { return !t || q.tema === t; })).slice(0, n);
      var i = 0, ok = 0;
      function q() {
        if (i >= list.length) {
          st.quiz.push({ d: new Date().toISOString().slice(0, 10), ok: ok, n: list.length, t: t || 'Todos' }); save();
          $('#zbox').innerHTML = '<div class="panel"><h2>Resultado: ' + ok + ' / ' + list.length + '</h2><p>' + (ok / list.length >= 0.8 ? 'Muy bien. Pasá al simulador oral para practicar la explicación.' : 'Repasá las explicaciones de las que fallaste y volvé a intentarlo.') + '</p><button class="btn" id="zagain">Otra vez</button></div>';
          $('#zagain').onclick = function () { $('#zgo').click(); };
          return;
        }
        var it = list[i];
        $('#zbox').innerHTML = '<div class="panel"><p class="counter">' + (i + 1) + ' / ' + list.length + ' · ' + esc(it.tema) + '</p><h3>' + md(it.q) + '</h3>' + it.ops.map(function (o, k) { return '<button class="opt" data-k="' + k + '">' + md(o) + '</button>'; }).join('') + '<div id="zexp"></div></div>';
        $$('.opt').forEach(function (b) {
          b.onclick = function () {
            if ($('#zexp').innerHTML) return;
            var k = +this.getAttribute('data-k');
            if (k === it.ok) ok++;
            $$('.opt').forEach(function (x) { var kk = +x.getAttribute('data-k'); if (kk === it.ok) x.classList.add('ok'); else if (kk === k) x.classList.add('bad'); });
            $('#zexp').innerHTML = '<p><b>' + (k === it.ok ? 'Correcto.' : 'Incorrecto.') + '</b> ' + md(it.exp) + '</p><button class="btn" id="znext">Siguiente</button>';
            $('#znext').onclick = function () { i++; q(); };
          };
        });
      }
      q();
    };
  };

  // Simulador oral
  var oral = { secs: 60, lv: '', t: null };
  VIEWS.oral = function () {
    var v = $('#view-oral');
    v.innerHTML = '<h1>Simulador de examen oral</h1><p>Sale una pregunta al azar. Pensá y respondé en voz alta mientras corre el reloj; después compará con la respuesta modelo y la repregunta. Sé honesto con la autoevaluación: lo que marques como «Con dudas» o «No la sabía» vuelve a salir más seguido.</p><div class="panel"><div class="filters"><select id="ol"><option value="">Todos los niveles</option>' + D.niveles.map(function (n) { return '<option value="' + n.n + '">Nivel ' + n.n + ' · ' + esc(n.t) + '</option>'; }).join('') + '</select><select id="oa"><option value="">Todas las áreas</option>' + D.areas.map(function (a) { return '<option value="' + a.id + '">' + esc(a.t) + '</option>'; }).join('') + '</select><select id="os"><option value="45">45 s</option><option value="60" selected>60 s</option><option value="90">90 s</option><option value="120">2 min</option></select><button class="btn" id="ogo">Nueva pregunta</button></div></div><div id="obox"></div>';
    $('#ogo').onclick = nuevo;
  };
  function pick() {
    var lv = $('#ol').value, ar = $('#oa').value;
    var pool = D.preguntas.filter(function (p) { return (!lv || String(p.nivel) === lv) && (!ar || p.area === ar); });
    var w = [];
    pool.forEach(function (p) { var r = st.oral[p.id]; var n = r === 'bien' ? 1 : r === 'dudas' ? 3 : r === 'mal' ? 5 : 3; for (var i = 0; i < n; i++) w.push(p); });
    return w[Math.floor(Math.random() * w.length)];
  }
  function nuevo() {
    clearInterval(oral.t);
    var p = pick(); if (!p) { $('#obox').innerHTML = '<p>No hay preguntas con ese filtro.</p>'; return; }
    var left = +$('#os').value;
    $('#obox').innerHTML = '<div class="panel"><p><span class="tag n' + p.nivel + '">Nivel ' + p.nivel + '</span> <small class="slide-ref">' + esc(AR[p.area].t) + '</small></p><h2>' + esc(p.q) + '</h2><div class="timer" id="otm"></div><p style="text-align:center"><button class="btn" id="oshow">Ver respuesta modelo</button></p><div id="oans" class="hidden"><span class="lbl">Respuesta oral</span><div class="q"><div class="qb" style="border:0"><div class="oral">' + md(p.oral) + '</div><span class="lbl">Por qué</span><p>' + md(p.desarrollo) + '</p><span class="lbl">Con datos de OMEGA</span><p>' + md(p.omega) + '</p><p>' + md(p.datos) + '</p><span class="lbl">La profesora repregunta</span><p><b>' + md(p.repregunta) + '</b></p><p><button class="btn ghost" id="orr">Ver respuesta a la repregunta</button></p><p id="orrt" class="hidden">' + md(p.rr) + '</p><span class="lbl">Errores a evitar</span><p class="err">' + md(p.errores) + '</p></div></div><p><b>¿Cómo te fue?</b></p><div class="fc-ctl" style="justify-content:flex-start"><button class="btn ok" data-ev="bien">La respondí bien</button><button class="btn ghost" data-ev="dudas">Con dudas</button><button class="btn bad" data-ev="mal">No la sabía</button></div></div></div>';
    function tick() { var el = $('#otm'); if (!el) return clearInterval(oral.t); el.textContent = Math.floor(left / 60) + ':' + ('0' + (left % 60)).slice(-2); el.classList.toggle('low', left <= 10); if (left-- <= 0) { clearInterval(oral.t); el.textContent = 'Tiempo'; } }
    tick(); oral.t = setInterval(tick, 1000);
    $('#oshow').onclick = function () { clearInterval(oral.t); $('#oans').classList.remove('hidden'); this.parentNode.classList.add('hidden'); };
    $('#orr').onclick = function () { $('#orrt').classList.remove('hidden'); this.classList.add('hidden'); };
    $$('[data-ev]').forEach(function (b) { b.onclick = function () { st.oral[p.id] = this.getAttribute('data-ev'); save(); nuevo(); }; });
  }

  // Progreso
  VIEWS.progreso = function () {
    var totS = 0, doneS = 0; D.bloques.forEach(function (b) { totS += b.secs.length; b.secs.forEach(function (s) { if (st.done[s.id]) doneS++; }); });
    var ev = { bien: 0, dudas: 0, mal: 0 }; Object.keys(st.oral).forEach(function (k) { ev[st.oral[k]]++; });
    var known = D.tarjetas.filter(function (t) { return st.cards[t.id] === 'si'; }).length;
    var rows = D.bloques.map(function (b) { return '<tr><td><a href="#/leer/' + b.id + '">' + esc(b.corto) + '</a></td><td>' + secPct(b) + '%</td></tr>'; }).join('');
    var weak = D.preguntas.filter(function (p) { return st.oral[p.id] === 'mal' || st.oral[p.id] === 'dudas'; });
    $('#view-progreso').innerHTML = '<h1>Mi progreso</h1><p>Se guarda solo en este navegador y este dispositivo.</p><div class="panel"><span class="stat"><b>' + doneS + ' / ' + totS + '</b>secciones estudiadas</span><span class="stat"><b>' + Object.keys(st.oral).length + ' / ' + D.preguntas.length + '</b>preguntas practicadas</span><span class="stat"><b>' + ev.bien + '</b>respondidas bien</span><span class="stat"><b>' + known + ' / ' + D.tarjetas.length + '</b>tarjetas sabidas</span><span class="stat"><b>' + Object.keys(st.qmark).length + '</b>preguntas marcadas ★</span></div>' +
      '<h2>Por bloque</h2><div class="tw"><table><tr><th>Bloque</th><th>Estudiado</th></tr>' + rows + '</table></div>' +
      '<h2>Preguntas a reforzar (' + weak.length + ')</h2>' + (weak.length ? weak.map(function (p) { return qCard(p, false); }).join('') : '<p>Todavía no marcaste preguntas con dudas en el simulador oral.</p>') +
      '<h2>Cuestionarios</h2>' + (st.quiz.length ? '<div class="tw"><table><tr><th>Fecha</th><th>Tema</th><th>Resultado</th></tr>' + st.quiz.slice(-15).reverse().map(function (r) { return '<tr><td>' + r.d + '</td><td>' + esc(r.t) + '</td><td>' + r.ok + ' / ' + r.n + '</td></tr>'; }).join('') + '</table></div>' : '<p>Sin cuestionarios todavía.</p>') +
      '<p><button class="btn ghost" id="preset">Borrar todo el progreso</button></p>';
    $('#preset').onclick = function () { if (confirm('¿Borrar todo el progreso guardado en este navegador?')) { st = { done: {}, qmark: {}, oral: {}, cards: {}, quiz: [], theme: st.theme }; save(); VIEWS.progreso(); } };
  };

  // ---------- buscador ----------
  var Q = $('#q'), R = $('#results');
  function snippet(txt, terms) {
    var n = norm(txt), i = n.indexOf(terms[0]); if (i < 0) i = 0;
    var s = Math.max(0, i - 60), out = esc(txt.slice(s, s + 190));
    terms.forEach(function (t) { if (t.length < 3) return; var re = new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'); out = out.replace(re, '<mark>$1</mark>'); });
    return (s ? '…' : '') + out + '…';
  }
  function search() {
    var raw = Q.value.trim(); if (raw.length < 2) { R.hidden = true; return; }
    var terms = norm(raw).split(/\s+/).filter(Boolean), res = [];
    function score(text, title) { var n = norm(text), tt = norm(title), sc = 0; for (var i = 0; i < terms.length; i++) { if (n.indexOf(terms[i]) < 0 && tt.indexOf(terms[i]) < 0) return 0; sc += (tt.indexOf(terms[i]) >= 0 ? 5 : 0) + 1; } return sc; }
    D.idx.forEach(function (s) { var sc = score(s.x, s.t); if (sc) res.push({ sc: sc + 1, h: '#/leer/' + s.b + '/' + s.s, t: s.t, sub: s.bt, x: s.x }); });
    D.preguntas.forEach(function (p) { var tx = p.q + ' ' + p.oral + ' ' + p.desarrollo; var sc = score(tx, p.q); if (sc) res.push({ sc: sc, h: '#/preguntas', qid: p.id, t: p.q, sub: 'Pregunta ' + p.id + ' · nivel ' + p.nivel, x: p.oral }); });
    D.tarjetas.forEach(function (c) { var sc = score(c.f + ' ' + c.b, c.f); if (sc) res.push({ sc: sc - 0.5, h: '#/tarjetas', t: c.f, sub: 'Tarjeta · ' + c.tema, x: c.b }); });
    res.sort(function (a, b) { return b.sc - a.sc; });
    R.innerHTML = res.length ? res.slice(0, 30).map(function (r) { return '<a href="' + r.h + '"' + (r.qid ? ' data-qid="' + r.qid + '"' : '') + '><b>' + esc(r.t) + '</b><small>' + esc(r.sub) + '</small><small>' + snippet(r.x, terms) + '</small></a>'; }).join('') : '<p style="padding:8px 10px;margin:0">Sin resultados.</p>';
    R.hidden = false;
  }
  Q.addEventListener('input', search);
  Q.addEventListener('focus', search);
  R.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) return;
    R.hidden = true;
    var qid = a.getAttribute('data-qid');
    if (qid) { e.preventDefault(); qf = { area: '', niveles: {}, txt: '', marcadas: false, orden: 'area' }; location.hash = '#/preguntas'; setTimeout(function () { var d = document.getElementById('q-' + qid); if (d) { d.open = true; d.scrollIntoView(); } }, 60); }
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.search')) R.hidden = true; });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== Q && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); Q.focus(); }
    if (e.key === 'Escape') { R.hidden = true; Q.blur(); document.body.classList.remove('side-open'); }
  });

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var a = b.getAttribute('data-act');
    if (a === 'menu') document.body.classList.toggle('side-open');
    if (a === 'theme') { var dark = st.theme ? st.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; st.theme = dark ? 'light' : 'dark'; save(); applyTheme(); }
  });
  $('#side').addEventListener('click', function (e) { if (e.target.closest('a')) document.body.classList.remove('side-open'); });

  window.addEventListener('hashchange', route);
  route();
})();

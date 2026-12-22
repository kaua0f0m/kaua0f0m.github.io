/* festas.js — temas de época da página inicial e das traduções legado.
   natal: 1º a 30 de dezembro · anonovo: 31 de dezembro e 1º de janeiro · halloween: 25 a 31 de outubro
   · aniversario: 26 de novembro, o aniversário do Kauã.
   Põe a classe "festa-<nome>" no <html> (e "natal" no Natal; o visual de cada página fica no CSS dela)
   e deixa window.Festa = {nome}, que o bolinhas.js usa para trocar a bola principal.
   Cada festa tem um efeito de fundo que não pega clique: neve, confete, morcegos ou brilhos.
   <script src="festas.js" data-neve="pixel"> desenha os efeitos em pixel (página legado).
   ?debug=1 mostra um painel para trocar de festa e simular a virada.
   Para conferir fora da época: ?festa=natal, ?festa=anonovo, ?festa=halloween, ?festa=aniversario ou ?festa=nenhuma. */
(() => {
  const hoje = new Date(), m = hoje.getMonth(), d = hoje.getDate();
  const teste = /[?&]festa=(natal|anonovo|halloween|aniversario|nenhuma)/.exec(location.search);
  const nome = teste ? (teste[1] === 'nenhuma' ? null : teste[1])
    : m === 11 && d <= 30 ? 'natal' : (m === 11 && d === 31) || (m === 0 && d === 1) ? 'anonovo' : m === 9 && d >= 25 ? 'halloween' : m === 10 && d === 26 ? 'aniversario' : null;
  window.Festa = {nome};

  // ?debug=1: painel no canto para trocar de festa e simular a virada sem esperar a data
  if (/[?&]debug=1/.test(location.search)){
    const OP = [['', 'hoje'], ['nenhuma', 'sem festa'], ['natal', 'Natal'], ['anonovo', 'Ano-novo'], ['contagem', 'virada em 15 s'], ['halloween', 'Halloween'], ['aniversario', 'Aniversário']];
    const atual = /[?&]contagem=/.test(location.search) ? 'contagem' : teste ? teste[1] : '';
    const ir = v => { const q = new URLSearchParams({debug:'1'});
      if (v === 'contagem'){ q.set('festa', 'anonovo'); q.set('contagem', '15'); } else if (v) q.set('festa', v);
      location.href = location.pathname + '?' + q + location.hash; };
    const montar = () => {
      const el = document.createElement('div');
      el.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:60;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100vw - 24px);padding:8px;background:rgba(10,10,10,.92);border:1px solid #333;border-radius:8px;font:500 11px/1 "JetBrains Mono",ui-monospace,monospace;color:#9a9a9a';
      el.innerHTML = '<span style="align-self:center;margin-right:4px">festa' + (nome ? ': <b style="color:#ffd23f">' + nome + '</b>' : '') + '</span>' + OP.map(([v, t]) =>
        `<button type="button" data-v="${v}" style="font:inherit;cursor:pointer;padding:6px 9px;border-radius:5px;border:1px solid ${v === atual ? '#ffd23f' : '#333'};background:${v === atual ? '#ffd23f' : '#111'};color:${v === atual ? '#000' : '#ddd'}">${t}</button>`).join('');
      el.addEventListener('click', e => { const b = e.target.closest('button'); if (b) ir(b.dataset.v); });
      document.body.appendChild(el);
    };
    document.body ? montar() : addEventListener('DOMContentLoaded', montar);
  }
  if (!nome) return;
  document.documentElement.classList.add('festa-' + nome);
  if (nome === 'natal') document.documentElement.classList.add('natal');

  // efeito de fundo de cada festa, por cima de tudo e sem pegar clique
  // natal: neve · aniversario: confete · halloween: morcegos · anonovo: brilhos dourados
  const pixel = (document.currentScript && document.currentScript.dataset.neve) === 'pixel';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;   // nada se mexendo para quem pediu menos movimento

  const cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50';
  const g = cv.getContext('2d');
  const R = Math.random, CONF = ['#ff4b4b', '#ffd23f', '#3fd27a', '#5ab0ff', '#ff8ac2', '#a259ff'];
  let W = 0, H = 0, ps = [];
  const MODO = {
    natal:{dens:11000, max:140,
      novo:topo => ({x:R()*W, y:topo ? -10 : R()*H, r:pixel ? 2 + (R()*3 | 0) : .8 + R()*2.2, v:.35 + R()*.9, f:R()*6.28, a:.35 + R()*.5}),
      mexe:(p, dt) => { p.f += .012*dt; p.y += p.v*dt; p.x += Math.sin(p.f)*.35*dt; return p.y < H + 10; },
      desenha:p => { g.globalAlpha = p.a; g.fillStyle = '#fff';
        if (pixel) g.fillRect(Math.round(p.x), Math.round(p.y), p.r, p.r); else { g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.283); g.fill(); } }},
    aniversario:{dens:16000, max:90,
      novo:topo => ({x:R()*W, y:topo ? -12 : R()*H, w:pixel ? 4 : 5 + R()*3, h:pixel ? 6 : 8 + R()*5, v:.7 + R()*1.1, f:R()*6.28, gi:R()*6.28, vg:.04 + R()*.07, c:CONF[R()*CONF.length | 0]}),
      mexe:(p, dt) => { p.f += .02*dt; p.gi += p.vg*dt; p.y += p.v*dt; p.x += Math.sin(p.f)*.6*dt; return p.y < H + 14; },
      desenha:p => { g.globalAlpha = .85; g.fillStyle = p.c;
        if (pixel){ const w = Math.abs(Math.cos(p.gi)) > .4 ? p.w : 2; g.fillRect(Math.round(p.x), Math.round(p.y), w, p.h); return; }
        g.save(); g.translate(p.x, p.y); g.rotate(p.gi*.7); g.scale(Math.cos(p.gi), 1); g.fillRect(-p.w/2, -p.h/2, p.w, p.h); g.restore(); }},
    halloween:{dens:90000, max:14,
      novo:topo => { const dir = R() < .5 ? 1 : -1; return {x:topo ? (dir > 0 ? -30 : W + 30) : R()*W, y:40 + R()*H*.7, dir, v:.8 + R()*1.2, f:R()*6.28, s:pixel ? 3 + (R()*2 | 0) : 1 + R()*.7, b:R()*6.28}; },
      mexe:(p, dt) => { p.f += .025*dt; p.b += .28*dt; p.x += p.v*p.dir*dt; p.y += Math.sin(p.f)*.7*dt; return p.x > -40 && p.x < W + 40; },
      desenha:p => { g.globalAlpha = .9; g.fillStyle = '#5a2f80'; g.strokeStyle = '#c99bff';
        const asa = Math.sin(p.b);
        if (pixel){ const s = p.s, x = Math.round(p.x), y = Math.round(p.y), up = asa > 0;   // morceguinho de 7 x 3 pixels, duas poses de asa
          g.fillStyle = '#b27aff'; const L = up ? ['X.....X', 'XX.X.XX', '.XXXXX.'] : ['.......', 'XXXXXXX', 'X..X..X'];
          L.forEach((l, j) => [...l].forEach((c, k) => { if (c === 'X') g.fillRect(x + (k - 3)*s, y + (j - 1)*s, s, s); })); return; }
        g.save(); g.translate(p.x, p.y); g.scale(p.s*p.dir, p.s);
        g.beginPath(); g.moveTo(0, 0);
        g.quadraticCurveTo(-8, -8*asa - 2, -18, -6*asa); g.quadraticCurveTo(-12, -1, -10, 3); g.quadraticCurveTo(-6, 1, -3, 4);
        g.lineTo(0, 2); g.lineTo(3, 4); g.quadraticCurveTo(6, 1, 10, 3); g.quadraticCurveTo(12, -1, 18, -6*asa); g.quadraticCurveTo(8, -8*asa - 2, 0, 0);
        g.fill(); g.lineWidth = .8; g.globalAlpha = .45; g.stroke();
        g.globalAlpha = .9; g.fillStyle = '#ffd84d'; g.fillRect(-2, -1, 1.3, 1.3); g.fillRect(1, -1, 1.3, 1.3); g.restore(); }},
    anonovo:{dens:14000, max:110,
      novo:topo => ({x:R()*W, y:topo ? H + 8 : R()*H, r:pixel ? 2 : .8 + R()*1.8, v:.15 + R()*.45, f:R()*6.28, tw:.03 + R()*.06, c:R() < .7 ? '#ffd23f' : '#fff3c4'}),
      mexe:(p, dt) => { p.f += p.tw*dt; p.y -= p.v*dt; return p.y > -10; },
      desenha:p => { const a = .25 + (Math.sin(p.f)*.5 + .5)*.7; g.globalAlpha = a; g.fillStyle = p.c;
        if (pixel){ const x = Math.round(p.x), y = Math.round(p.y); g.fillRect(x, y, 2, 2); if (a > .8){ g.fillRect(x - 2, y, 6, 2); g.fillRect(x, y - 2, 2, 6); } return; }
        g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.283); g.fill();
        if (a > .8){ g.fillRect(p.x - p.r*3, p.y - .4, p.r*6, .8); g.fillRect(p.x - .4, p.y - p.r*3, .8, p.r*6); } }},
  }[nome];
  if (!MODO) return;
  function medir(){
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.max(nome === 'halloween' ? 5 : 20, Math.round(Math.min(MODO.max, W * H / MODO.dens)));
    while (ps.length < n) ps.push(MODO.novo(false));
    ps.length = n;
  }
  let ult = performance.now();
  function passo(t){
    const dt = Math.min(3, (t - ult) / 16.7); ult = t;
    g.clearRect(0, 0, W, H);
    for (let i = 0; i < ps.length; i++){ if (!MODO.mexe(ps[i], dt)) ps[i] = MODO.novo(true); MODO.desenha(ps[i]); }
    g.globalAlpha = 1;
    requestAnimationFrame(passo);
  }
  const iniciar = () => { document.body.appendChild(cv); medir(); addEventListener('resize', medir); requestAnimationFrame(passo); };
  document.body ? iniciar() : addEventListener('DOMContentLoaded', iniciar);
})();

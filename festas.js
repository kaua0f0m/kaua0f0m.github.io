/* festas.js — temas de época da página inicial e das traduções legado.
   natal: 1º a 30 de dezembro · anonovo: 31 de dezembro e 1º de janeiro · halloween: 25 a 31 de outubro
   · aniversario: 26 de novembro, o aniversário do Kauã.
   Põe a classe "festa-<nome>" no <html> (e "natal" no Natal; o visual de cada página fica no CSS dela)
   e deixa window.Festa = {nome}, que o bolinhas.js usa para trocar a bola principal.
   No Natal ainda cai uma neve leve por cima de tudo, que não pega clique.
   <script src="festas.js" data-neve="pixel"> troca os flocos redondos por quadradinhos.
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
  if (nome !== 'natal') return;
  document.documentElement.classList.add('natal');

  const pixel = (document.currentScript && document.currentScript.dataset.neve) === 'pixel';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;   // sem neve caindo para quem pediu menos movimento

  const cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50';
  const g = cv.getContext('2d');
  let W = 0, H = 0, flocos = [];
  const novo = (topo) => ({x:Math.random() * W, y:topo ? -10 : Math.random() * H, r:pixel ? 2 + (Math.random() * 3 | 0) : .8 + Math.random() * 2.2,
    v:.35 + Math.random() * .9, f:Math.random() * 6.28, a:.35 + Math.random() * .5});
  function medir(){
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(140, W * H / 11000));
    while (flocos.length < n) flocos.push(novo(false));
    flocos.length = n;
  }
  let ult = performance.now();
  function passo(t){
    const dt = Math.min(3, (t - ult) / 16.7); ult = t;
    g.clearRect(0, 0, W, H);
    for (const p of flocos){
      p.f += .012 * dt; p.y += p.v * dt; p.x += Math.sin(p.f) * .35 * dt;
      if (p.y > H + 10){ Object.assign(p, novo(true)); }
      g.globalAlpha = p.a; g.fillStyle = '#fff';
      if (pixel) g.fillRect(Math.round(p.x), Math.round(p.y), p.r, p.r);
      else { g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.283); g.fill(); }
    }
    requestAnimationFrame(passo);
  }
  const iniciar = () => { document.body.appendChild(cv); medir(); addEventListener('resize', medir); requestAnimationFrame(passo); };
  document.body ? iniciar() : addEventListener('DOMContentLoaded', iniciar);
})();

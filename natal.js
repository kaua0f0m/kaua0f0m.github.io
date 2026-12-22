/* natal.js — tema de fim de ano da página inicial e das traduções legado.
   Liga sozinho de 1º de dezembro a 6 de janeiro (Dia de Reis) e some no resto do ano.
   Põe a classe "natal" no <html> (o visual de cada página fica no CSS dela, em .natal)
   e uma neve leve por cima de tudo, que não pega clique.
   <script src="natal.js" data-neve="pixel"> troca os flocos redondos por quadradinhos. */
(() => {
  const hoje = new Date(), m = hoje.getMonth(), d = hoje.getDate();
  const teste = /[?&]natal=(1|0)/.exec(location.search);   // ?natal=1 ou ?natal=0 para conferir fora da época
  const ligado = teste ? teste[1] === '1' : (m === 11 || (m === 0 && d <= 6));
  if (!ligado) return;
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

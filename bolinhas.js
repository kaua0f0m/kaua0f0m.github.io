/* =====================================================================
   bolinhas.js — as bolinhas do site num lugar só.
   A página inicial (index.html) lê tudo daqui: os projetos, as formas,
   o motor das bolinhas e o monitor 8-bit (usado pelo Murder by Numbers).
   O Labs, que deixava o visitante configurar isso, foi descontinuado.
   ===================================================================== */
(() => {
const N = 1500;

/* ---------- PROJETOS — edite aqui ----------
   shape: forma feita de bolinhas (veja SHAPES) · art: desenho 8-bit (veja ART)
   children: vira um menu que abre (ex.: Jackbox Games, com um pack por linha)
   soon: linha apagadinha no fim do menu, para o que ainda vai entrar
   serie: o menu vira UMA forma só (a do item pai), não uma por filho */
const PROJETOS = [
  { title:'Traduções & mods', items:[
    { key:'jackbox', name:'Jackbox Games', desc:'A festa é na TV, e a briga, no celular de todo mundo', tags:['Python'], color:'#ffcc33', shape:'jackbox', img:'jackbox/jbg-icone-amarelo.png', serie:true,
      children:[
      { key:'jackbox8', name:'The Jackbox Party Pack 8', ai:'Claude Code', desc:[
        'The Wheel of Enormous Proportions: acerte a trivia e uma roda mística responde qualquer pergunta sua',
        'Drawful Animate: anime um desenho horrível e veja todo mundo errar o que era',
        'Job Job: consiga um emprego usando só as palavras dos seus amigos',
        'The Poll Mine: adivinhe o que o grupo pensa ou fique preso na mina',
        'Weapons Drawn: cometa um crime perfeito desenhando a arma e esconda a sua inicial nela',
      ], tags:['Python'], color:'#ffcc33', shape:'jackbox',
        url:'jackbox.html#pp8' },
      { key:'jackbox7', name:'The Jackbox Party Pack 7', ai:'Claude Code', desc:[
        'Quiplash 3: a resposta mais engraçada leva o voto da sala',
        'The Devils and the Details: uma família de diabos tentando dar conta da casa, todo mundo ao mesmo tempo',
        "Champ'd Up: desenhe um campeão para uma categoria absurda e mande pra briga",
        'Talking Points: faça uma palestra com slides que você nunca viu',
        "Blather 'Round: descreva uma coisa secreta usando só frases prontas",
      ], tags:['Python'], color:'#ffcc33', shape:'jackbox',
        url:'jackbox.html#pp7' },
      { key:'jackbox9', name:'The Jackbox Party Pack 9', ai:'Claude Code', desc:[
        'Fibbage 4: invente uma mentira boa o bastante para esconder a verdade',
        'Quixort: encaixe as respostas que caem na ordem certa',
        'Roomerang: sobreviva a um reality show interpretando um personagem',
        'Nonsensory: desenhe ou escreva algo que caiba num ponto da escala',
        'Junktopia: invente a história de tralhas velhas para valorizá-las',
      ], tags:['Python'], color:'#ffcc33', shape:'jackbox',
        url:'jackbox.html#pp9' },
      { key:'jackbox11', name:'The Jackbox Party Pack 11', ai:'Claude Code', desc:[
        'Legends of Trivia: enfrente monstros respondendo perguntas em grupo',
        'Suspectives: interrogue a sala e ache o culpado pelas provas',
        'Doominate: estrague o que os outros escreveram e conserte o estrago alheio',
        'Hear Say: grave sons com a voz e veja os vídeos que saem deles',
        'Cookie Haus: decore biscoitos para clientes esquisitos',
      ], tags:['Python'], color:'#ffcc33', shape:'jackbox',
        url:'jackbox.html#pp11' },
    ]},
    { key:'unbeatable', name:'UNBEATABLE', ai:'Claude Code', desc:'Música é ilegal e você comete crimes', tags:['C#'], color:'#ff4d6d', art:'proibido',
      url:'unbeatable.html' },
    { key:'katamari', name:'Katamari', ai:['Codex','Claude Code'], desc:'O Rei do Cosmos manda, o Príncipe rola e o mundo inteiro gruda', tags:['C#','Python'], color:'#7ddc5a', shape:'katamari', spin:true,
      url:'katamari.html' },
    { key:'date', name:'Date Everything!', ai:'Codex', desc:'Uns óculos transformam cada objeto da sua casa em gente. Onde isso vai parar?', tags:['Python'], color:'#ff7eb6', shape:'heart',
      url:'date-everything.html' },
    { key:'hush', name:'Hush Hush', ai:'Claude Code', desc:'Um romance de visual novel com segredos bem mais sombrios do que parece', tags:['Python','+18'], color:'#d0193a', shape:'clock',
      url:'hush-hush.html' },
    { key:'hunie2', name:'HuniePop 2', ai:'Gemini', desc:'Combine peças no tabuleiro e ganhe um encontro duplo', tags:['C#','+18'], color:'#ffd23f', shape:'bell',
      url:'huniepop-2.html' },
    { key:'emily', name:'Emily is Away', ai:'Claude Code', desc:'Uma amizade inteira contada por uma janela de bate-papo', tags:['Python'], color:'#1c5fe8', shape:'chat', live:'xp',
      url:'emily-is-away.html' },
    { key:'monster', name:'Monster Prom', ai:'Claude Code', desc:'Três semanas até o baile e nenhum par à vista', tags:['Python'], color:'#e8274b', shape:'sign',
      url:'monster-prom.html' },
    { key:'niko', name:'Here Comes Niko!', ai:'Claude Code', desc:'Faça amizade com uma ilha inteira, um problema de cada vez', tags:['Python'], color:'#7cc4ff', shape:'cloud',
      url:'here-comes-niko.html' },
    { key:'murder', name:'Murder by Numbers', ai:'Claude Code', desc:'Uma atriz que faz detetive na TV, um robô sem memória e um assassinato de verdade', tags:['Python'], color:'#ff3d8b', shape:'picross', fixo:true,
      url:'murder-by-numbers.html' },
    { key:'duck9', name:'Duck Life', ai:'Claude Code', desc:'Treine seu pato e vença os torneios, numa ilha ou no espaço', tags:['Python'], color:'#ffd43b', shape:'duck',
      url:'duck-life.html' },
    { key:'kindergarten', name:'Kindergarten', ai:'Claude Code', desc:'Repita o mesmo dia de aula até descobrir o que essa escola esconde', tags:['Python','+18'], color:'#e8423a', shape:'apple', img:'kindergarten/maca.png',
      url:'kindergarten.html' },
    { key:'gvh', name:'Goodbye Volcano High', ai:'Claude Code', desc:'Último ano do colégio e uma banda tentando chegar à Batalha de Bandas', tags:['Python'], color:'#ff4c57', shape:'orbita', img:'goodbye-volcano-high/orbita.png',
      url:'goodbye-volcano-high.html' },
    { key:'dadish', name:'Dadish', ai:'Claude Code', desc:'Ele é pai, é rabanete e precisa achar os filhotes que fugiram', tags:['Python'], color:'#ef4f6e', shape:'rabanete', img:'dadish/rabanete.png',
      url:'dadish.html' },
    { key:'golf', name:'Normal Golf Game', ai:'Gemini', desc:'Um jogo de golfe bem normal — com taxa de US$ 100.000 e um criador te vigiando', tags:['Python','C#'], color:'#44f680', shape:'golf',
      url:'normal-golf-game.html' },
    { key:'yooka', name:'Yooka-Laylee and the Impossible Lair', ai:'Claude Code', desc:'Um camaleão, uma morcega e um covil que ninguém consegue atravessar', tags:['Python'], color:'#8ee03a', shape:'yooka', img:'yooka-laylee/icone.png',
      url:'yooka-laylee.html' },
  ]},
  { title:'Standalone', items:[
    { key:'voxstage', name:'VoxStage', ai:'Codex', desc:'Karaokê local para Windows, Android e Google TV', tags:['JavaScript','app'], color:'#d4fb69', shape:'vx',
      url:'voxstage.html' },
  ]},
  { title:'Legado', items:[
    { key:'legado', name:'Traduções legado', ai:'sem IA', desc:'Todas as traduções antigas reunidas em uma página', tags:['10 jogos'], color:'#9aa4b2', shape:'floppy',
      url:'legado.html' },
  ]},
];

/* ---------- formas ---------- */
/* ---------- sprites de mini esfera (um por cor) ---------- */
const sprites = {};
function sprite(color){
  if (sprites[color]) return sprites[color];
  const SP = 64, c = document.createElement('canvas'); c.width = c.height = SP;
  const g = c.getContext('2d'), r = SP/2, grd = g.createRadialGradient(r*.65, r*.6, r*.05, r, r, r);
  const n = parseInt(color.slice(1), 16), R = n>>16, G = n>>8&255, B = n&255, sh = f => `rgb(${R*f|0},${G*f|0},${B*f|0})`;
  if (color === '#ffffff'){ grd.addColorStop(0,'#fff'); grd.addColorStop(.35,'#d9d9d9'); grd.addColorStop(.8,'#5a5a5a'); grd.addColorStop(1,'#1a1a1a'); }
  else { grd.addColorStop(0,'#fff'); grd.addColorStop(.3, color); grd.addColorStop(.8, sh(.35)); grd.addColorStop(1, '#070707'); }
  g.fillStyle = grd; g.beginPath(); g.arc(r, r, r-1, 0, Math.PI*2); g.fill();
  return sprites[color] = c;
}

/* ---------- formas ---------- */
const rnd = (a,b) => a + Math.random()*(b-a);
function sphere(n, R = 1){ const a = []; for (let i = 0; i < n; i++){ const y = 1 - 2*(i+.5)/n, r = Math.sqrt(1-y*y), t = i*2.399963; a.push({x:Math.cos(t)*r*R, y:y*R, z:Math.sin(t)*r*R}); } return a; }

/* ---------- festas: a bola principal muda de cara (festas.js diz qual é a da vez) ---------- */
const FESTA = (window.Festa && window.Festa.nome) || null;
// enfeite de árvore: bola vermelha com faixas douradas, tampinha e o ganchinho
function enfeite(n){
  const out = [], nAro = Math.round(n*.05), nTampa = Math.round(n*.07), nBola = n - nAro - nTampa;
  for (let i = 0; i < nAro; i++){ const t = i/nAro*Math.PI*2, w = rnd(0, Math.PI*2), r = .085 + Math.cos(w)*.022;
    out.push({x:Math.cos(t)*r, y:.97 + Math.sin(t)*r, z:Math.sin(w)*.022, c:'#e8c35a'}); }
  for (let i = 0; i < nTampa; i++){ const t = rnd(0, Math.PI*2), h = rnd(.7, .88), r = h > .86 ? rnd(0, .17) : .17;
    out.push({x:Math.cos(t)*r, y:h, z:Math.sin(t)*r, c:(Math.floor(t/(Math.PI/6)) % 2) ? '#c9a13b' : '#ffd23f'}); }
  for (const q of sphere(nBola, .8)){ const y = q.y/.8, x = q.x/.8, z = q.z/.8, ang = Math.atan2(z, x);
    const ondas = Math.abs(y - .34 - Math.sin(ang*6)*.06) < .06 || Math.abs(y + .34 + Math.sin(ang*6)*.06) < .06;
    const brilho = x < -.25 && y > .3 && z > .2;
    out.push({x:q.x, y:q.y - .1, z:q.z, c:brilho ? '#ffffff' : Math.abs(y) < .07 ? '#ffd23f' : ondas ? '#fff3c4' : '#e0262b'}); }
  return out;
}
// abóbora de Halloween: gomos, cabinho e a cara acesa na frente
function abobora(n){
  const out = [], nCabo = Math.round(n*.05);
  for (let i = 0; i < nCabo; i++){ const t = rnd(0, Math.PI*2), h = rnd(0, 1), r = .075 - h*.02;
    out.push({x:Math.cos(t)*r + h*h*.1, y:.56 + h*.26, z:Math.sin(t)*r, c:h > .85 ? '#8a6a2e' : '#5f8a2a'}); }
  const dentro = (x, y) => {   // olhos triangulares, nariz e boca com dentes, de frente (z > 0)
    const tri = (cx, cy, w, h) => y < cy + h/2 && y > cy - h/2 && Math.abs(x - cx) < (y - (cy - h/2))/h*w/2;
    if (tri(-.38, .22, .44, .36) || tri(.38, .22, .44, .36) || tri(0, -.04, .18, .16)) return true;
    const yb = -.32 + x*x*.55;   // boca sorrindo, com dois dentes em cima
    return Math.abs(x) < .62 && y < yb + .09 && y > yb - .11 && !(Math.abs(Math.abs(x) - .22) < .05 && y > yb + .01);
  };
  const corpo = sphere(Math.round((n - nCabo)*1.7)).filter((q, i) => q.z > -.1 || i % 3 === 0).slice(0, n - nCabo);   // mais bolinhas na frente, onde fica a cara
  for (const q of corpo){ const ang = Math.atan2(q.z, q.x), gomo = Math.cos(ang*10), r = .92*(1 + .06*gomo)*(1 - .12*q.y*q.y);
    const x = q.x*r*1.08, y = q.y*r*.74 - .04, z = q.z*r*1.08, cara = q.z > .35 && dentro(x, y);
    out.push({x, y, z:cara ? z*.82 : z, c:cara ? '#ffe14d' : gomo < -.55 ? '#b8480a' : '#ff7a1a'}); }
  return out;
}
// bolo de aniversário: dois andares com cobertura escorrendo, velinhas listradas e as chamas
function bolo(n){
  const out = [], nVela = Math.round(n*.1), nChama = Math.round(n*.07), nCima = Math.round(n*.3), nBaixo = n - nVela - nChama - nCima;
  const andar = (k, R, y0, y1, massa, cob) => { for (let i = 0; i < k; i++){ const t = rnd(0, Math.PI*2), lado = Math.random() < .72;
    if (lado){ const y = rnd(y0, y1), pinga = y1 - y < .07 + Math.max(0, Math.sin(t*7))*.12;
      out.push({x:Math.cos(t)*R, y, z:Math.sin(t)*R, c:pinga ? cob : massa}); }
    else { const r = R*Math.sqrt(Math.random()); out.push({x:Math.cos(t)*r, y:y1, z:Math.sin(t)*r, c:cob}); } } };
  andar(nBaixo, .82, -.8, -.3, '#ff8ac2', '#fff4f8');
  andar(nCima, .56, -.3, .08, '#ffb3d6', '#fff4f8');
  const V = 5, POS = [...Array(V)].map((_, k) => [Math.cos(k/V*Math.PI*2)*.3, Math.sin(k/V*Math.PI*2)*.3]);
  for (let i = 0; i < nVela; i++){ const [cx, cz] = POS[i % V], t = rnd(0, Math.PI*2), y = rnd(.08, .4);
    out.push({x:cx + Math.cos(t)*.035, y, z:cz + Math.sin(t)*.035, c:Math.floor((y + t*.02)*22) % 2 ? '#5ab0ff' : '#ffffff'}); }
  for (let i = 0; i < nChama; i++){ const [cx, cz] = POS[i % V], h = Math.random(), r = Math.sin(h*Math.PI)*(1 - h*.5)*.05, t = rnd(0, Math.PI*2);
    out.push({x:cx + Math.cos(t)*r, y:.44 + h*.17, z:cz + Math.sin(t)*r, c:h < .35 ? '#ff7a1a' : '#ffd84d'}); }
  return out;
}
const FESTAS = {
  aniversario:{name:'Aniversário do Kauã', sub:'26 de novembro', color:'#ff8ac2', make:bolo, front:false},
  natal:{name:'Feliz Natal', sub:'enfeite de árvore', color:'#e0262b', make:enfeite, front:false},
  halloween:{name:'Feliz Halloween', sub:'abóbora', color:'#ff7a1a', make:abobora, front:true},
  anonovo:{name:'Feliz ' + (new Date().getMonth() === 11 ? new Date().getFullYear() + 1 : new Date().getFullYear()) + '!', sub:'fogos', color:'#ffd23f', make:n => sphere(n), front:true, fogos:true},
};

// desenha uma forma 2D num canvas e transforma em "almofada" 3D de bolinhas
function fromDrawing(draw, n, depth = .3){
  const S = 400, U = 150, a = document.createElement('canvas'); a.width = a.height = S;
  const g = a.getContext('2d'); g.translate(S/2, S/2); g.scale(U, U); g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineJoin = 'round';
  draw(g);
  return fromCanvas(a, n, depth, U);
}
function fromCanvas(a, n, depth, U){
  const S = a.width, b = document.createElement('canvas'); b.width = b.height = S;
  const gb = b.getContext('2d'); gb.filter = 'blur(14px)'; gb.drawImage(a, 0, 0);
  const da = a.getContext('2d').getImageData(0,0,S,S).data, db = gb.getImageData(0,0,S,S).data, cand = [];
  for (let y = 0; y < S; y += 2) for (let x = 0; x < S; x += 2){ const i = (y*S+x)*4+3; if (da[i] > 128) cand.push([x, y, db[i]/255]); }
  const out = [];
  for (let i = 0; i < n; i++){
    const [x, y, bl] = cand[(Math.random()*cand.length)|0], d = Math.max(0, (bl - .45)/.55);
    out.push({x:(x - S/2)/U + rnd(-.008,.008), y:-(y - S/2)/U + rnd(-.008,.008), z:(Math.random() < .5 ? -1 : 1)*depth*Math.sqrt(d) + rnd(-.02,.02)});
  }
  return out;
}
// imagens que as bolinhas leem pixel a pixel, embutidas: abrindo o site direto do disco (file://), o navegador não deixa ler os pixels de um .png
const IMGS = {
  'yooka-laylee/icone.png':'data:image/png;base64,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',
  'dadish/rabanete.png':'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJgAAACoCAYAAAAcuCeMAAACFUlEQVR42u3dsU1DMRSG0d+IjoYh6BCzMAsNYgREk1mYBdExBA212YAnYR559j2njxSSj2vpykkSAAAAAFhfO8Bz6Ad/Dbr36Pcu/I8hMAQGAkNgCAwExjFcHv0JXr2chh7/9fiQPfdc//D8TDAQGAJDYCAwBIbAIOvvwbLzHm1rDzW65zLBQGAIDASGwBAYCIz4XGTOfx9rb39w38vnIkFgCAyBgcAQGAKD2INt+bx/OvQbcP36vPR7bIIhMAQGAkNgCAwERurswfrKe6zMv0drJhiOSBAYAkNgIDAERuzBYs8VezITDEckAgOBITAQGAIj9mDZ2IPZc2X2PZk9GI5IBAYCQ2AgMARGivxeZPcyldZH9mQmGI5IBAYCQ2AIDARG5rkP1lf+HvrZ76vt/feN3hczwXBEIjAQGAJDYCAwMs99MH7w9v4x9Pi72xsTDASGwBAYCAyBgcCI+2Bk6u8PM8FwRCIwEBgCQ2AgMLLIHix+DzJ+T9IEwxGJwEBgCAyBgcDICp+LbL5HP3alJhiOSAQGAkNgIDAERuruOOK+WKrf9zLBcEQiMBAYAkNgIDBSZw+Wc94X633t62ittakbMMFwRCIwEBgCQ2AgMFJnD5bKe7TZ91gmGI5IBAYCQ2AgMARG6nw/WCbf1XV7LBMMgYHAEBgCA4EhMOI+2Pq619AEQ2AgMASGwEBgCAwAAAAAoIBv7FNIV444XcwAAAAASUVORK5CYII=',
  'jackbox/jbg-icone-bolinhas.png':'data:image/png;base64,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',
  'jackbox/jbg-icone-amarelo.png':'data:image/png;base64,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',
  'kindergarten/maca.png':'data:image/png;base64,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',
  'goodbye-volcano-high/orbita.png':'data:image/png;base64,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',
};
const imgSrc = src => IMGS[src] || src;

function fromImage(src, n){
  return new Promise(res => { const img = new Image(); img.onload = () => {
    const S = 400, a = document.createElement('canvas'); a.width = a.height = S; const g = a.getContext('2d');
    const k = Math.min(360/img.width, 300/img.height); g.drawImage(img, (S - img.width*k)/2, (S - img.height*k)/2, img.width*k, img.height*k);
    try { res(fromCanvas(a, n, .18, 150)); } catch { res(null); } }; img.onerror = () => res(null); img.src = imgSrc(src); });
}

function textPoints(word, n, maxW = 1.55, maxH = .68, dy = .04){
  const w = 640, h = 260, c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '800 170px "Inter Tight", "Noto Sans JP", "Noto Sans SC", system-ui, sans-serif'; g.fillText(word, w/2, h/2);
  const d = g.getImageData(0,0,w,h).data, cand = [];
  let minX = w, maxX = 0, minY = h, maxY = 0;
  for (let y = 0; y < h; y += 3) for (let x = 0; x < w; x += 3) if (d[(y*w+x)*4+3] > 128){ cand.push([x,y]); minX = Math.min(minX,x); maxX = Math.max(maxX,x); minY = Math.min(minY,y); maxY = Math.max(maxY,y); }
  const s = Math.min(maxW/(maxX-minX), maxH/(maxY-minY)), cx = (minX+maxX)/2, cy = (minY+maxY)/2, out = [];
  for (let i = 0; i < n; i++){ const [x,y] = cand[(Math.random()*cand.length)|0]; out.push({x:(x-cx)*s + rnd(-.006,.006), y:-(y-cy)*s + dy + rnd(-.006,.006), z:rnd(-.05,.05)}); }
  return out;
}

function bubbleOutline(){
  const W = 1.2, H = .66, R = .42, pts = [];
  const arc = (cx, cy, a0, a1) => { for (let i = 0; i <= 16; i++){ const a = a0 + (a1-a0)*i/16; pts.push([cx+Math.cos(a)*R, cy+Math.sin(a)*R]); } };
  pts.push([-.12,-H]); arc(W-R,-H+R,-Math.PI/2,0); arc(W-R,H-R,0,Math.PI/2); arc(-W+R,H-R,Math.PI/2,Math.PI); arc(-W+R,-H+R,Math.PI,Math.PI*1.5);
  pts.push([-.62,-H], [-.86,-1.08], [-.12,-H]);
  const seg = []; let L = 0;
  for (let i = 0; i < pts.length-1; i++){ const d = Math.hypot(pts[i+1][0]-pts[i][0], pts[i+1][1]-pts[i][1]); seg.push(d); L += d; }
  const M = 170, tube = [];
  for (let k = 0; k < M; k++){
    let s = k/M*L, i = 0; while (s > seg[i]) { s -= seg[i]; i++; }
    const [x0,y0] = pts[i], [x1,y1] = pts[i+1], f = s/seg[i], nx = (y1-y0)/seg[i], ny = -(x1-x0)/seg[i], x = x0+(x1-x0)*f, y = y0+(y1-y0)*f;
    for (let j = 0; j < 3; j++){ const a = j/3*Math.PI*2 + k*.7; tube.push({x:x+nx*Math.cos(a)*.055, y:y+ny*Math.cos(a)*.055, z:Math.sin(a)*.055}); }
  }
  return tube;
}
const OUTLINE = bubbleOutline();
const bubbleWith = word => OUTLINE.map(p => ({...p})).concat(textPoints(word, N - OUTLINE.length));

// formas originais de cada projeto (não são logos oficiais)
const SHAPES = {
  heart: n => fromDrawing(g => { g.beginPath(); for (let i = 0; i <= 120; i++){ const t = i/120*Math.PI*2, x = 16*Math.sin(t)**3, y = 13*Math.cos(t) - 5*Math.cos(2*t) - 2*Math.cos(3*t) - Math.cos(4*t); g.lineTo(x/14.5, -y/14.5 - .05); } g.fill(); }, n, .38),
  shh: n => OUTLINE.map(p => ({...p})).concat(textPoints('shh…', n - OUTLINE.length)),
  jackbox: n => fromImage('jackbox/jbg-icone-bolinhas.png', n).then(p => p || sphere(n)),   // o ícone da Jackbox Games (caixa com a cabeça)
  apple: n => fromImage('kindergarten/maca.png', n).then(p => p || sphere(n)),   // a maçã do Kindergarten (sprite tirado do jogo)
  orbita: n => fromImage('goodbye-volcano-high/orbita.png', n).then(p => p || sphere(n)),
  yooka: n => fromImage('yooka-laylee/icone.png', n).then(p => p || sphere(n)),   // Yooka e Laylee rolando, quadro da tela de carregamento do Impossible Lair
  rabanete: n => fromImage('dadish/rabanete.png', n).then(p => p || sphere(n)),   // o Papanete (Dadish), sprite parado do Dadish 1   // o ícone de afinidade (órbita) do menu de pausa do Goodbye Volcano High
  phone: n => fromDrawing(g => {
    g.beginPath(); g.roundRect(-.62,-1.08,1.24,2.16,.22); g.fill();
    g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.roundRect(-.5,-.86,1,1.6,.06); g.fill();
    g.globalCompositeOperation = 'source-over'; g.font = '800 1.15px "Inter Tight"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('8', 0, -.02);
    g.beginPath(); g.arc(0,.92,.08,0,7); g.fill();
  }, n, .16),
  notes: n => fromDrawing(g => {
    g.save(); g.translate(-.55,.62); g.rotate(-.4); g.beginPath(); g.ellipse(0,0,.34,.24,0,0,7); g.fill(); g.restore();
    g.save(); g.translate(.62,.42); g.rotate(-.4); g.beginPath(); g.ellipse(0,0,.34,.24,0,0,7); g.fill(); g.restore();
    g.lineWidth = .13; g.beginPath(); g.moveTo(-.25,.55); g.lineTo(-.25,-.78); g.moveTo(.92,.35); g.lineTo(.92,-.98); g.stroke();
    g.beginPath(); g.moveTo(-.31,-.72); g.lineTo(.98,-.94); g.lineTo(.98,-.64); g.lineTo(-.31,-.42); g.closePath(); g.fill();
  }, n, .2),
  cassette: n => fromDrawing(g => {   // fita K7: corpo, etiqueta, bobinas, janelinha e a parte de baixo
    g.beginPath(); g.roundRect(-1.15, -.74, 2.3, 1.48, .12); g.fill();
    g.globalCompositeOperation = 'destination-out';
    g.lineWidth = .06; g.beginPath(); g.roundRect(-.96, -.6, 1.92, .92, .07); g.stroke();                    // borda da etiqueta
    g.beginPath(); g.arc(-.5, -.13, .21, 0, Math.PI*2); g.arc(.5, -.13, .21, 0, Math.PI*2); g.fill();          // bobinas
    g.beginPath(); g.roundRect(-.22, -.24, .44, .22, .04); g.fill();                                            // janelinha
    g.lineWidth = .07; g.beginPath(); g.moveTo(-.72, .74); g.lineTo(-.56, .44); g.lineTo(.56, .44); g.lineTo(.72, .74); g.stroke();
    g.globalCompositeOperation = 'source-over';
    for (const cx of [-.5, .5]){ for (let i = 0; i < 6; i++){ const a = i/6*Math.PI*2; g.beginPath(); g.arc(cx + Math.cos(a)*.1, -.13 + Math.sin(a)*.1, .035, 0, Math.PI*2); g.fill(); } }
  }, n, .2),
  clock: n => fromDrawing(g => {   // relógio de parede: aro, marcações, ponteiros e centro
    g.lineWidth = .17; g.beginPath(); g.arc(0, 0, .92, 0, Math.PI*2); g.stroke();
    g.lineWidth = .09;
    for (let i = 0; i < 12; i++){ const a = i/12*Math.PI*2, r0 = i % 3 ? .66 : .56; g.beginPath(); g.moveTo(Math.cos(a)*r0, Math.sin(a)*r0); g.lineTo(Math.cos(a)*.76, Math.sin(a)*.76); g.stroke(); }
    g.lineWidth = .12; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(-2.1)*.42, Math.sin(-2.1)*.42); g.stroke();   // horas
    g.lineWidth = .08; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(-.55)*.62, Math.sin(-.55)*.62); g.stroke();   // minutos
    g.beginPath(); g.arc(0, 0, .1, 0, Math.PI*2); g.fill();
  }, n, .18),
  vx: n => {   // logo do VoxStage: V e X + pontinho que pula entre eles, com rastro
    const DOT = [[80, 4.5, 0], [30, 2.8, .07], [20, 2.3, .14], [12, 1.8, .21]];   // [bolinhas, raio no SVG, atraso em s]
    const nd = DOT.reduce((a, d) => a + d[0], 0);
    const pts = fromDrawing(g => { g.scale(1/26, 1/26); g.translate(-55, -51); g.lineWidth = 8;
      g.beginPath(); g.moveTo(26, 49); g.lineTo(39, 78); g.lineTo(52, 49); g.moveTo(66, 49); g.lineTo(84, 78); g.moveTo(84, 49); g.lineTo(66, 78); g.stroke(); }, n - nd, .22);
    DOT.forEach(([q, r, lag], k) => { for (const o of sphere(q, r/26)) pts.push({x:o.x, y:o.y, z:o.z, dot:k, lag, ox:o.x, oy:o.y, oz:o.z}); });
    return pts;
  },
  mic: n => fromDrawing(g => {
    g.beginPath(); g.roundRect(-.4,-1.15,.8,1.2,.4); g.fill();
    g.globalCompositeOperation = 'destination-out'; g.lineWidth = .05; g.beginPath();
    for (const y of [-.75,-.55,-.35]){ g.moveTo(-.45,y); g.lineTo(.45,y); } g.stroke();
    g.globalCompositeOperation = 'source-over'; g.lineWidth = .12;
    g.beginPath(); g.arc(0,-.3,.66,.05,Math.PI-.05); g.stroke();
    g.beginPath(); g.moveTo(0,.36); g.lineTo(0,.88); g.moveTo(-.42,.92); g.lineTo(.42,.92); g.stroke();
  }, n, .3),
  bell: n => fromDrawing(g => {
    // sino: cúpula, aba larga embaixo, badalo e argola em cima
    g.beginPath(); g.moveTo(-.72,.55); g.quadraticCurveTo(-.7,-.95,0,-.95); g.quadraticCurveTo(.7,-.95,.72,.55);
    g.lineTo(.92,.66); g.lineTo(-.92,.66); g.closePath(); g.fill();
    g.beginPath(); g.arc(0,.84,.17,0,Math.PI*2); g.fill();
    g.lineWidth = .1; g.beginPath(); g.arc(0,-1.06,.13,0,Math.PI*2); g.stroke();
    g.globalCompositeOperation = 'destination-out'; g.lineWidth = .06;
    g.beginPath(); g.moveTo(-.66,.36); g.lineTo(.66,.36); g.stroke();
  }, n, .32),
  gem: n => fromDrawing(g => {
    g.beginPath(); g.moveTo(-.55,-.8); g.lineTo(.55,-.8); g.lineTo(1.05,-.25); g.lineTo(0,1.05); g.lineTo(-1.05,-.25); g.closePath(); g.fill();
    g.globalCompositeOperation = 'destination-out'; g.lineWidth = .06; g.beginPath();
    g.moveTo(-1.05,-.25); g.lineTo(1.05,-.25); g.moveTo(-.55,-.8); g.lineTo(-.3,-.25); g.lineTo(0,1.05); g.lineTo(.3,-.25); g.lineTo(.55,-.8);
    g.moveTo(0,-.8); g.lineTo(-.3,-.25); g.moveTo(0,-.8); g.lineTo(.3,-.25); g.stroke();
  }, n, .3),
  floppy: n => fromDrawing(g => {
    g.beginPath(); g.moveTo(-.95,-.95); g.lineTo(.7,-.95); g.lineTo(.95,-.7); g.lineTo(.95,.95); g.lineTo(-.95,.95); g.closePath(); g.fill();
    g.globalCompositeOperation = 'destination-out';
    g.fillRect(-.56,-.95,1.02,.66);                                  // vão em volta da tampa de metal
    g.beginPath(); g.roundRect(-.68,.06,1.36,.89,.08); g.fill();    // etiqueta
    g.globalCompositeOperation = 'source-over';
    g.fillRect(-.47,-.95,.84,.56);                                   // tampa de metal
    g.lineWidth = .08; g.beginPath(); g.moveTo(-.5,.36); g.lineTo(.5,.36); g.moveTo(-.5,.62); g.lineTo(.28,.62); g.stroke();
    g.globalCompositeOperation = 'destination-out'; g.fillRect(.1,-.88,.2,.4); // fenda
  }, n, .14),
  chat: n => {   // janela de bate-papo: moldura e barra de título azuis, falas alternando vermelho e azul, caixa de digitar
    const tint = (pts, c) => pts.map(p => ({...p, c}));
    const frame = fromDrawing(g => { g.lineWidth = .07; g.beginPath(); g.roundRect(-1.12, -.86, 2.24, 1.72, .08); g.stroke();
      g.beginPath(); g.roundRect(-1.12, -.86, 2.24, .3, [.08, .08, 0, 0]); g.fill();                    // barra de título
      g.lineWidth = .05; g.beginPath(); g.roundRect(-.98, .42, 1.48, .3, .04); g.stroke();             // caixa de digitar
      g.beginPath(); g.roundRect(.6, .42, .38, .3, .04); g.fill(); }, Math.floor(n*.55), .12);          // botão enviar
    const red = fromDrawing(g => { g.lineWidth = .09; g.beginPath(); g.moveTo(-.95, -.38); g.lineTo(.2, -.38); g.moveTo(-.95, .06); g.lineTo(-.1, .06); g.stroke(); }, Math.floor(n*.22), .08);
    const blue = fromDrawing(g => { g.lineWidth = .09; g.beginPath(); g.moveTo(-.95, -.16); g.lineTo(.62, -.16); g.moveTo(-.95, .26); g.lineTo(.4, .26); g.stroke(); }, n - Math.floor(n*.55) - Math.floor(n*.22), .08);
    return [...tint(frame, '#1c5fe8'), ...tint(red, '#e2463a'), ...tint(blue, '#7fb2ff')];
  },
  sign: n => fromDrawing(g => {   // placa em forma de seta, como os botões do Monster Prom
    const P = [[-1.1,-.5],[.62,-.5],[1.1,0],[.62,.5],[-1.1,.5]];
    g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill();
    g.globalCompositeOperation = 'destination-out'; g.lineWidth = .06; g.beginPath();
    [[-.98,-.38],[.56,-.38],[.94,0],[.56,.38],[-.98,.38]].forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.stroke();
  }, n, .18),
  cloud: n => fromDrawing(g => {   // nuvem fofinha: três bolas e a base reta
    g.beginPath(); g.arc(-.55, .12, .42, 0, Math.PI*2); g.arc(-.02, -.12, .6, 0, Math.PI*2); g.arc(.58, .12, .44, 0, Math.PI*2); g.fill();
    g.beginPath(); g.roundRect(-1.0, .05, 2.0, .5, .25); g.fill();
  }, n, .38),
  picross: n => {   // Murder by Numbers: picross 10x10 resolvido com a tela do SCOUT; casa cheia = quadradinho de bolinhas, vazia = um ponto apagado
    const G = ['.########.', '#........#', '#........#', '#..#..#..#', '#..#..#..#', '#..#..#..#', '#........#', '#..####..#', '#........#', '.########.'];
    const C = .19, cheias = [], vazias = [];
    G.forEach((l, r) => [...l].forEach((ch, c) => (ch === '#' ? cheias : vazias).push([(c - 4.5)*C, (4.5 - r)*C])));
    const out = vazias.map(([x, y]) => ({x, y, z:-.75, c:'#ffffff'})), k = 4, q = C*.78/k;
    for (const [x, y] of cheias) for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) out.push({x:x + (i - (k-1)/2)*q, y:y + (j - (k-1)/2)*q, z:.35, c:'#ffffff'});
    for (let i = 0; out.length < n; i++) out.push({...out[vazias.length + i % (out.length - vazias.length)]});
    return out.slice(0, n);
  },
  duck: n => {   // Duck Life 9: o patinho de perfil, corpo amarelo e bico laranja
    const parte = (frac, draw, depth, c) => fromDrawing(draw, Math.max(1, Math.floor(n*frac)), depth).map(p => ({...p, c}));
    const corpo = parte(.82, g => { g.beginPath(); g.ellipse(-.12, .36, .86, .52, 0, 0, Math.PI*2); g.fill();
      g.beginPath(); g.moveTo(-.95, .1); g.lineTo(-1.12, -.22); g.lineTo(-.62, .02); g.fill();              // rabinho
      g.beginPath(); g.arc(.38, -.42, .42, 0, Math.PI*2); g.fill();                                          // cabeça
      g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(.5, -.52, .08, 0, Math.PI*2); g.fill(); }, .36, '#ffd43b');
    const bico = parte(.18, g => { g.beginPath(); g.moveTo(.72, -.5); g.lineTo(1.12, -.34); g.lineTo(.72, -.22); g.fill(); }, .12, '#f29a2b');
    return corpo.concat(bico);
  },
  gear: n => fromDrawing(g => {   // engrenagem: 10 dentes e um furo no meio
    g.beginPath(); for (let i = 0; i < 40; i++){ const a = i/40*Math.PI*2 - Math.PI/2, r = i % 4 < 2 ? 1.02 : .8; g.lineTo(Math.cos(a)*r, Math.sin(a)*r); }
    g.closePath(); g.fill(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(0, 0, .34, 0, Math.PI*2); g.fill();
  }, n, .2),
  golf: n => { // bandeira de buraco de golfe + bolinha
    const base = fromDrawing(g => {
      g.beginPath(); g.ellipse(0, .72, .85, .18, 0, 0, Math.PI*2); g.fill();
      g.fillRect(-.18, -.92, .08, 1.64);
      g.beginPath(); g.moveTo(-.1, -.9); g.lineTo(.78, -.55); g.lineTo(-.1, -.2); g.closePath(); g.fill();
    }, Math.floor(n * .72), .12, '#44f680');
    const ball = sphere(n - base.length, .22).map(p => ({x:p.x + .42, y:p.y + .54, z:p.z, c:'#ffffff'}));
    return base.concat(ball);
  },
  katamari: n => { // bola 3D com objetos grudados
    const core = sphere(Math.floor(n*.55), .72), out = [...core]; let left = n - core.length;
    while (left > 0){
      const u = rnd(-1,1), t = rnd(0,Math.PI*2), r = Math.sqrt(1-u*u), dir = [Math.cos(t)*r, u, Math.sin(t)*r];
      if (Math.random() < .55){ const R = rnd(.1,.2), c = dir.map(v => v*(.72+R*.7)), k = Math.min(left, 40|0);
        for (const p of sphere(k, R)) out.push({x:c[0]+p.x, y:c[1]+p.y, z:c[2]+p.z}); left -= k; }
      else { const L = rnd(.35,.6), k = Math.min(left, 22);
        for (let i = 0; i < k; i++){ const s = .68 + L*i/k; out.push({x:dir[0]*s+rnd(-.02,.02), y:dir[1]*s+rnd(-.02,.02), z:dir[2]*s+rnd(-.02,.02)}); } left -= k; }
    }
    return out;
  },
};

function fill(pts, n){ const out = pts.slice(0, n); while (out.length < n){ const q = pts[(Math.random()*pts.length)|0]; out.push({x:q.x + rnd(-.01,.01), y:q.y + rnd(-.01,.01), z:q.z + rnd(-.01,.01)}); } return out; }
const GEO = [
  { name:'cubo', color:'#4dd9ff', make(n){ const pts = [], m = Math.floor(Math.sqrt(n/6)), a = .72;
      for (let f = 0; f < 6; f++) for (let i = 0; i < m; i++) for (let j = 0; j < m; j++){
        const u = (i/(m-1)*2 - 1)*a, v = (j/(m-1)*2 - 1)*a, axis = f >> 1, sgn = f & 1 ? a : -a;
        pts.push(axis === 0 ? {x:sgn, y:u, z:v} : axis === 1 ? {x:u, y:sgn, z:v} : {x:u, y:v, z:sgn}); }
      return fill(pts, n); } },
  { name:'toro', color:'#ff9a3d', make(n){ const pts = [], A = 50, B = Math.ceil(n/50), R = .72, r = .3, t = .55;
      for (let i = 0; i < A; i++) for (let j = 0; j < B; j++){
        const u = i/A*Math.PI*2, v = j/B*Math.PI*2, x = (R + r*Math.cos(v))*Math.cos(u), y = r*Math.sin(v), z = (R + r*Math.cos(v))*Math.sin(u);
        pts.push({x, y:y*Math.cos(t) - z*Math.sin(t), z:y*Math.sin(t) + z*Math.cos(t)}); }
      return fill(pts, n); } },
  { name:'pirâmide', color:'#ffd23f', make(n){ const pts = [], b = .78, yb = -.62, top = {x:0, y:.98, z:0};
      const base = [{x:-b, y:yb, z:-b}, {x:b, y:yb, z:-b}, {x:b, y:yb, z:b}, {x:-b, y:yb, z:b}];
      const tri = (A, B, C) => { let u = Math.random(), v = Math.random(); if (u + v > 1){ u = 1 - u; v = 1 - v; }
        return {x:A.x + u*(B.x - A.x) + v*(C.x - A.x), y:A.y + u*(B.y - A.y) + v*(C.y - A.y), z:A.z + u*(B.z - A.z) + v*(C.z - A.z)}; };
      const edges = [...base.map((q, i) => [q, base[(i+1) % 4]]), ...base.map(q => [q, top])];
      for (let i = 0; i < n*.3; i++){ const [A, B] = edges[i % edges.length], k = Math.random(); pts.push({x:A.x + (B.x - A.x)*k, y:A.y + (B.y - A.y)*k, z:A.z + (B.z - A.z)*k}); }
      while (pts.length < n){ const f = (Math.random()*5)|0;
        pts.push(f < 4 ? tri(base[f], base[(f+1) % 4], top) : (Math.random() < .5 ? tri(base[0], base[1], base[2]) : tri(base[0], base[2], base[3]))); }
      return pts; } },
  { name:'hélice dupla', color:'#7dff9a', make(n){ const pts = [], strand = Math.floor(n*.36), R = .5;
      for (let s = 0; s < 2; s++) for (let i = 0; i < strand; i++){ const t = i/strand, ang = t*Math.PI*4 + s*Math.PI;
        pts.push({x:Math.cos(ang)*R + rnd(-.04,.04), y:-1.05 + t*2.1, z:Math.sin(ang)*R + rnd(-.04,.04)}); }
      const rungs = 16, per = Math.floor((n - pts.length)/rungs);
      for (let k = 0; k < rungs; k++){ const t = (k + .5)/rungs, ang = t*Math.PI*4, y = -1.05 + t*2.1;
        for (let i = 0; i < per; i++){ const q = i/(per - 1)*2 - 1; pts.push({x:Math.cos(ang)*R*q, y:y + rnd(-.015,.015), z:Math.sin(ang)*R*q}); } }
      return fill(pts, n); } },
  { name:'planeta', color:'#c89bff', make(n){ const pts = sphere(Math.floor(n*.58), .6), t = .42, ring = n - pts.length;
      for (let i = 0; i < ring; i++){ const a = Math.random()*Math.PI*2, r = .82 + Math.random()*.36, x = Math.cos(a)*r, z = Math.sin(a)*r, y = rnd(-.015,.015);
        pts.push({x, y:y*Math.cos(t) - z*Math.sin(t), z:y*Math.sin(t) + z*Math.cos(t)}); }
      return pts; } },
  { name:'estrela', color:'#ff6fb5', make(n){ return fromDrawing(g => { g.beginPath();
      for (let i = 0; i < 10; i++){ const a = -Math.PI/2 + i*Math.PI/5, r = i % 2 ? .44 : 1.05; g.lineTo(Math.cos(a)*r, Math.sin(a)*r); }
      g.closePath(); g.fill(); }, n, .34); } },
  { name:'galáxia', color:'#9ad7ff', make(n){ const pts = [], arms = 3, t = .9, core = Math.floor(n*.18);
      for (const q of sphere(core, .2)) pts.push(q);
      for (let i = pts.length; i < n; i++){ const arm = i % arms, k = Math.random(), r = .18 + k*.95, a = arm/arms*Math.PI*2 + k*3.6 + rnd(-.18,.18)*(1 - k*.5);
        const x = Math.cos(a)*r, z = Math.sin(a)*r, y = rnd(-.05,.05)*(1 - k);
        pts.push({x, y:y*Math.cos(t) - z*Math.sin(t), z:y*Math.sin(t) + z*Math.cos(t)}); }
      return pts; } },
];
GEO.forEach(g => g.pts = g.make(N));

/* ---------- desenhos 8-bit (os mesmos da página de traduções legado) ---------- */
const ART = {
  stop:{ pal:{W:'#f2f2f2',R:'#e3262f',r:'#b3141c',G:'#8a8f99'}, rows:[
    '.....WWWWWW.....','....WRRRRRRW....','...WRRRRRRRRW...','..WRRRRRRRRRRW..','.WRRRRRRRRRRRRW.','WRRRRRRRRRRRRRRW',
    'WRRWWWWWWWWWWRRW','WRRWWWWWWWWWWRRW','WRRWWWWWWWWWWRRW','WRRRRRRRRRRRRRRW','.WrRRRRRRRRRRrW.','..WrRRRRRRRRrW..',
    '...WrrRRRRrrW...','....WrrrrrrW....','.....WWWWWW.....','.......GG.......','.......GG.......','.......GG.......']},
  human:{ pal:{H:'#5b3a1e',S:'#f1c08b',K:'#111',M:'#c2604a',B:'#3d7bff',b:'#2a56b8',D:'#3a3f55',F:'#222'}, rows:[
    '......HHHH......','.....HHHHHH.....','....HHHHHHHH....','....HSSSSSSH....','....SKSSSSKS....','....SSSSSSSS....',
    '.....SSMMSS.....','......SSSS......','...BBBBBBBBBB...','..BBBBBBBBBBBB..','..SBBBBBBBBBBS..','..SBBbBBBBbBBS..',
    '..S.BBBBBBBB.S..','....BBBBBBBB....','....DDDD.DDD....','....DDD..DDD....','....DDD..DDD....','...FFFF..FFFF...']},
  paw:{ pal:{P:'#ff8fc7',p:'#ffc4e1',D:'#d1609a'}, rows:[
    '.....PPP...PPP.....','....PpPPP.PpPPP....','....PPPPP.PPPPP....','.PP..PPP...PPP..PP.','PpPP...........PpPP',
    'PPPP...........PPPP','.PPD....PPP....DPP.','.......PpPPP.......','.....PPpPPPPPP.....','....PPPPPPPPPPP....',
    '...PPPPPPPPPPPPP...','...PPPPPPPPPPPPP...','....PPPPPPPPPPP....','.....DPPP.PPPD.....']},
  progress:{ pal:{T:'#1a3fbf',t:'#5577e6',W:'#fff',X:'#c0c0c0',L:'#c0c0c0',K:'#404040',b:'#1a3fbf',H:'#ffffff'}, rows:[
    'TTTTTTTTTTTTTTTTTTTTTT','TtttttttttttttttXXXXXX','TTTTTTTTTTTTTTTTXKXXKX','LLLLLLLLLLLLLLLLLLLLLL','LHHHHHHHHHHHHHHHHHHHHL',
    'LH..................HL','LH.KKKKKKKKKKKKKKKK.HL','LH.Kbb.bb.bb.bb...K.HL','LH.Kbb.bb.bb.bb...K.HL','LH.KKKKKKKKKKKKKKKK.HL',
    'LH..................HL','LHHHHHHHHHHHHHHHHHHHHL','LLLLLLLLLLLLLLLLLLLLLL']},
  arrows:{ pal:{A:'#c77dff',B:'#4dd2ff',C:'#7dff6a',D:'#ff5c8a'}, rows:[
    '...A.......BBB..','..AA.......BBB..','.AAAAAA....BBB..','AAAAAAA..BBBBBBB','.AAAAAA...BBBBB.','..AA.......BBB..','...A........B...',
    '................',
    '...C........D...','..CCC.......DD..','.CCCCC..DDDDDD..','CCCCCCC.DDDDDDD.','..CCC...DDDDDD..','..CCC.......DD..','..CCC.......D...']},
  star:{ pal:{Y:'#ffe066',y:'#e0a800',W:'#fff8c4'}, rows:[
    '.......Y.......','.......Y.......','......YWY......','......YWY......','.....YYYYY.....','YYYYYYYYYYYYYYY',
    '.YYYYYYYYYYYYY.','..YYYYYYYYYYY..','...YYYYYYYYY...','...yYYYYYYYy...','..yYYYY.YYYYy..','..yYYy...yYYy..','.yYy.......yYy.','.yy.........yy.']},
  bomb:{ pal:{K:'#3c4058',k:'#262838',H:'#9aa3c7',F:'#ffe066',O:'#ff7a1a',W:'#c8a46e'}, rows:[
    '..........F.O.','.........FOF..','........W.F...','.......W......','......W.......','....KKKK......',
    '..KKKKKKKK....','.KKHHKKKKKK...','KKHHKKKKKKKK..','KKHKKKKKKKKK..','KKKKKKKKKKKk..','KKKKKKKKKKKk..',
    '.KKKKKKKKKk...','.kKKKKKKKkk...','..kkKKKKkk....','....kkkk......']},
  goop:{ pal:{G:'#5fe34a',L:'#c7ff9e',D:'#2f9e2a',K:'#0b1a0b',W:'#ffffff'}, rows:[
    '.......GG.......','......GGGG......','.....GGLGGG.....','....GGLLGGGG....','...GGGGGGGGGG...','..GGGGGGGGGGGG..',
    '..GGKKGGGGKKGG..','.GGGKWGGGGKWGGG.','.GGGKKGGGGKKGGG.','GGGGGGGGGGGGGGGG','GGGGGGDDDDGGGGGG','GGGGGGGDDGGGGGGG',
    '.GGGGGGGGGGGGGG.','DDGGDDGGGGDDGGDD','.D..DD.DD.DD..D.']},
  card:{ pal:{K:'#8a8f99',W:'#f4f4f4',R:'#e3262f',P:'#ff8fc7'}, rows:[
    '.KKKKKKKKKKKK....','KWWWWWWWWWWWWK...','KWRWWWWWWWWWWK...','KWWWWWWWWWWWWK...','KWWRRWWWRRWWWK...','KWRRRRWRRRRWWK...',
    'KWRRRRRRRRRWWK...','KWWRRRRRRRWWWK.PP','KWWWRRRRRWWWWKPPPP','KWWWWRRRWWWWWKPPPP','KWWWWWRWWWWWWK.PP.',
    'KWWWWWWWWWWRWK..P.','KWWWWWWWWWWWWK....','.KKKKKKKKKKKK.....']},
  floppy:{ pal:{B:'#3d4a6b',b:'#2a3450',M:'#b8bcc6',m:'#8a8f99',L:'#ecebe4',l:'#9aa4b2'}, rows:[
    'BBBMMMMMMMMMMBBB.','BBBMMMMmmMMMMBBBB','BBBMMMMmmMMMMBBBB','BBBMMMMmmMMMMBBBB','BBBMMMMMMMMMMBBBB','BBBBBBBBBBBBBBBBB',
    'BBBBBBBBBBBBBBBBB','BBLLLLLLLLLLLLLBB','BBLlllllllllllLBB','BBLLLLLLLLLLLLLBB','BBLlllllllLLLLLBB','BBLLLLLLLLLLLLLBB','bbLLLLLLLLLLLLLbb']},
  adult:{ pal:{R:'#ff5555'}, rows:[
    '.R...RRR.......','RR..R...R...R..','.R..R...R...R..','.R...RRR..RRRRR','.R..R...R...R..','.R..R...R...R..','RRR..RRR.......']},
};
ART.narrator = { pal:{K:'#8a8f99',W:'#f4f4f4',Y:'#e0a800',H:'#5b3a1e',S:'#f1c08b',k:'#111',B:'#c0392b',D:'#3a3f55'}, rows:[
  '....KKKKKKKKKKKK....','...KWWWWWYYWWWWWK...','...KWWWWWYYWWWWWK...','...KWWWWWYYWWWWWK...','...KWWWWWWWWWWWWK...','...KWWWWWYYWWWWWK...',
  '....KKKKKWKKKKKK....','........KWK.........','........KK..........','.......HHHH.........','......HSSSSH........','......SkSSkS........',
  '......SSSSSS........','.......SSSS.........','.....BBBBBBBB.......','.....SBBBBBBS.......','......BBBBBB........','......DD..DD........']};
ART.gamepad = (() => {
  const rows = [
    '..........O.O.........','.........OFOFO........','..........FYF.........',
    '....KKKKKKKKKKKKKK....','..KKKKKKKKKKKKKKKKKK..','.KKKKGKKKKKKKKKKRKKKK.','KKKGGGKKKKKKKKKYKBKKKK','KKKKGKKKKMKKMKKKGKKKKK',
    'KKKKKKKKKKKKKKKKKKKKKK','KKKKKKKKKKKKKKKKKKKKKK','KKKKKK..........KKKKKK','.KKKK............KKKK.','..KK..............KK..'].map(r => [...r]);
  [[3,11],[4,10],[5,11],[6,12],[7,11],[8,12],[9,11]].forEach(([y,x]) => rows[y][x] = '.');
  return { pal:{K:'#4a4f6a',G:'#c9cde0',M:'#8a8f99',R:'#e3262f',Y:'#ffd23f',B:'#4f7dff',O:'#ff7a1a',F:'#ffb000'}, rows:rows.map(r => r.join('')) };
})();
ART.goopring = (() => {
  const W = 20, H = 18, cx = 9.5, cy = 8.5, rows = [];
  for (let y = 0; y < H; y++){ let r = '';
    for (let x = 0; x < W; x++){
      const d = Math.hypot(x - cx, (y - cy)*1.05), a = Math.atan2(y - cy, x - cx);
      if (d <= 8.6 && d >= 4.6){ r += (d > 7.2 && a < -1.2 && a > -2.9) ? 'L' : (d < 5.8 && a > .2 && a < 2.6) ? 'D' : (a > .3 && a < 1.6 && d > 7.4) ? 'D' : 'G'; }
      else if ((x === 7 && y === 17) || (x === 12 && (y === 17)) || (x === 13 && y === 16)) r += 'G';
      else r += '.';
    } rows.push(r); }
  return { pal:{G:'#5fe34a',L:'#c7ff9e',D:'#2f9e2a'}, rows };
})();
ART.letter = (() => {
  const W = 25, H = 17, c = (W-1)/2, rows = [];
  const heart = ['.RR.RR.','RRRRRRR','RRRRRRR','.RRRRR.','..RRR..','...R...'];
  for (let y = 0; y < H; y++){ let r = '';
    for (let x = 0; x < W; x++){
      const hy = y - 7, hx = x - (c - 3);
      if (hy >= 0 && hy < heart.length && hx >= 0 && hx < 7 && heart[hy][hx] === 'R'){ r += (hy < 2 && (hx === 1 || hx === 4)) ? 'P' : 'R'; continue; }
      const edge = x === 0 || x === W-1 || y === 0 || y === H-1;
      const flap = y <= 9 && Math.abs(Math.abs(x - c) - (c - y*c/9)) < .75;
      const low = y >= 11 && Math.abs(Math.abs(x - c) - ((y - 11)*c/(H - 12)) - 2) < .6 && Math.abs(x - c) > 5;
      r += edge || flap ? 'w' : low ? 's' : 'W';
    } rows.push(r); }
  return { pal:{W:'#f3ead7', w:'#a8977a', s:'#d6c8ad', R:'#e3262f', P:'#ff8a8a'}, rows };
})();
// UNBEATABLE: placa de "proibido música" — no jogo, a música é proibida
ART.proibido = (() => {
  const S = 21, c = 10, rows = [];
  const note = ['...KKKKKKKK','...KKKKKKKK','...K......K','...K......K','...K......K','...K......K','...K......K','.KKK....KKK','KKKK...KKKK','KKKK...KKKK','.KK.....KK.'];
  for (let y = 0; y < S; y++){ let r = '';
    for (let x = 0; x < S; x++){
      const d = Math.hypot(x - c, y - c);
      if (d > 10.4) r += '.';
      else if (d > 8.6) r += (x + y > 2*c + 4) ? 'r' : 'R';                 // aro (sombra embaixo à direita)
      else if (d > 7.9) r += '.';
      else if (Math.abs(x - y) <= 1.2) r += 'R';                             // a faixa
      else { const ny = y - 5, nx = x - 5; r += (ny >= 0 && ny < note.length && nx >= 0 && nx < 11 && note[ny][nx] === 'K') ? 'W' : '.'; }
    } rows.push(r); }
  return { pal:{R:'#ff2d55', r:'#b3143a', W:'#f4f4f4'}, rows };
})();
// Emily is Away: janela de chat do Windows XP com outra janela igual dentro, sem fim (efeito Droste)
const XP_K = .6;
function xpColor(u, v){
  for (let i = 0; i < 12 && (Math.abs(u) > 1 || Math.abs(v) > 1); i++){ u *= XP_K; v *= XP_K; }          // fora da janela: é a janela-mãe
  for (let i = 0; i < 12 && Math.abs(u) < XP_K && Math.abs(v) < XP_K; i++){ u /= XP_K; v /= XP_K; }      // dentro da janelinha: a próxima
  if (Math.abs(u) > .93 || v > .93) return '#0831d9';                                                       // moldura azul
  if (v < -.7) return v < -.9 ? '#6aaeff' : (u > .72 && u < .9 && v > -.88 && v < -.74) ? '#e2463a' : '#1c5fe8';   // barra de título e o X
  if (v > .72) return u > .5 ? '#2a6af0' : '#dfe7f7';                                                       // caixa de digitar e o botão de enviar
  const row = Math.floor((v + .7)*7);
  if (Math.abs(u) > XP_K + .06 && Math.abs(u) < .86 && row % 2 === 0) return u < 0 ? '#e2463a' : '#1c5fe8';  // nomes na conversa
  return '#f7f7f2';
}
const LIVE = {
  // zoom infinito: a cada 3,2 s a janelinha de dentro vira a janela inteira
  xp: s => { const g = new Array(GW*GH).fill(null), z = Math.pow(XP_K, (s/3.2) % 1), h = GH - 6;
    for (let y = 0; y < h; y++) for (let x = 0; x < GW; x++) g[y*GW + x] = xpColor((x + .5 - GW/2)/24*z, (y + .5 - h/2)/15*z);
    return g; },
};
const DEEP = 'data:image/png;base64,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';

const hex6 = c => c.length === 4 ? '#' + [...c.slice(1)].map(h => h + h).join('') : c;
const toHex = (r, g, b) => '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const q32 = v => Math.min(255, Math.round(v/32)*32);
// cada pixel vira um montinho de bolinhas na cor dele
function cellsToPts(cells, w, h, n){
  const u = 2.15/Math.max(w, h), per = Math.floor(n/cells.length), out = [];
  for (let i = 0; i < n; i++){
    const [x, y, c] = i < cells.length*per ? cells[i % cells.length] : cells[(Math.random()*cells.length)|0];
    out.push({x:(x + .5 - w/2)*u + rnd(-.46,.46)*u, y:-(y + .5 - h/2)*u + rnd(-.46,.46)*u, z:rnd(-.3,.3)*u, c});
  }
  return out;
}
function artCells(a){
  const cells = [], h = a.rows.length, w = Math.max(...a.rows.map(r => r.length));
  a.rows.forEach((r, y) => [...r].forEach((ch, x) => { const c = a.pal[ch]; if (c) cells.push([x, y, hex6(c)]); }));
  return {cells, w, h};
}
const pixelPoints = (a, n) => { const {cells, w, h} = artCells(a); return cellsToPts(cells, w, h, n); };
const imgCells = {};
function imageCells(src){
  return imgCells[src] ??= new Promise(res => { const im = new Image(); im.onload = () => {
    const k = Math.min(1, 56/im.width, 36/im.height), w = Math.round(im.width*k), h = Math.round(im.height*k);
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(im, 0, 0, w, h);
    let d; try { d = g.getImageData(0, 0, w, h).data; } catch { return res(null); } const cells = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++){ const i = (y*w + x)*4; if (d[i+3] < 100) continue;
      cells.push([x, y, toHex(q32(d[i]), q32(d[i+1]), q32(d[i+2]))]); }
    res({cells, w, h}); }; im.onerror = () => res(null); im.src = imgSrc(src); });
}

/* ---------- catálogo: tudo o que as bolinhas sabem virar ---------- */
const CATS = {say:'Saudações', proj:'Projetos', old:'Descartados', geo:'Formas 3D', bit:'8-bit', new:'Novos'};
const ITEMS = [];
const add = (id, name, sub, cat, color, make, opt = {}) => ITEMS.push({id, name, sub, cat, color:hex6(color), make, front:true, ...opt});

[['oi','Oi!','português'],['hello','Hello!','english'],['ja','こんにちは','日本語'],['zh','你好!','中文'],['kaua','Kauã!','o site'],
 ['hola','¡Hola!','español'],['ciao','Ciao!','italiano'],['salut','Salut!','français'],['hallo','Hallo!','deutsch']]
  .forEach(([id, w, l]) => add('say-' + id, w, 'balão · ' + l, id === 'oi' ? 'say' : 'old', '#ffffff', () => bubbleWith(w)));

// projetos: cada linha da lista (sem os menus) vira uma forma
const LEAVES = [];
PROJETOS.forEach(g => g.items.forEach(p => (p.children && !p.serie ? p.children : [p]).forEach(c => LEAVES.push(c))));
const SUBS = {jackbox:'ícone da Jackbox Games', phone:'celular com o 8', proibido:'placa de proibido música', picross:'picross com o rosto do SCOUT', katamari:'bola com tralhas', heart:'coração', clock:'relógio', bell:'sino', cloud:'nuvem', duck:'patinho', apple:'maçã do Kindergarten', orbita:'órbita do menu de afinidade do jogo', rabanete:'o Dadish, sprite do jogo', yooka:'Yooka e Laylee rolando, sprite do jogo', golf:'bandeira e bolinha de golfe', sign:'placa de seta', chat:'janela de bate-papo', vx:'logo VX com o pontinho', floppy:'disquete', gear:'engrenagem'};
LEAVES.forEach(p => add('p-' + p.key, p.name, SUBS[p.art || p.shape] || '', 'proj', p.color,
  p.art ? n => pixelPoints(ART[p.art], n) : n => SHAPES[p.shape](n), {art:p.art, img:p.img, live:p.live && LIVE[p.live], front:!p.spin, spin:!!p.spin, fixo:!!p.fixo, project:p}));

[['phone','Jackbox Games','celular com o 8 (antes do ícone)','#ffcc33'], ['cassette','UNBEATABLE','fita K7 (antes da placa)','#ff4d6d'], ['notes','UNBEATABLE','notas musicais (a primeira)','#ff4d6d'],
 ['shh','Hush Hush','balão “shh…” (antes do relógio)','#a78bfa'], ['gem','HuniePop 2','diamante (antes do sino)','#ffd23f'],
 ['mic','VoxStage','microfone (antes do VX)','#d4fb69']]
  .forEach(([s, name, sub, c]) => add('old-' + s, name, sub, 'old', c, n => SHAPES[s](n)));

GEO.forEach(g => add('geo-' + g.name, g.name[0].toUpperCase() + g.name.slice(1), 'gira sozinha', 'geo', g.color, () => g.pts, {front:false}));

add('new-esfera', 'Esfera', 'a bolona do começo', 'new', '#ffffff', n => sphere(n), {front:false});
if (FESTA && FESTAS[FESTA]){ const f = FESTAS[FESTA]; add('festa', f.name, f.sub, 'new', f.color, f.make, {front:f.front, fogos:!!f.fogos, fixo:!!f.fogos}); }
add('new-mobius', 'Fita de Möbius', 'um lado só', 'new', '#ffa8e0', n => { const pts = [];
  for (let i = 0; i < n; i++){ const u = i/n*Math.PI*2, v = rnd(-.32,.32), r = .78 + v*Math.cos(u/2);
    pts.push({x:r*Math.cos(u), y:v*Math.sin(u/2) + rnd(-.01,.01), z:r*Math.sin(u)}); }
  return pts.map(p => ({x:p.x, y:p.y*Math.cos(.5) - p.z*Math.sin(.5), z:p.y*Math.sin(.5) + p.z*Math.cos(.5)})); }, {front:false});
add('new-onda', 'Onda', 'uma folha balançando', 'new', '#5ce1e6', n => { const pts = [], m = Math.ceil(Math.sqrt(n));
  for (let i = 0; i < m; i++) for (let j = 0; j < m; j++){ const x = (i/(m-1)*2 - 1)*.95, z = (j/(m-1)*2 - 1)*.95, y = Math.sin(x*3.2)*Math.cos(z*3.2)*.22 - .1;
    pts.push({x, y:y*Math.cos(.55) - z*Math.sin(.55), z:y*Math.sin(.55) + z*Math.cos(.55)}); }
  return fill(pts, n); }, {front:false});
add('new-dado', 'Dado', 'cubo com as bolinhas do 5', 'new', '#f4f4f4', () => { const pts = GEO[0].pts.map(p => ({...p, c:'#f4f4f4'})), a = .72;
  const pips = [[0,0],[-.38,-.38],[.38,.38],[-.38,.38],[.38,-.38]];
  for (const p of pts) for (const [u, v] of pips) if (Math.abs(p.z - a) < .02 && Math.hypot(p.x - u, p.y - v) < .14) p.c = '#e3262f';
  return pts; }, {front:false});

[['stop','Dude, Stop','placa de pare','#e3262f'], ['human','Human Simulator','pessoinha','#3d7bff'], ['paw','Mosaique Neko Waifus','patinha','#ff8fc7'],
 ['progress','Progressbar95','janela de progresso','#4f7dff'], ['arrows','Old School Musical','setas de ritmo','#c77dff'], ['narrator','Protagonism','o narrador falando','#ffe066'],
 ['gamepad','Indiecalypse','controle pegando fogo','#ff8a3d'], ['goopring','Goop Loop','anel de gosma','#5fe34a'], ['goop','Goop Loop','gosminha (rascunho)','#5fe34a'],
 ['card','AURA: Hentai Cards','carta','#ff4d6d'], ['bomb','Legado','bomba (rascunho)','#ff7a1a'], ['star','Legado','estrela (rascunho)','#ffe066'],
 ['floppy','Legado','disquete 8-bit','#3d4a6b'], ['letter','Legado','a cartinha do LEIA-ME','#e3262f'], ['adult','Legado','o 18 da censura','#ff5555']]
  .forEach(([a, name, sub, c]) => add('bit-' + a, name, sub, 'bit', c, n => pixelPoints(ART[a], n), {art:a}));
add('bit-deep', 'Deep Space Waifu', 'ícone do jogo, em pixels', 'bit', '#ffd23f', n => imageCells(DEEP).then(r => r ? cellsToPts(r.cells, r.w, r.h, n) : sphere(n)), {img:DEEP});

const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const ptsCache = new Map();
const ptsOf = it => { if (!ptsCache.has(it.id)) ptsCache.set(it.id, Promise.resolve(it.make(N))); return ptsCache.get(it.id); };

/* ---------- configurações (fixas desde que o Labs saiu; o que ficou salvo no navegador é ignorado) ---------- */
// rotação padrão: saudação/forma, projeto, saudação/forma, projeto...
const DEF = ['say-oi','p-jackbox','geo-cubo','p-unbeatable','geo-toro','p-katamari','geo-pirâmide','p-date','geo-hélice dupla','p-hush',
             'geo-planeta','p-hunie2','p-niko','geo-estrela','p-emily','p-monster','p-murder','p-duck9','p-kindergarten','p-gvh','p-dadish','p-yooka','p-voxstage','geo-galáxia','p-legado'];
const KEY = 'bolinhas-config-v2';
const STYLES = {esferas:'Esferas', pixels:'Pixels', neon:'Neon'};
const VIEWS = {bolinhas:'Bolinhas', monitor:'Monitor 8-bit'};
const defaults = () => ({order:[...DEF, ...ITEMS.map(i => i.id).filter(id => !DEF.includes(id))], on:[...DEF], speed:3.4, style:'esferas', view:'bolinhas'});
function loadConfig(){
  return defaults();   // sem o Labs não há como mudar, então ninguém fica preso numa configuração antiga
  let c = null; try { c = JSON.parse(localStorage.getItem(KEY)); } catch(e){}
  const d = defaults();
  if (!c || !Array.isArray(c.order)) return d;
  const ren = id => id === 'p-jackbox8' ? 'p-jackbox' : id === 'p-wlk' ? 'p-katamari' : id;   // Jackbox e Katamari viraram uma forma só, da série
  c.order = c.order.map(ren).filter((id, i, l) => byId[id] && l.indexOf(id) === i); ITEMS.forEach(i => { if (!c.order.includes(i.id)) c.order.push(i.id); });
  c.on = (Array.isArray(c.on) ? c.on : d.on).map(ren).filter((id, i, l) => byId[id] && l.indexOf(id) === i);
  if (!(c.speed >= 1.2 && c.speed <= 8)) c.speed = d.speed;
  if (!STYLES[c.style]) c.style = d.style;
  if (!VIEWS[c.view]) c.view = d.view;
  return c;
}
const saveConfig = c => { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch(e){} };
const rotationList = c => { const l = c.order.filter(id => c.on.includes(id)).map(id => byId[id]); return byId.festa ? [byId.festa, ...l] : l; };   // em época de festa, a bola da festa abre a rotação

/* ---------- motor das bolinhas ---------- */
const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t+2, 3)/2;
function vxDot(t){   // pontinho do logo VX: mesmo caminho e tempo da animação do app
  const T = 2.6, u = (((t % T) + T) % T)/T;
  const k = u < .38 ? ease(u/.38)*.5 : u < .5 ? .5 : u < .88 ? .5 + ease((u - .5)/.38)*.5 : 1;
  const [A, B, s] = k <= .5 ? [39, 75, k*2] : [75, 39, (k - .5)*2];
  const x = (1-s)*(1-s)*A + 2*(1-s)*s*57 + s*s*B, y = (1-s)*(1-s)*35 + 2*(1-s)*s*5 + s*s*35;
  return [(x - 55)/26, -(y - 51)/26];
}
const glows = {};
function glowSprite(color){
  if (glows[color]) return glows[color];
  const SP = 64, c = document.createElement('canvas'); c.width = c.height = SP; const g = c.getContext('2d'), r = SP/2;
  const n = parseInt(color.slice(1), 16), rgb = `${n>>16},${n>>8&255},${n&255}`, grd = g.createRadialGradient(r, r, 0, r, r, r);
  grd.addColorStop(0, '#fff'); grd.addColorStop(.18, `rgba(${rgb},1)`); grd.addColorStop(.5, `rgba(${rgb},.25)`); grd.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grd; g.fillRect(0, 0, SP, SP); return glows[color] = c;
}

function particles(canvas){
  const ctx = canvas.getContext('2d'), WHITE = '#ffffff', FI = byId.festa, SPHERE = FI ? FI.make(N) : sphere(N), HOMEC = FI ? FI.color : WHITE;
  const P = SPHERE.map(p => ({fx:p.x, fy:p.y, fz:p.z, tx:p.x, ty:p.y, tz:p.z, x:p.x, y:p.y, z:p.z, d:0, ph:Math.random()*6.28, sa:p.c || WHITE, sb:p.c || WHITE, fa:1}));
  let morphT = 1, morphDur = 1.7, faceFront = FI ? FI.front : false, spin = false, fixo = FI ? !!FI.fixo : false, glowColor = HOMEC, idle = true, cur = null;
  let fogos = FI ? !!FI.fogos : false, fw = 0;   // fogos de ano-novo: depois que a bola se forma, ela explode em rojões
  const FOGOS_COR = ['#ffd23f', '#ff4b4b', '#3fd27a', '#5ab0ff', '#ff8ad8', '#ffffff', '#ff9f1c'];
  const hsh = (a, b) => { const v = Math.sin(a*127.1 + b*311.7)*43758.5453; return v - Math.floor(v); };
  P.forEach(p => { const l = Math.hypot(p.x, p.y, p.z) || 1; p.dx = p.x/l; p.dy = p.y/l; p.dz = p.z/l; p.sp = .55 + Math.random()*.45; });
  let ry = 0, rz = 0, vxActive = false;
  const api = {style:'esferas', active:true};

  function morphTo(target, color, dur){
    const key = p => p.x + p.y*.25;
    const cp = P.slice().sort((a,b) => key(a) - key(b)), tg = target.slice().sort((a,b) => key(a) - key(b));
    const spread = dur < 1.5 ? .2 : .3;
    cp.forEach((p,i) => { p.sa = p.k > .5 ? p.sb : p.sa; p.fx = p.x; p.fy = p.y; p.fz = p.z;
      p.tx = tg[i].x; p.ty = tg[i].y; p.tz = tg[i].z; p.sb = tg[i].c || color; p.d = (i/N)*spread + Math.random()*.1; p.k = 0;
      p.dot = tg[i].dot ?? -1; p.lag = tg[i].lag || 0; p.ox = tg[i].ox; p.oy = tg[i].oy; p.oz = tg[i].oz; });
    vxActive = target.some(q => q.dot != null);
    morphT = 0; morphDur = dur;
  }
  api.show = async (it, dur = 1.5) => {
    cur = it; const pts = await ptsOf(it); if (cur !== it) return;
    fogos = !!it.fogos; fw = 0;
    idle = false; faceFront = it.front; spin = !!it.spin; fixo = !!it.fixo; glowColor = it.color; morphTo(pts, it.color, dur);
  };
  api.sphere = (dur = 1.3) => { cur = null; idle = true; faceFront = FI ? FI.front : false; spin = false; fixo = FI ? !!FI.fixo : false; glowColor = HOMEC; fogos = FI ? !!FI.fogos : false; fw = 0; morphTo(SPHERE, HOMEC, dur); };
  api.intenso = false;   // meia-noite da virada: rojões mais rápidos e em dobro

  let mx = 0, my = 0, tmx = 0, tmy = 0;
  addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); if (!r.width) return;
    tmx = Math.max(-1, Math.min(1, ((e.clientX - r.left)/r.width - .5)*2)); tmy = Math.max(-1, Math.min(1, ((e.clientY - r.top)/r.height - .5)*2)); });
  let W = 0, H = 0;
  function resize(){ const dpr = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W*dpr; canvas.height = H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
  addEventListener('resize', resize); api.resize = resize;

  const order = new Array(N), TAU = Math.PI*2, nearest = v => Math.round(v/TAU)*TAU;
  let last = 0, time = 0;
  function frame(now){
    requestAnimationFrame(frame);
    const dt = Math.min((now - last)/1000, .05); last = now; time += dt;
    if (!api.active) return;
    if (canvas.clientWidth !== W || canvas.clientHeight !== H) resize();
    mx += (tmx - mx)*.05; my += (tmy - my)*.05;
    if (morphT < 1) morphT = Math.min(1, morphT + dt/morphDur);
    fw = fogos && morphT >= 1 ? Math.min(1, fw + dt/1.1) : 0;

    if (!faceFront) ry += dt*(spin ? .9 : .45); else ry += (nearest(ry) - ry)*Math.min(1, dt*2.6);
    if (spin) rz += dt*.6; else rz += (nearest(rz) - rz)*Math.min(1, dt*2);
    const wob = faceFront && !fixo ? Math.sin(time*1.3)*.1 : 0;   // fixo: forma 2D parada de frente, sem seguir o mouse
    const a = ry + wob + (fixo ? 0 : mx*.35), b = fixo ? 0 : -.18 + my*.25 + (faceFront ? Math.sin(time*.9)*.05 : 0);
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cz = Math.cos(rz), sz = Math.sin(rz);

    const S = Math.min(W, H) * (W < 600 ? .3 : .33), cx = W/2, cy = H/2 - H*.04;
    const spread = morphDur < 1.5 ? .2 : .3, win = 1 - spread - .1;
    if (vxActive) for (const p of P) if (p.dot >= 0){ const c = vxDot(time - p.lag); p.tx = c[0] + p.ox; p.ty = c[1] + p.oy; p.tz = p.oz; }
    for (let i = 0; i < N; i++){
      const p = P[i];
      const k = p.k = ease(Math.max(0, Math.min(1, (morphT - p.d)/win)));
      const burst = Math.sin(k*Math.PI) * .3;
      p.x = p.fx + (p.tx - p.fx)*k; p.y = p.fy + (p.ty - p.fy)*k; p.z = p.fz + (p.tz - p.fz)*k;
      p.fa = 1;
      if (fw > 0){   // posição do rojão desta bolinha, misturada com a da bola enquanto fw sobe
        const K = api.intenso ? 9 : 5, T = api.intenso ? 1.7 : 2.6, j = i % K, tt = time + j*T/K, cyc = Math.floor(tt/T), lt = tt - cyc*T;
        const bx = (hsh(j, cyc) - .5)*1.7, by = .05 + hsh(cyc, j + 7)*.75, col = FOGOS_COR[Math.floor(hsh(j + 3, cyc)*FOGOS_COR.length)];
        let fx2, fy2, fz2, fa;
        if (lt < .55){ const u = lt/.55, cauda = ((i/K)|0) % 30; fa = cauda < 3 ? 1 : 0;
          fx2 = bx + Math.sin(u*9 + j)*.015; fy2 = -1.35 + (by + 1.35)*(1 - (1 - u)*(1 - u)) - cauda*.04; fz2 = 0; }
        else { const u = (lt - .55)/(T - .55), r = (1 - Math.pow(1 - u, 3))*.62*p.sp;
          fx2 = bx + p.dx*r; fy2 = by + p.dy*r - .32*u*u; fz2 = p.dz*r*.4; fa = Math.pow(1 - u, 1.4); }
        p.sa = p.sb = col;
        p.x += (fx2 - p.x)*fw; p.y += (fy2 - p.y)*fw; p.z += (fz2 - p.z)*fw; p.fa = 1 + (fa - 1)*fw;
      }
      const br = 1 + burst*.6 + (idle && morphT >= 1 ? Math.sin(time*2 + p.ph)*.012 : 0);
      let x = p.x*br, y = p.y*br, z = p.z*br + burst*Math.sin(p.ph)*.4;
      const x0 = x*cz - y*sz, y0 = x*sz + y*cz;
      const x1 = x0*ca - z*sa, z1 = x0*sa + z*ca;
      const y1 = y0*cb - z1*sb, z2 = y0*sb + z1*cb;
      const f = 3.4/(3.4 - z2);
      p.sx = cx + x1*S*f; p.sy = cy - y1*S*f; p.sz = z2; p.sf = f;
      order[i] = i;
    }
    order.sort((i,j) => P[i].sz - P[j].sz);

    ctx.clearRect(0,0,W,H);
    const n = parseInt(glowColor.slice(1),16);
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, S*1.6);
    glow.addColorStop(0, `rgba(${n>>16},${n>>8&255},${n&255},${glowColor !== WHITE ? .1 : .06})`); glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow; ctx.fillRect(0,0,W,H);

    const base = S*.055, small = !idle && morphT > .6 ? .82 : 1, sty = api.style;
    if (sty === 'neon') ctx.globalCompositeOperation = 'lighter';
    for (let j = 0; j < N; j++){
      const p = P[order[j]], s = base*p.sf*small, col = p.k > .5 ? p.sb : p.sa;
      const al = Math.max(.12, Math.min(1, .55 + p.sz*.5))*p.fa; if (al < .02) continue;
      if (sty === 'pixels'){ ctx.globalAlpha = al; ctx.fillStyle = col; const q2 = Math.max(2, Math.round(s*.82)); ctx.fillRect(Math.round(p.sx - q2/2), Math.round(p.sy - q2/2), q2, q2); }
      else if (sty === 'neon'){ ctx.globalAlpha = al*.55; const s2 = s*1.9; ctx.drawImage(glowSprite(col), p.sx - s2/2, p.sy - s2/2, s2, s2); }
      else { ctx.globalAlpha = al; ctx.drawImage(sprite(col), p.sx - s/2, p.sy - s/2, s, s); }
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }
  resize(); requestAnimationFrame(t => { last = t; frame(t); });
  return api;
}

/* ---------- monitor 8-bit (o mesmo da página legado) ---------- */
const GW = 60, GH = 40;
// forma de bolinhas -> grade de pixels: projeta de frente e guarda a bolinha mais próxima de cada pixel
function ptsGrid(pts, it){
  const g = new Array(GW*GH).fill(null), zb = new Float32Array(GW*GH).fill(-9), sc = (GH - 9)/2.3;
  const ya = it.front ? 0 : .55, pa = it.front ? 0 : -.32, cy = Math.cos(ya), sy = Math.sin(ya), cp = Math.cos(pa), sp = Math.sin(pa);
  for (const p of pts){
    const x1 = p.x*cy - p.z*sy, z1 = p.x*sy + p.z*cy, y1 = p.y*cp - z1*sp, z2 = p.y*sp + z1*cp;
    const gx = Math.round(GW/2 + x1*sc - .5), gy = Math.round(GH/2 - 3 - y1*sc);
    if (gx < 0 || gy < 0 || gx >= GW || gy >= GH) continue;
    const i = gy*GW + gx; if (z2 <= zb[i]) continue;
    zb[i] = z2; const n = parseInt((p.c || it.color).slice(1), 16), k = Math.max(.35, Math.min(1, .72 + z2*.35));
    g[i] = toHex((n>>16)*k, (n>>8&255)*k, (n&255)*k);
  }
  // tapa os buraquinhos entre bolinhas
  const out = g.slice();
  for (let y = 1; y < GH-1; y++) for (let x = 1; x < GW-1; x++){ const i = y*GW + x; if (g[i]) continue;
    const nb = [g[i-1], g[i+1], g[i-GW], g[i+GW]].filter(Boolean); if (nb.length >= 3) out[i] = nb[0]; }
  return out;
}
function cellsGrid({cells, w, h}){
  const s = Math.max(1, Math.floor(Math.min((GW-4)/w, (GH-4)/h))), ox = Math.floor((GW - w*s)/2), oy = Math.max(0, Math.floor((GH - h*s)/2) - 2);
  const g = new Array(GW*GH).fill(null);
  for (const [x, y, c] of cells) for (let yy = 0; yy < s; yy++) for (let xx = 0; xx < s; xx++) g[(oy + y*s + yy)*GW + ox + x*s + xx] = c;
  return g;
}
/* ---------- desenhos 8-bit feitos para o monitor ----------
   Cada forma tem o seu desenho em pixel, com luz vindo de cima à esquerda,
   3 a 5 tons por cor e contorno — não é a conversão das bolinhas. */
const rgbOf = c => { const n = parseInt(hex6(c).slice(1), 16); return [n>>16, n>>8&255, n&255]; };
const mixC = (a, b, t) => { const A = rgbOf(a), B2 = rgbOf(b); return toHex(A[0] + (B2[0]-A[0])*t, A[1] + (B2[1]-A[1])*t, A[2] + (B2[2]-A[2])*t); };
const tones = c => ({hi:mixC(c,'#ffffff',.6), lt:mixC(c,'#ffffff',.28), md:hex6(c), dk:mixC(c,'#000000',.38), dd:mixC(c,'#000000',.62), ol:mixC(c,'#000000',.84)});
function inPoly(x, y, pts){ let ins = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++){ const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi)*(y - yi)/(yj - yi) + xi) ins = !ins; }
  return ins; }
function pixBuf(w, h){
  const g = new Array(w*h).fill(null);
  const b = {w, h, g,
    set(x, y, c){ x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) g[y*w + x] = c; },
    get(x, y){ return x >= 0 && y >= 0 && x < w && y < h ? g[y*w + x] : null; },
    rect(x, y, rw, rh, c){ for (let j = 0; j < rh; j++) for (let i = 0; i < rw; i++) b.set(x + i, y + j, c); },
    line(x0, y0, x1, y1, c, th = 1){ const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))*2 || 1;
      for (let i = 0; i <= n; i++){ const x = x0 + (x1 - x0)*i/n, y = y0 + (y1 - y0)*i/n;
        for (let a = 0; a < th; a++) for (let e = 0; e < th; e++) b.set(Math.round(x - (th - 1)/2) + a, Math.round(y - (th - 1)/2) + e, c); } },
    poly(pts, c){ for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (inPoly(x + .5, y + .5, pts)) g[y*w + x] = c; },
    each(fn){ for (let y = 0; y < h; y++) for (let x = 0; x < w; x++){ const c = fn(x, y, g[y*w + x]); if (c !== undefined) g[y*w + x] = c; } },
    outline(c){ const o = g.slice();
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!g[y*w + x] && (b.get(x-1, y) || b.get(x+1, y) || b.get(x, y-1) || b.get(x, y+1))) o[y*w + x] = c;
      for (let i = 0; i < g.length; i++) g[i] = o[i]; return b; },
    done(){ const cells = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (g[y*w + x]) cells.push([x, y, g[y*w + x]]); return {cells, w, h}; } };
  return b;
}
// sólidos 3D de verdade (esfera, toro, planeta): raio por pixel e luz em faixas, como pixel art
const nrm = v => { const l = Math.hypot(...v) || 1; return v.map(a => a/l); };
const rotX = (p, a) => [p[0], p[1]*Math.cos(a) - p[2]*Math.sin(a), p[1]*Math.sin(a) + p[2]*Math.cos(a)];
const sdTorus = (p, R, r) => Math.hypot(Math.hypot(p[0], p[2]) - R, p[1]) - r;
function sdfPix(w, h, scale, scene){
  const b = pixBuf(w, h), L = nrm([-.55, .65, .52]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++){
    const px = (x + .5 - w/2)/scale, py = -(y + .5 - h/2)/scale; let z = 3, hit = null;
    for (let i = 0; i < 80 && z > -3; i++){ const r = scene([px, py, z]); if (r[0] < .003){ hit = r; break; } z -= Math.max(r[0], .004); }
    if (!hit) continue;
    const p = [px, py, z], e = .004, d = k => { const a = p.slice(), c = p.slice(); a[k] += e; c[k] -= e; return scene(a)[0] - scene(c)[0]; };
    const n = nrm([d(0), d(1), d(2)]), lam = n[0]*L[0] + n[1]*L[1] + n[2]*L[2], t = hit[1];
    b.set(x, y, lam > .82 ? t.hi : lam > .52 ? t.lt : lam > .12 ? t.md : lam > -.3 ? t.dk : t.dd);
  }
  return b;
}
const NOTE = ['...KKKKKKKK','...KKKKKKKK','...K......K','...K......K','...K......K','...K......K','...K......K','.KKK....KKK','KKKK...KKKK','KKKK...KKKK','.KK.....KK.'];
function isoCube(color, pips){
  const T = tones(color), b = pixBuf(30, 32);
  const A = [15,2], Bq = [28,8.5], C = [15,15], D = [2,8.5], C2 = [15,29], D2 = [2,22.5], B2 = [28,22.5];
  b.poly([A, Bq, C, D], T.lt); b.poly([D, C, C2, D2], T.md); b.poly([C, Bq, B2, C2], T.dk);
  b.line(D[0], D[1], C[0], C[1], T.hi); b.line(15, 15, 15, 28, pips ? T.md : T.lt);
  if (pips){ const at = (P, Q, R, u, v) => [P[0] + u*(Q[0]-P[0]) + v*(R[0]-P[0]), P[1] + u*(Q[1]-P[1]) + v*(R[1]-P[1])], dot = ([x, y], c) => b.rect(Math.round(x - 1), Math.round(y - 1), 2, 2, c);
    [[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]].forEach(([u, v]) => dot(at(A, Bq, D, u, v), '#e3262f'));
    [[.3,.3],[.7,.7]].forEach(([u, v]) => dot(at(D, C, D2, u, v), '#b3141c'));
    [[.25,.25],[.5,.5],[.75,.75]].forEach(([u, v]) => dot(at(C, Bq, C2, u, v), '#7a0d14')); }
  return b.outline(T.ol).done();
}
function bubble(text, color = '#ffffff'){
  const T = tones(color), cjk = /[　-鿿]/.test(text), fc = document.createElement('canvas'), g = fc.getContext('2d');
  let fs = cjk ? 12 : 26, font;
  const setFont = () => { font = cjk ? `800 ${fs}px "Noto Sans JP", "Noto Sans SC", sans-serif` : `${fs}px VT323, monospace`; g.font = font; };
  setFont(); while (g.measureText(text).width > 42 && fs > 9){ fs--; setFont(); }
  fc.width = Math.ceil(g.measureText(text).width) + 4; fc.height = fs + 6; g.font = font; g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText(text, 2, fc.height/2);
  const d = g.getImageData(0, 0, fc.width, fc.height).data, px = []; let x0 = 99, x1 = 0, y0 = 99, y1 = 0;
  for (let y = 0; y < fc.height; y++) for (let x = 0; x < fc.width; x++) if (d[(y*fc.width + x)*4 + 3] > (cjk ? 165 : 110)){ px.push([x, y]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const tw = x1 - x0 + 1, th = y1 - y0 + 1, W = Math.max(tw + 10, 18), H = th + 9, b = pixBuf(W + 2, H + 7), inside = mixC(color, '#000000', .86);
  b.rect(2, 1, W - 2, H, inside); b.rect(1, 2, W, H - 2, inside);
  b.poly([[5, H], [11, H], [3, H + 6]], inside);
  b.each((x, y, c) => { if (c && (!b.get(x-1, y) || !b.get(x+1, y) || !b.get(x, y-1) || !b.get(x, y+1))) return T.md; });
  const ox = Math.floor((W + 2 - tw)/2) - x0, oy = 5 - y0;
  px.forEach(([x, y]) => { b.set(x + ox + 1, y + oy + 1, T.dd); });   // sombrinha do texto
  px.forEach(([x, y]) => b.set(x + ox, y + oy, color === '#ffffff' ? '#ffffff' : T.hi));
  return b.done();
}

const PIX = {
  phone(){ const T = tones('#ffcc33'), b = pixBuf(20, 32);
    b.rect(2,1,16,30,T.md); b.rect(2,1,1,30,T.lt); b.rect(3,1,14,1,T.hi); b.rect(17,1,1,30,T.dk); b.rect(2,30,16,1,T.dk);
    [[2,1],[17,1],[2,30],[17,30]].forEach(([x, y]) => b.set(x, y, null));
    b.rect(4,4,12,20,'#1b1b22'); b.rect(5,5,3,1,'#34343f');
    ['.###.','#...#','#...#','.###.','#...#','#...#','.###.'].forEach((r, y) => [...r].forEach((ch, x) => { if (ch === '#') b.rect(5 + x*2, 7 + y*2, 2, 2, y < 3 ? T.lt : T.md); }));
    b.rect(9,26,2,2,T.dd); return b.outline(T.ol).done(); },
  heart(){ const T = tones('#ff7eb6'), b = pixBuf(26, 24);
    b.each((x, y) => { const X = (x + .5 - 13)/9.5, Y = -(y + .5 - 11.5)/9.5, f = (X*X + Y*Y - 1)**3 - X*X*Y**3;
      if (f > 0) return; const s = -X*.6 + Y*.5; return s > .55 ? T.lt : s < -.55 ? T.dk : T.md; });
    b.rect(7,5,2,1,T.hi); b.set(7,6,T.hi); return b.outline(T.ol).done(); },
  clock(){ const R = tones('#d0193a'), b = pixBuf(30, 30), c = 14.5;
    b.each((x, y) => { const dx = x - c, dy = y - c, d = Math.hypot(dx, dy); if (d > 13) return;
      if (d > 10.6){ const s = (-dx - dy)/d; return s > .6 ? R.lt : s < -.55 ? R.dk : R.md; }
      return d > 9.8 ? '#c9bfa8' : '#f3ead7'; });
    for (let i = 0; i < 12; i++){ const a = i/12*Math.PI*2, r0 = i % 3 ? 8.4 : 7.2; b.line(c + Math.cos(a)*r0, c + Math.sin(a)*r0, c + Math.cos(a)*9.2, c + Math.sin(a)*9.2, '#3a2a2a'); }
    b.line(c, c, c + Math.cos(-2.1)*5, c + Math.sin(-2.1)*5, '#2a1a1a', 2);
    b.line(c, c, c + Math.cos(-.55)*7.8, c + Math.sin(-.55)*7.8, '#2a1a1a');
    b.rect(14,14,2,2,R.md); [[6,7],[7,6],[8,5]].forEach(([x, y]) => b.set(x, y, R.hi));
    return b.outline(R.ol).done(); },
  bell(){ const T = tones('#ffd23f'), b = pixBuf(28, 30), cx = 13.5;
    b.each((x, y) => { const d = Math.hypot(x - cx, y - 3); if (d <= 2.7 && d >= 1.3) return T.dk; });
    for (let y = 5; y <= 22; y++){ const hw = y >= 21 ? 12 : 2.5 + 8.5*Math.sqrt((y - 5)/16);
      for (let x = Math.ceil(cx - hw); x <= Math.floor(cx + hw); x++){ const u = (x - cx)/hw;
        b.set(x, y, y >= 21 ? (u < -.4 ? T.lt : u > .4 ? T.dk : T.md) : u < -.6 ? T.lt : (u > -.45 && u < -.2 && y > 7 && y < 19) ? T.hi : u > .45 ? T.dk : T.md); } }
    b.rect(5, 18, 18, 1, T.dk);
    b.each((x, y) => { if (Math.hypot(x - cx, y - 25) <= 2.2) return x < cx ? T.md : T.dk; });
    return b.outline(T.ol).done(); },
  katamari(){ const T = tones('#7ddc5a'), b = pixBuf(30, 30), c = 14.5, R = 11;
    b.each((x, y) => { const dx = (x - c)/R, dy = (y - c)/R, d2 = dx*dx + dy*dy; if (d2 > 1) return;
      const lam = -dx*.55 - dy*.6 + Math.sqrt(1 - d2)*.58; return lam > .85 ? T.hi : lam > .6 ? T.lt : lam > .2 ? T.md : T.dk; });
    [[-.3,-.3],[.35,.1],[-.1,.45],[.1,-.55],[.5,-.35]].forEach(([u, v]) => { b.set(c + u*R, c + v*R, T.dd); b.set(c + u*R + 1, c + v*R, T.dk); });
    [[-.92,-.5,'#ff5c5c',4],[.98,-.2,'#4f7dff',3],[.3,-1.02,'#ffd23f',4],[-.4,.98,'#f4f4f4',3],[.75,.78,'#ff9a3d',4],[-1.02,.3,'#c77dff',3]]
      .forEach(([u, v, col, s]) => { const t = tones(col), x = Math.round(c + u*R - s/2), y = Math.round(c + v*R - s/2);
        b.rect(x, y, s, s, t.md); b.set(x, y, t.hi); b.rect(x + s - 1, y + 1, 1, s - 1, t.dk); });
    return b.outline(T.ol).done(); },
  vx(){ const T = tones('#d4fb69'), b = pixBuf(36, 28);
    b.line(4,10,10,24,T.md,3); b.line(10,24,16,10,T.md,3); b.line(20,10,32,24,T.md,3); b.line(32,10,20,24,T.md,3);
    b.each((x, y, c) => { if (c && y < 13) return T.lt; if (c && y > 22) return T.dk; });
    b.rect(16,2,4,4,T.hi); b.rect(11,5,3,3,T.lt); b.rect(8,9,2,2,T.dk);
    return b.outline(T.ol).done(); },
  gear(){ const T = tones('#5ce1e6'), b = pixBuf(30, 30), c = 14.5;
    b.each((x, y) => { const dx = x - c, dy = y - c, d = Math.hypot(dx, dy), k = ((Math.atan2(dy, dx) + Math.PI)/(Math.PI*2)*10) % 1;
      if (d > (k > .22 && k < .64 ? 13 : 10) || d < 4) return; const s = (-dx - dy)/(d || 1);
      return d < 5.5 ? T.dk : s > .55 ? T.lt : s < -.55 ? T.dk : T.md; });
    return b.outline(T.ol).done(); },
  floppy(){ return artCells(ART.floppy); },
  sign(){ const T = tones('#e8274b'), b = pixBuf(38, 20), cream = '#e9e4d0', P = [[1,1],[29,1],[37,10],[29,19],[1,19]];
    b.poly(P, T.md); b.poly([[1,1],[29,1],[33,5.5],[1,5.5]], T.lt); b.poly([[1,14],[33,14],[29,19],[1,19]], T.dk);
    b.line(3,3,28,3,cream); b.line(28,3,34,10,cream); b.line(34,10,28,17,cream); b.line(28,17,3,17,cream); b.line(3,3,3,17,cream);
    return b.outline('#151515').done(); },
  scout(){   // easter egg do monitor: a tela vira a carinha do SCOUT (os acessórios ficam em volta da carcaça)
    const b = pixBuf(44, 30);
    b.rect(0, 0, 44, 30, '#e9ebe3');
    b.poly([[0,0],[44,0],[44,9],[0,22]], '#f6f7f1'); b.poly([[44,20],[44,30],[24,30]], '#d6d8cf');   // brilho e sombra da tela
    b.rect(13, 8, 3, 9, '#1d1d1d'); b.rect(28, 8, 3, 9, '#1d1d1d');                                    // olhos em traço
    b.rect(17, 21, 10, 2, '#1d1d1d');                                                                    // boca reta
    return b.done(); },
  duck(){ const b = pixBuf(34, 26), C = {hi:'#fff3a8', lt:'#ffe066', md:'#ffd43b', dk:'#e0a81a', ol:'#7a4f12'};
    b.each((x, y) => { const X = x + .5, Y = y + .5;
      const corpo = ((X - 14)/12)**2 + ((Y - 17)/7)**2 <= 1, cabeca = Math.hypot(X - 22, Y - 8) <= 6, rabo = X >= 2 && X <= 6 && Y >= 9 + (X - 2) && Y <= 16;
      if (X >= 27 && X <= 31 && Y >= 8 && Y <= 11 - Math.max(0, X - 29)) return '#f29a2b';               // bico
      if (!(corpo || cabeca || rabo)) return;
      if (Math.hypot(X - 23.5, Y - 6.5) <= 1.3) return '#1d1d1d';                                           // olho
      return Y > 21 ? C.dk : (cabeca && Math.hypot(X - 20, Y - 5.5) < 2.5) || (corpo && Y < 13) ? C.hi : Y < 16 ? C.lt : C.md; });
    return b.outline(C.ol).done(); },
  cloud(){ const b = pixBuf(36, 22), C = {hi:'#ffffff', lt:'#f3f9ff', md:'#dcecff', dk:'#aacdf2', ol:'#3f72aa'};
    const bolas = [[10, 12, 6.5], [18, 8.5, 8.5], [27, 12, 6.2]];
    b.each((x, y) => { const X = x + .5, Y = y + .5, dentro = bolas.some(([cx, cy, r]) => Math.hypot(X - cx, Y - cy) <= r) || (Y >= 12 && Y <= 19 && X >= 4 && X <= 33);
      if (!dentro) return; const luz = Math.min(...bolas.map(([cx, cy, r]) => Math.hypot(X - (cx - 2), Y - (cy - 2.5))/r));
      return Y > 17 ? C.dk : luz < .45 ? C.hi : luz < .8 ? C.lt : C.md; });
    return b.outline(C.ol).done(); },
  cassette(){ const T = tones('#ff4d6d'), b = pixBuf(34, 24);
    b.rect(1,1,32,22,T.md); b.rect(1,1,32,1,T.lt); b.rect(1,1,1,22,T.lt); b.rect(1,22,32,1,T.dk); b.rect(32,1,1,22,T.dk);
    b.rect(4,3,26,12,'#f3ead7'); b.rect(4,3,26,2,'#ffd23f');
    b.rect(8,7,18,6,'#2a2a2a'); b.rect(14,8,6,4,'#5a3a22');
    [11,22].forEach(x => { b.rect(x - 2, 8, 5, 4, '#6a6a6a'); b.rect(x, 9, 1, 2, '#f4f4f4'); });
    b.poly([[8,23],[10,17],[24,17],[26,23]], T.dk); [12,21].forEach(x => b.rect(x, 19, 2, 2, '#1b1b1b'));
    [[2,2],[31,2],[2,21],[31,21]].forEach(([x, y]) => b.set(x, y, T.dd));
    return b.outline(T.ol).done(); },
  notes(){ const T = tones('#ff4d6d'), b = pixBuf(26, 26);
    NOTE.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === 'K') b.rect(2 + x*2, 2 + y*2, 2, 2, y < 2 ? T.lt : y > 8 ? T.dk : T.md); }));
    b.set(4,17,T.hi); b.set(18,17,T.hi); return b.outline(T.ol).done(); },
  shh(){ return bubble('shh...', '#a78bfa'); },
  gem(){ const T = tones('#ffd23f'), b = pixBuf(30, 26), A = [8,2], Bq = [21,2], C = [28,9], D = [1,9], E = [14.5,24], m1 = [11,9], m2 = [18,9], tp = [14.5,2];
    b.poly([A, tp, m1, D], T.lt); b.poly([tp, Bq, m2, m1], T.hi); b.poly([Bq, C, m2], T.md);
    b.poly([D, m1, E], T.lt); b.poly([m1, m2, E], T.md); b.poly([m2, C, E], T.dk);
    return b.outline(T.ol).done(); },
  mic(){ const T = tones('#b8bcc6'), A = tones('#d4fb69'), b = pixBuf(22, 32), cx = 10.5;
    b.each((x, y) => { const dx = x - cx; if (y < 16 && (Math.hypot(dx, y - 7) <= 6.5 || (y >= 7 && Math.abs(dx) <= 6.5))){
      if (y >= 7 && y % 3 === 0 && Math.abs(dx) < 6) return T.dk; return dx < -3.5 ? T.lt : dx > 3.5 ? T.dk : T.md; } });
    b.set(7,3,T.hi); b.set(6,4,T.hi);
    b.rect(4,16,14,2,A.md);
    b.line(2,11,2,20,A.dk,2); b.line(19,11,19,20,A.dk,2); b.line(2,20,5,23,A.dk,2); b.line(19,20,16,23,A.dk,2); b.line(5,23,16,23,A.dk,2);
    b.rect(10,24,2,5,A.dk); b.rect(5,29,12,2,A.md);
    return b.outline(T.ol).done(); },
  cube(){ return isoCube('#4dd9ff'); },
  dice(){ return isoCube('#f4f4f4', true); },
  torus(){ const T = tones('#ff9a3d'); return sdfPix(34, 26, 14.5, p => [sdTorus(rotX(p, -1.05), .62, .27), T]).outline(T.ol).done(); },
  sphere(){ const T = tones('#ffffff'); T.hi = '#ffffff'; T.lt = '#e2e2e2'; T.md = '#b4b4b4'; T.dk = '#6e6e6e'; T.dd = '#3c3c3c';
    return sdfPix(30, 30, 13.5, p => [Math.hypot(...p) - .95, T]).outline('#1a1a1a').done(); },
  planet(){ const T = tones('#c89bff'), Rg = tones('#ffd8a8');
    return sdfPix(40, 26, 15.5, p => { const s = Math.hypot(...p) - .6, q = rotX(p, -.38), ring = Math.max(Math.abs(q[1]) - .035, Math.abs(Math.hypot(q[0], q[2]) - 1) - .14);
      return s < ring ? [s, T] : [ring, Rg]; }).outline(T.ol).done(); },
  pyramid(){ const T = tones('#ffd23f'), b = pixBuf(32, 28), ap = [16,1], L = [1,21], F = [13,26], R = [30,20];
    b.poly([ap, L, F], T.lt); b.poly([ap, F, R], T.dk); b.line(16,1,13,25,T.hi); b.line(2,21,12,25,T.md);
    return b.outline(T.ol).done(); },
  helix(){ const A = tones('#7dff9a'), Bc = tones('#4dd9ff'), b = pixBuf(24, 34), cx = 11.5, pts = [];
    for (let y = 2; y <= 31; y += .25) pts.push([y, (y - 2)/29*Math.PI*4]);
    const strands = front => pts.forEach(([y, a]) => [0, Math.PI].forEach((o, s) => { const z = Math.cos(a + o); if ((z > 0) !== front) return;
      const t = s ? Bc : A, x = cx + Math.sin(a + o)*8; b.set(x, y, front ? (z > .7 ? t.lt : t.md) : t.dd); b.set(x + 1, y, front ? t.md : t.dd); }));
    strands(false);
    for (let k = 0; k < 10; k++){ const y = 3.5 + k*2.9, a = (y - 2)/29*Math.PI*4; b.line(cx + Math.sin(a)*8, y, cx + Math.sin(a + Math.PI)*8, y, '#5a6e6a'); }
    strands(true);
    return b.outline('#0d1f14').done(); },
  star(){ const T = tones('#ff6fb5'), b = pixBuf(30, 30), c = [15, 16];
    const P = k => { const a = -Math.PI/2 + k*Math.PI/5, r = k % 2 ? 5.8 : 14; return [c[0] + Math.cos(a)*r, c[1] + Math.sin(a)*r]; };
    for (let i = 0; i < 10; i++){ const a = -Math.PI/2 + (i + .5)*Math.PI/5, lam = Math.cos(a + 2.3); b.poly([c, P(i), P(i + 1)], lam > .5 ? T.lt : lam > -.25 ? T.md : T.dk); }
    b.set(14,5,T.hi); b.set(14,6,T.hi); return b.outline(T.ol).done(); },
  galaxy(){ const b = pixBuf(36, 26), cx = 17.5, cy = 12.5; let s = 7; const rr = () => (s = (s*16807) % 2147483647)/2147483647;
    for (let i = 0; i < 900; i++){ const arm = i % 2, k = rr(), r = 1.5 + k*15, a = arm*Math.PI + k*4.2 + (rr() - .5)*.5*(1 - k*.5);
      const col = k < .15 ? '#ffffff' : k < .4 ? '#cfefff' : k < .7 ? '#9ad7ff' : '#4f7dff';
      b.set(cx + Math.cos(a)*r, cy + Math.sin(a)*r*.55, col); }
    b.rect(16,11,4,3,'#ffffff'); b.rect(15,12,6,1,'#fff7d6');
    for (let i = 0; i < 14; i++) b.set(rr()*36, rr()*26, '#7d8fb0');
    return b.done(); },
  wave(){ const T = tones('#5ce1e6'), b = pixBuf(36, 22);
    for (let x = 1; x < 35; x++){ const sn = Math.sin(x*.36), top = Math.round(9 + sn*4 - Math.sin(x*.12)*1.5);
      for (let y = top; y < 20; y++) b.set(x, y, y === top ? T.hi : y < top + 2 ? T.lt : y < 15 ? T.md : T.dk);
      if (sn < -.85) b.set(x, top - 1, '#ffffff'); }
    return b.outline(T.ol).done(); },
  mobius(){ const T = tones('#ffa8e0'), b = pixBuf(38, 22), cx = 18.5, cy = 10.5;
    // fita torcida em forma de ∞: a cor troca de lado no meio do caminho, como na fita de Möbius
    const at = t => { const d = 1 + Math.sin(t)**2; return [cx + 16*Math.cos(t)/d, cy + 16*Math.sin(t)*Math.cos(t)/d]; };
    const pass = (t0, t1) => { for (let t = t0; t < t1; t += .004){ const [x, y] = at(t), [x2, y2] = at(t + .01), side = Math.cos(t/2);
      const nx = -(y2 - y), ny = x2 - x, l = Math.hypot(nx, ny) || 1, wdt = 2.2*Math.abs(side) + .6;
      for (let k = -wdt; k <= wdt; k += .5){ const edge = Math.abs(k) > wdt - .6; b.set(x + nx/l*k, y + ny/l*k, edge ? (side > 0 ? T.hi : T.md) : side > 0 ? (k < 0 ? T.lt : T.md) : (k < 0 ? T.dk : T.dd)); } } };
    pass(Math.PI*.5, Math.PI*1.5); pass(Math.PI*1.5, Math.PI*2.5);
    return b.outline(T.ol).done(); },
};
// qual desenho cada item usa no monitor (as saudações viram balões com o texto em fonte de pixel)
const PIXOF = {'old-phone':'phone', 'p-katamari':'katamari', 'p-date':'heart', 'p-hush':'clock', 'p-hunie2':'bell', 'p-voxstage':'vx', 'p-niko':'cloud', 'p-monster':'sign', 'p-murder':'scout', 'p-duck9':'duck', 'p-legado':'floppy',
  'old-cassette':'cassette', 'old-notes':'notes', 'old-shh':'shh', 'old-gem':'gem', 'old-mic':'mic',
  'geo-cubo':'cube', 'geo-toro':'torus', 'geo-pirâmide':'pyramid', 'geo-hélice dupla':'helix', 'geo-planeta':'planet', 'geo-estrela':'star', 'geo-galáxia':'galaxy',
  'new-esfera':'sphere', 'new-mobius':'mobius', 'new-onda':'wave', 'new-dado':'dice'};
const pixOf = it => PIXOF[it.id] ? PIX[PIXOF[it.id]]() : it.id.startsWith('say-') ? bubble(it.name) : null;

const gridCache = new Map();
function gridOf(it){
  if (!gridCache.has(it.id)) gridCache.set(it.id,
    it.live ? Promise.resolve(it.live(0)) :
    PIXOF[it.id] || it.id.startsWith('say-') ? Promise.resolve(cellsGrid(pixOf(it))) :
    it.art ? Promise.resolve(cellsGrid(artCells(ART[it.art]))) :
    it.img ? imageCells(it.img).then(r => r ? cellsGrid(r) : cellsGrid(artCells(ART.floppy))) :
    ptsOf(it).then(pts => ptsGrid(pts, it)));
  return gridCache.get(it.id);
}

const MONITOR_HTML = `<div class="crt"><div class="glow"></div><div class="bezel">
  <div class="inset"><div class="screen"><canvas class="scr"></canvas><div class="status"></div></div></div>
  <span class="brand"><b>KAUÃ</b>-TRON 95</span><span class="knobs"><i></i><i></i><i class="led"></i></span></div>
  <svg class="scout-extras" viewBox="0 0 124 112" aria-hidden="true">
    <g class="sx-antena"><line x1="15" y1="3" x2="23" y2="27" stroke="#2a2a30" stroke-width="1.6" stroke-linecap="round"/><circle cx="15" cy="3" r="1.6" fill="#2a2a30"/></g>
    <g class="sx-chip"><rect x="26" y="15" width="14" height="11" rx="2" fill="#efe4bf" stroke="#1d1630" stroke-width="1.1"/><rect x="28.2" y="17" width="9.6" height="6.5" rx=".8" fill="#f0b81e"/>
      <path d="M30 23 L31.5 18 M32.6 23 L34.1 18 M35.2 23 L36.7 18" stroke="#6b4c00" stroke-width=".9"/></g>
    <g class="sx-painel"><line x1="86" y1="25" x2="86" y2="13" stroke="#6a6a70" stroke-width="1.8"/>
      <path d="M72 1 L100 1 L98 13 L74 13 Z" fill="#3567c9" stroke="#1d1630" stroke-width="1.1"/>
      <path d="M81 1.5 L80.4 12.6 M90.5 1.5 L91.2 12.6 M73.2 7 L99 7" stroke="#23489a" stroke-width=".8"/>
      <path d="M74.5 2.5 L79 2.5 L78.6 5.6 L74.1 5.6 Z M83 2.5 L88.5 2.5 L88.6 5.6 L82.8 5.6 Z" fill="#7fb0f3"/></g>
    <g class="sx-prato"><line x1="107" y1="38" x2="122" y2="78" stroke="#4a4a52" stroke-width="1.4"/>
      <path d="M110 44 L116 41 M113.5 54 L119.5 51 M117 64 L123 61" stroke="#4a4a52" stroke-width="1.2"/>
      <ellipse cx="113.5" cy="59" rx="4.6" ry="9.5" fill="#8d9099" stroke="#1d1630" stroke-width="1.1"/><ellipse cx="112.6" cy="56" rx="1.8" ry="4.2" fill="#c9ccd4"/></g>
  </svg></div>`;
function monitor(root){
  root.classList.add('bmon'); root.innerHTML = MONITOR_HTML;
  const scr = root.querySelector('.scr'), sx = scr.getContext('2d'), statusEl = root.querySelector('.status'), glowEl = root.querySelector('.glow');
  const NC = GW*GH, cur = new Array(NC).fill(null), tgt = new Array(NC).fill(null), dly = new Float32Array(NC);
  const SCR = '#%&@$?!*+=<>/\\|{}[]01ABCDEFXYZ▓▒░';
  let t0 = 0, animating = false, cell = 8, shown = null;
  const lumCache = {};
  const L = c => lumCache[c] ??= (() => { const n = parseInt(c.slice(1),16); return ((n>>16)*.3 + (n>>8&255)*.59 + (n&255)*.11)/255; })();

  function resize(){
    const r = scr.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2); if (!r.width) return;
    scr.width = r.width*dpr; scr.height = r.height*dpr; sx.setTransform(dpr,0,0,dpr,0,0);
    cell = Math.min(r.width/GW, r.height/GH); draw(performance.now());
  }
  function draw(now){
    const r = scr.getBoundingClientRect(), W = r.width, H = r.height;
    const ox = (W - cell*GW)/2, oy = (H - cell*GH)/2, t = (now - t0)/1000;
    sx.clearRect(0,0,W,H);
    sx.font = `${cell*1.35}px VT323, monospace`; sx.textAlign = 'center'; sx.textBaseline = 'middle';
    let busy = false;
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++){
      const i = y*GW + x, px = ox + x*cell, py = oy + y*cell;
      let c = cur[i], scramble = false;
      if (animating){ const d = dly[i]; if (t < d){ c = cur[i]; busy = true; } else if (t < d + .14){ c = tgt[i] || cur[i]; scramble = !!c; busy = true; } else c = tgt[i]; }
      if (!c){ sx.fillStyle = '#16301c'; sx.fillRect(px + cell*.45, py + cell*.45, Math.max(1, cell*.12), Math.max(1, cell*.12)); continue; }
      sx.shadowColor = c; sx.shadowBlur = cell*.6;
      if (scramble){ sx.fillStyle = c; sx.fillText(SCR[Math.random()*SCR.length|0], px + cell/2, py + cell/2); sx.shadowBlur = 0; continue; }
      sx.fillStyle = c; sx.fillRect(px + .5, py + .5, cell - 1, cell - 1);
      sx.shadowBlur = 0;
      const l = L(c);   // textura de "caractere" ▓ ▒ nas cores mais escuras
      if (l < .55){ sx.fillStyle = 'rgba(0,0,0,.28)'; const q = cell/4; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) if ((a + b) % 2 === (l < .3 ? 0 : (a % 2))) sx.fillRect(px + a*q + .5, py + b*q + .5, q*.6, q*.6); }
    }
    sx.shadowBlur = 0;
    if (animating && !busy){ animating = false; for (let i = 0; i < NC; i++) cur[i] = tgt[i]; }
    if (animating) requestAnimationFrame(draw);
  }
  let typeTimer = 0;
  function typeStatus(text){
    clearInterval(typeTimer); let k = 0; const base = 'C:\\BOLINHAS&gt; ';
    statusEl.innerHTML = base + '<span class="c"></span>';
    typeTimer = setInterval(() => { k++; statusEl.innerHTML = base + text.slice(0, k) + '<span class="c"></span>'; if (k >= text.length) clearInterval(typeTimer); }, 28);
  }
  const api = {};
  let liveTimer = 0;
  api.show = async it => {
    clearInterval(liveTimer);
    shown = it; const grid = await gridOf(it); if (shown !== it) return;
    if (it.live){ const t1 = performance.now() + 900;   // desenho que se mexe: depois da transição, atualiza sozinho
      liveTimer = setInterval(() => { if (shown !== it){ clearInterval(liveTimer); return; } if (animating || performance.now() < t1) return;
        const g = it.live((performance.now() - t1)/1000); for (let i = 0; i < NC; i++) cur[i] = g[i]; draw(performance.now()); }, 90); }
    for (let i = 0; i < NC; i++){ tgt[i] = grid[i]; dly[i] = ((i / GW)|0)*.012 + Math.random()*.12; }
    t0 = performance.now(); const wasIdle = !animating; animating = true;
    glowEl.style.setProperty('--g', it.color + '33');
    typeStatus(it.name.toUpperCase().replace(/[<>&]/g, ''));
    if (wasIdle) requestAnimationFrame(draw);
  };
  api.resize = resize;
  addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(scr); else resize();
  return api;
}

/* ---------- rotação automática ---------- */
// passa pelos itens marcados na ordem escolhida; "hold" segura enquanto o mouse está num projeto
function rotation(getList, onShow, opts = {}){
  let idx = -1, t = 0, held = false, playing = opts.autoplay !== false, cur = null;
  const api = {};
  const wait = () => (opts.speed ? opts.speed() : 3.4) + (opts.extra ? opts.extra() : 1.5);
  api.next = () => { const list = getList(); if (!list.length) return;
    const i = cur ? list.indexOf(cur) : -1; idx = i >= 0 ? (i + 1) % list.length : Math.min(idx + 1, list.length - 1) % list.length;
    api.go(list[idx]); };
  api.go = it => { cur = it; t = 0; const list = getList(); const i = list.indexOf(it); if (i >= 0) idx = i; onShow(it, Math.max(0, list.indexOf(it))); };
  api.hold = v => { held = v; t = 0; };
  api.play = v => { playing = v; t = 0; };
  Object.defineProperty(api, 'cur', {get:() => cur});
  Object.defineProperty(api, 'playing', {get:() => playing});
  t = wait() - (opts.firstDelay ?? 1.6);
  setInterval(() => { if (!playing || held) return; t += .1; if (t > wait()) api.next(); }, 100);
  return api;
}

window.Bolinhas = { N, PROJETOS, LEAVES, ITEMS, byId, CATS, DEF, STYLES, VIEWS, KEY,
  loadConfig, saveConfig, defaults, rotationList, particles, monitor, rotation, ptsOf, gridOf, fromDrawing, FESTA, GW, GH };

// as fontes do japonês e do chinês só entram se alguém usar essas saudações
const cjkReady = document.fonts ? Promise.all([document.fonts.load('800 170px "Noto Sans JP"', 'こんにちは'), document.fonts.load('800 170px "Noto Sans SC"', '你好')]).catch(() => {}) : Promise.resolve();
Bolinhas.ready = (document.fonts ? Promise.all([document.fonts.ready, cjkReady]) : Promise.resolve()).then(() => {});
})();

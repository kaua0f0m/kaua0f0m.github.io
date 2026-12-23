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
    { key:'murder', name:'Murder by Numbers', ai:'Claude Code', desc:'Resolva assassinatos com picross, ao lado de um robô sem memória', tags:['Python'], color:'#ff3d8b', shape:'picross', fixo:true,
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
    { key:'yooka', name:'Yooka-Laylee and the Impossible Lair', ai:'Claude Code', desc:'Plataforma 2D em que o covil final pode ser tentado desde o começo', tags:['Python'], color:'#3d6fe8', shape:'yooka', img:'yooka-laylee/tonico.png',
      url:'yooka-laylee.html' },
    { key:'out310', name:'3 out of 10', ai:'Claude Code', desc:'O pior estúdio de games do mundo tenta, mais uma vez, passar da nota 3', tags:['Python'], color:'#ffd200', shape:'pylon310', img:'3-out-of-10/pylon.png',
      url:'3-out-of-10.html' },
    { key:'garbanzo', name:'Garbanzo Quest', ai:'Claude Code', desc:'O inverno chegou no verão e não foi mais embora', tags:['Python'], color:'#f8c53a', shape:'garbanzo', img:'garbanzo-quest/bolinhas.png',
      url:'garbanzo-quest.html' },
    { key:'jumphobia', name:'Jumphobia: Homeward Bound', ai:'Claude Code', desc:'Pule, mude de direção no ar e não encoste nas serras', tags:['Python', 'C#'], color:'#4ee6ff', shape:'jumphobia', img:'jumphobia/bolinhas.png',
      url:'jumphobia.html' },
    { key:'wendy', name:'WendyQuest', ai:'Claude Code', desc:'RPG de turno contra um vilão que quer deixar o mundo sem sabor', tags:['Python'], color:'#e2203b', shape:'wendy', img:'wendy-quest/bolinhas.png',
      url:'wendy-quest.html' },
    { key:'sleepy', name:'Mr. Sleepy Man', ai:'Claude Code', desc:'Acordaram o homem na hora errada, e a cidade é que paga', tags:['Python', 'C#'], color:'#9568ea', shape:'sleepy', img:'sleepy-man/bolinhas.png',
      url:'sleepy-man.html' },
    { key:'nemo', name:'Little Nemo', ai:'Claude Code', desc:'Volte à Terra dos Sonhos antes que o Esquecimento engula tudo', tags:['Python'], color:'#ecdc8a', shape:'nemo', img:'little-nemo/bolinhas.png',
      url:'little-nemo.html' },
  { key:'rubato', name:'RUBATO', ai:'Claude Code', desc:'Um sapo que rola feito bola de bilhar atrás dos planetas', tags:['Python'], color:'#19bd90', shape:'rubato', img:'rubato/bolinhas.png', url:'rubato.html' },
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
  'yooka-laylee/tonico.png':'data:image/png;base64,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',
  'dadish/rabanete.png':'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJgAAACoCAYAAAAcuCeMAAACFUlEQVR42u3dsU1DMRSG0d+IjoYh6BCzMAsNYgREk1mYBdExBA212YAnYR559j2njxSSj2vpykkSAAAAAFhfO8Bz6Ad/Dbr36Pcu/I8hMAQGAkNgCAwExjFcHv0JXr2chh7/9fiQPfdc//D8TDAQGAJDYCAwBIbAIOvvwbLzHm1rDzW65zLBQGAIDASGwBAYCIz4XGTOfx9rb39w38vnIkFgCAyBgcAQGAKD2INt+bx/OvQbcP36vPR7bIIhMAQGAkNgCAwERurswfrKe6zMv0drJhiOSBAYAkNgIDAERuzBYs8VezITDEckAgOBITAQGAIj9mDZ2IPZc2X2PZk9GI5IBAYCQ2AgMARGivxeZPcyldZH9mQmGI5IBAYCQ2AIDARG5rkP1lf+HvrZ76vt/feN3hczwXBEIjAQGAJDYCAwMs99MH7w9v4x9Pi72xsTDASGwBAYCAyBgcCI+2Bk6u8PM8FwRCIwEBgCQ2AgMLLIHix+DzJ+T9IEwxGJwEBgCAyBgcDICp+LbL5HP3alJhiOSAQGAkNgIDAERuruOOK+WKrf9zLBcEQiMBAYAkNgIDBSZw+Wc94X633t62ittakbMMFwRCIwEBgCQ2AgMFJnD5bKe7TZ91gmGI5IBAYCQ2AgMARG6nw/WCbf1XV7LBMMgYHAEBgCA4EhMOI+2Pq619AEQ2AgMASGwEBgCAwAAAAAoIBv7FNIV444XcwAAAAASUVORK5CYII=',
  'jackbox/jbg-icone-bolinhas.png':'data:image/png;base64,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',
  'jackbox/jbg-icone-amarelo.png':'data:image/png;base64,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',
  'kindergarten/maca.png':'data:image/png;base64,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',
  'goodbye-volcano-high/orbita.png':'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAAC8CAYAAAAuPKG9AAAHBUlEQVR42u2dQbIkNwhEC0L3v6Cv4gi89Wbm/+5SqUjysXI4xh61KhMSSUDUv/9cGOZqiy1oYfW/fw62AwJMBXn8AfTXL/49xIAAMl78zp+5+99CFAjwKsg7rxFyQICxwP/kd0AECGAFfIgAAWzB/ulvDggA6E9aNFuT1ZHsAviPgPjt/1c9dHQLAQC/hHeMjb93NAkWwB8F/L+td+cdREAAQH+JEmFXVBixLwvwW56AxKb9kpdHORT4gP+73x9ux8cLuQP4N+QMskenC7mDbU6epfKDZQZ+QH8ueZbIDxbAxx6MCu1JkAZJLuA/c4q0+1ACAmzQ+oC/z6lRIYHOgB/Q95VF7SRRDpM8gL+/LCoIQKILCZBASB5zSdTiviCFwR+An2gwkQCF17d/X2RLAMDvGQ1euytYgJ+C9IMkqG7HpCkC/jAAf/tb00N5QbkRwK0dSZnvSSsSJLKnLdkhwXACOIH/W2kDCYYSwEnz14VEvPOdaxoBnDS/Y7tFqZLURPZISShXSVQT7gHcNP/F/UH/jtZJGGyR7Kr+vfIYyEZJL16fnOM6nRQvwD8OaDWkn2mdeDKxkD0W3lWxcdUREiQD2+yOM/ktDZJgwP/9pVEYkSCUn0NPkQwdgbC753+4SqGF9NkK/DhMqNg8hDuEawnaEEDV8z/ZdOvOB4yD5CtREny97uTI81jHuaCDW7/oneaJbx1utxgi0yfrMkmKl6nuf3OewE8JbDRqY6h4YhfMCNNouPUmsJT7eW5NiJMjT4blDTgW/nqtaZb4Uo/gQYI2SXCIJbuuxTjxQY2uQrSvDjlA4PVtBuNdrnOCKcLwbWU4IhdIvD8mToJba8zBRSFFe3ULEoTblEg0PyTY9j3TUFoAfq89q9MRIND89O1RIWkagQzNP58Er+cAXb0/wPeOwHWCAEgfooDct8gBQCuSXpLibyVaGm8IRj4w8h4A8JMP/HpNySZjw/KBeCoCFN4fm/b9E++POTubFD1jB/wkxFuImQM9P/KHSPBr/CTeFnO2xAthzpI1BwEO8EOCowTolPwCfpwQEggjCny6jkUCLAUCBQ8bQgXzQQTQ8oCMNtr8VCMH6H/CP0YOcPlMj1dpTxgKjmAN8J5h6u2LEzAiAFIHG08AAMX+PJYIEwEgARFAeFMDIMolxxIEAPwYOQAhlz2ZngfkjTDKB++5F3yXDyNA3dCPxetPAKe8ZwkAMHIASIBBAAziQwDAcI04ih01y5cIgGEQAMMgAIZ8hAAYBgEw3kk1IwCbjtkSAPBjSCDXwmpMmwB3B0jj/bEREQAgz3AAfMcbEijYbEDntF/5h8UFHx0SuCfB0fxjkwhjt7HCRdisKEAUMrsJJgoA/vEECEEgxuC/DwIQBdoQF+DfxEcS3mXXDfhpjGVLgiAyX1bzAZRmTz31pimGyI5Wo3XXYNAh7bAficg9AGZ9NJ30w8Scp0cSATDnWW63CVCNPAhRAM9vXxQPCbDtBKDgAxvrfFTbo0MCbMtsiTS7hMFIfsfkAEQBHM7tNaXhVTyGk7KoCIMEntKnnAgQkADPf2ddDjPCIAH7ui0CBN4Ga3zq8/G6pswIQwrh+VskwUUkAPxKKiGNkq8iEuCEdhBAXW5Agmf2LRS/aw5kOn1y9gNLGfzxVA7QHWTUDiB7XrsIY1I5Sa/EGtPcO5EY39uXUI9OaSAzgmiw3aOGQIv86BABIMFM8I/JS5JkDRKI/vbqkgQr3QvERv3rpvdH3rY7DsqOB4DhAPyY+BgvTc+D40MiOMudmCzVkiEWViSo4eCPt9uj/62bdDWuJ6gvN39yn37F0VRX9/kA6iT4E7gC0Gs+x0iKU7YkeuqdshUeEJbSWyDl47JvwfD2qVHdAL9tCeZ68QfF0JFMxUtOnQOUpE73V9Fg2gVQDAF/dB+S95MXLSFwhfCx6MQCoZjSGa4oAmGtb7VeST7AaBkRPMzrkQRPkkLdpVFQfN/zFGgyCZ5+ch08yZ4xKd6BBIBZqBgnaWOIOVeiJb08MecyzKShLeZcg5wkRZhzvpQUqmPO7RaTQnXMufVKit2qQgLAbz8lEhIA/rEECEhAn1H3CBDkBXZPG4JB2UQDwA8BIAHghwCQQFvrS/UZTfp5Yi+0WozpI5Lo5wn4JSrocvD7EKIBbdWvrn2BTvbsKYpRXu86d0GAHo2rCiIA/CkEuFOQXpDgMfAHc4I13o6TH+zPoeScyrrmFVDUTRIEnt6n2H9dc6uIagMQAuDP7nKxLo9yuhrcxfoN4I/Zk8kE2NHqfGJEKPoa+RFghzQ61rC1ccHQuGjoRICdROiSUBed7CDArg9bBwAaAqWgVqdgzgQ4FRmU7h7sjoAT3AOCoWOgiAAPkKAgOASAGDpzjzEkkKV8APwQgCiF/Wz/ARIX4LqhSFImAAAAAElFTkSuQmCC',
  '3-out-of-10/pylon.png':'data:image/png;base64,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',
  'garbanzo-quest/bolinhas.png':'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFoAAABZCAYAAAC+PDOsAAADiElEQVR4nO2db27jIBDFjdeeG/RT79jD9I77aW9AUnXlqqxcL7YBD8ObwU+K2iRVQn9+Hv4N4Aalmqdfn3vvPZ4fbgATXIHOIAb5x3P3PZonOPgOEag/gFiqNfwW0F1LuL4C0BzoksCdtGt9I7h7wKVgu9qAkcC2hP1/rdEJYGk5bsgaAZOAq8feIS9ayp3SpGwOWjNkKV0GfUNOk7MKmVYdlNQy1ozVbDEaSbTpgse65NIaLboZsVI06WhEjRbd7DdlyylrLVe3D16VhGaEO3QIyayjr94NNE/R8FHa/LtBZ4ae5QKUwIYKHTRP/x6oKq0sYUATYCeDEzYMaG3KhX2DLlTuHTeB1fTD+jmiSid2YUAjw+WYOYcCjSiu1IQbtFCyzQ1aKLHmBj3IZC51DZoEU8O6BE2acu/QB//RsknNO5oauLcr0AQC2CRoahwezIMmMPeaA00KAKsFTcDhwQRoUuRelaBJOWB40GQEMDRoKoRcO2s/ptQyQoIuBff253f09feX12qzN6l5HpCg/TeUxdl78LTJ1Cz4+8vrj5/hd4TBL0hHp7h5ARh7P4ANcb4m5JylGLCg97R2a0wBbG0X5653URk6fMNQEHIDVed1HCXUrF9vmYlkMq/DCzq39mYqxaFjKUTLjE//eJ7G69zPWz+4O0AqY7SUOBcOqV5n6Jldvf3s5Y4NsK8Ch47RVyrNSj3Vz73YvXchwt86rW6WUnD19rU1xCMeoSmo3tEttHX4kenCCq9s0D25+Uw5HLIqwx4he6Y6IBl0j5A5NXJDRl621tLVIzdky66nC4tNJ66dF61DXrQ000o7LtPRxoCpV89iuODSj3b0XnhIcajETIYFjVdaE+FqtR7Jk1TO/7qeIBg17FSLCvsI+JZPkQ17ce+RqcLz1A1UXGnoiGUTWezUENOdWxw6rAHlmoTdU18xoGHuNetUltbWBwlsL6SPCqMkTTFqdWHNDbJq7Ob49W3fsFn25g+fhVZZUoKZapb5cJLx7PSevQoDpZlHkcot5tSz+T6Osrha51G1Or2CEloOqUYQa95d+ZJ1z8lnDE5dFXezjOvwM6ha8CE0dpJaj+QefKYGtAaZ2I5NUrmtI/jt2FCbe9JdcrHx5Dmhpm8xxh0rV43FpN2GjqOKTc12bC1WsJZK6g6qcsyexnhcW6zDpDdkQUdv493t7kZnzg4nsjqz/heb3W/NdvVzggAAAABJRU5ErkJggg==',
  'jumphobia/bolinhas.png':'data:image/png;base64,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',
  'wendy-quest/bolinhas.png':'data:image/png;base64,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',
  'sleepy-man/bolinhas.png':'data:image/png;base64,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',
  'rubato/bolinhas.png':'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABsCAYAAAD9qTV7AAAEVklEQVR4nO2dTUhVQRiG54i4EGzR1RAsWtmPJISG+LfJH6xFWREJQhC1Sq5hFEQbETcRBUmKrZIgCIywbFNhutKMSAkMtVxJCpLaIsGFC239fTdmGN4z90K9z26YnzPn5Tsv38ycc29k0kyi8PROyPHXV15HJo1kpfNi/yIUEIQCgkShPa7rVpuoT3Y0mZD09bwT5a67/UE9khEIQgFBKCBIFLfnvXv5WNSXV+Z7eVb79ROi3PvgLeShUx/XRLnp7JVYPZERCEIBQSggSJRuz4uiyOpx2gN3dnas/TUuz4zbExmBIBQQhAKCZPt2yCrt8Grfp/I87WmaZIe93tUfvp+V1379Y53NfwgFBKGAoT1Q532X2o6L+vJKvzzPN4/TeeHnyVVRPlZVAOWF+n4GZuT9uvJCRiAIBQShgCDOdV9B45jwhDfdpda1b6Q8TnvWtaFfJiQPz+22eqT2xKrKclE+2TkjyqsjdfTAkPARBqGAIJEr77v8aFjUtxSuWT2tpvqA9YKNDX4TnJv3a7+0ZK+f+PDd6pmDK9LTB642G1teyAgEoYAgFDDd+4ET2dIjaqrzrR6jedK/bEJSfLTIWq89esJbAQkjEIQCglBAkGyd9x28eE802LtXdhh8Lj1u4Yufp23P9JiQLBj7mY2er/bMlgvSI7Ue354aoRcjEIQCglBAEGcW5Ot52w6P2zhXbK3PG1oA+/d4nQPr+xm09v7LeJ7tiYICglDA0B7o63kbyqMW2+R+muZIw31rf5dHfn1/UzaQn6WY/f3DVo90eaJrbc0IBKGAIBQwbg/09bycZ3WywYsf0IQS5/dZ67cceaILPd+tVj9P1DACQSggCAUMfS7sIkd7oGJ88pUo5zZ3W9uX/Zy21k/vKbPWbw53inJt1Rlr+63WMeMDz4Vjho8wCAUM/X6g9kTXWjXhyOMyzbojT9Vrbb4jHRg+wiAUEAR8M8TAnufypLivr9uj12cEglBAEAqYbg9EPWSuaEqUc9vsa2MXeu17eFl+9+F7P777jYxAEAoIQgFDe6Be+yYcnqZJ3f+znxP7osdfdHikptZID0xZ68ufH0yBEQhCAUEoYNwemLL/5zlgruPMI93o+bg80aUHz0Riho8wCAUM/rsxgc84Nj09KbTn+q6NGYEgFBCEAmb6TGR0RJZPNYfN01DP0/M1VdBwjEAUPsIgFDDTHpgskWcQ9crDfD0r7rxOe6qer97f9IURCEIBQShgpj3QmWeNSA+qb4zX87THpVxfU2JihREIQgFBKGBoD9Tvvuj9soTeL+yegjwyNK79TX2/eY7xGIEgFBCEAsbtgfrcM8fc8Pp2LqnWmn2zdk8MDbr25XcigeEjDEIBQ+eB+tuxccf7gKOzsnx7fpfJJH1Gzrd+0j7/iiE533XH+IxAEAoIQgFD/2bCp/bf1rVsvdrfc+3HaU9E/99Xz/fOITlfjWu+ur6i1z5fRiAIBQShgAbjDzPlWXy2h8xsAAAAAElFTkSuQmCC',
  'little-nemo/bolinhas.png':'data:image/png;base64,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',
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
  yooka: n => fromImage('yooka-laylee/tonico.png', n).then(p => p || sphere(n)),   // o frasco de tônico do menu de tônicos do Impossible Lair
  pylon310: n => fromImage('3-out-of-10/pylon.png', n).then(p => p || sphere(n)),
  garbanzo: n => fromImage('garbanzo-quest/bolinhas.png', n).then(p => p || sphere(n)),   // o Garbanzo da introdução do jogo
  jumphobia: n => fromImage('jumphobia/bolinhas.png', n).then(p => p || sphere(n)),   // o ícone do robô do Jumphobia   // a cabeça do Pylon da tela de carregamento do 3 out of 10
  wendy: n => fromImage('wendy-quest/bolinhas.png', n).then(p => p || sphere(n)),   // a Wendy da tela de título
  sleepy: n => fromImage('sleepy-man/bolinhas.png', n).then(p => p || sphere(n)),   // a cabeça do Sleepy, de touca
  nemo: n => fromImage('little-nemo/bolinhas.png', n).then(p => p || sphere(n)),   // o ícone da cabeça do Nemo
  rubato: n => fromImage('rubato/bolinhas.png', n).then(p => p || sphere(n)),   // o sapo de boné do RUBATO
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
const DEEP = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADYAAAAuCAYAAABjwOorAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAABG9SURBVGhD3ZlrkF3XVed/e+9z9nnc2/f2W/20JD9kRRJRxsGOY4eQpxOwgQoJpICaAZJ5pAYoIDCFGV5m/GGYqqFmgKJmSDGuJMUAmQHK5ZByQcCJHWzHiRNb2LIiWVZHanWrdVvdfW/3vee5H3y4kizJNjAfR/+qU/vu3Xufs9dZa//X/6wWi4uLnusQ8tqB6wUSQAhx1eD10JcA3l8djddD//oOxesR161hYmFhwQsh8N5fdQgv9a9s52cE1WCbMGjibIBSAhU4lPI4UxPWMa9sW7QH4x1aKP7repPYw69P9DmvHPbiM17v/otzBb6uESLGGQFegPCAxbkSGY2x2nFvuP7K/Yv/lzz21kM1R762RjOBnW1IE2i0IE0lWeE4EE7xJreLfasltlaELmDcBAil6IaWHVfyUuL46zDnXPDax9669xydVUN7BDprr44LoMjgTYdneHEpvHLJG+INDbvyDaSxwPQ7VHlJuw2m9gwGEGqIIhAaBlYyY1Pe4WfZX6QsZBGNKgDASjBKEIYKV5WIMOC8yXkyzXkk7aPwtMIuVZpTlxYJOBNgjAcx7IsSpAzZGsSMz4wxyN1raP5KqHa7/cC1g1yTG5qJp9zZ5PwmxIlExw3SpkYEnrJ27JRQhp68qEhQUFe0Qk3oHUVoqCKP1Y6degcvLUU1QGKYrCy3BDETiWdTdDibeaoKPJrSKCwKi8N7TxRA57yjPVIRxg1q+4/Tw2vO2KV23ghujjWn+8t8q28R2pBVQw+NjqZY45EywBiHlxXL52qaCcwaePNYwAk5zaK1pN7h8bysAiSSW6oSISWFgJYOuT0SHMvO87eZ4eU+YOCmm8cpB4YoCsmKHlEo6G/XRAEYC2UR0BoN8eHka/Z9qX3dUFysA36526CYS3ho6yhP9TPCJlQelIRIxwBIBf1BQdKAfQehoWEigFndZnNjks62QYcCBCgB0guscXgEpYcogMO7PF51ORv06KAYbMccf2FA3ocwkDTihJ3+AGshDMEaGGQwOa5weu7arV/GVR5LvOD92QgfyJs0XElvrsmntk7yZHaeaBSEAltHlGWN845iALIBgYJTr/wgo8kFGlGA2+kiwxCEAW0AD06CU5BbUAoCP9yligDIQsFAjLG9PsFbDvwxJhtO8R4a6ZBBVAi2Vgwyy+RUAxeMv8ZTr+uxHxm0uKeexFUlocvpzbb4g+5JnszOEY9BGIfkWc2gD3O74Tce+AhZfZpAHucjPzBHO70AviTLd2g2I7xwFIDHowCNgMohVACqTd/30KXFOodMY/IqJQkP8un/9TjK3oBiL7/73x7nzGkINKhQYmvBILNM7RrBytErnXQVxMLCggdoOsmDvVnGfIC0hqCueG5e8X87L/CSK5EajBuGg1dw7/fD7/z+fRh3jokRD6yT9VdxWJIUrAUpQKoUnED4HLxDOLAIjNJYKRFOooQn9BXOKISYRkbj1JVFyEV+/mce5ZGHoXRQ15pIB2T9jInRhEpMXGsPXCS+yx67Lxvhh7IxnHAMZMmfxF2eTmpu7J/j6z3DxGRCnudYC5/78+/h9rdnIE+QRpbuVodWM6Eoc2oHQQA6BK1AiSagQOTg6uGTAw0qwBrPoCiwuaPswUgEUksMgpHpJsa1OXd2lJeOjvGhDz+OkBBp6PbgpgVBKRauMelVSO89qRf8UN7ACcOSHvDr7Qv8XVxhvWezESNbGsIxLuxAKeDGW1OCsEu/d47BRo7Zkay+kpNtgMjA7oAbgKjBGwPO4V2I8zEODVZAaVF5SZQ54hLaAZgctjuO/oZl9WSPnU6XmekBN91oSAKQdnieR5ohqATvPf6isr/0+1JfCiG4xUUgDMvBDr+fdtmUFw+gEGyKMean54mLjAQYj2CwdRKtLE89AS88v8OJlxwvn4DeBgibEMqUupBkmcZYTe0UxmssMdYm1GWAGThcJtBWkciIJJ1i5TQcfQHOnIJjL8LTT26DzMiKU5QFuArmpzULC7OUbuLyHrkUflf2b1hY8J/sphzXNV9Ia4ZK7GpMJwG3hwWH3z7H/rdt8+4P3QjRBs8+/03OnvXs23czylcksWBqaoILG2ukzZC86LKwbze4jLIqL95Nohyo2rOxdoFYhWxtFnTOVczP7qWXdxE6wqKxOmfvwRhTt3nsLwVPPB7w6F8vkZsG7jVJ6mqIxcVFP2a57KVLuESbALOhZ0/3LLe9J+W77pujW59hebPCKrjr7u/jK195mrWVC9TlkMGzAtqj0BiBxiiEEQSXJJ4H6QALO1uwvgbvuHOC+akDfOmxv2Oz5wlTKAEj4aY3w8JCi6C8ic88dIYnvhoghYAgeMP9ciUr/mO4a65Bwx7n+A5ELVg6A+sb8OnP/BQf+bFP8CMf/gG++OgpAg2mgO0S2g3IS2iPw9wcCDf8RnJumJtOLEFdQxzDU0/8LvsPfDffuecwy+eG2rNTQTMFHw3X7J6FsQQSYP1sk83ojakeQDx+94e9tzVFsYWiRnqP8g6tJEVgOFV22HXbGB+8/w7YHVLVgs/98dP81Cee42Mf/1H+42/+Jsury/yrH/0oL59cZ2E6RuLJ8hILfPL+G/jYx95DO6mQGJxvYt0oTzx9in/ziYfZWIeP/8sf5rd+47/zraMn+Hf//l/z8qmTTE43cGLAVh9aY/CNZ3+WduzR3VEeevAR9CnJRKaJjSV0IFB4Xv3SUQ/u2vfAglbcMtpg3BsmlGRvs8ViEDMlPc0oR02sM3FHTha9TKK7nD21xsN/sc2LL75MOjfDBz/0YY6fWOGFF/4elEaImEA1GFQZ93yox+G3bRPFR/HhMdBLqLTD4u42X3rsBMsn4ZlvHOWu99zHu7/3XaxuFnzz+efxfsiogx1PpOAXfnmcRnwS2VmnOnKM+Y7kO9Qkc04wJzSzoWYmDNkVhswFIeq7VrceqMqckUZEpAO8DMBBlZXIUUl6MGb0rZLxt5QUwRkaqaHdHGffzfv4yy+e4qkjf4NOI37tV36F6YkRHv7zL2BNTp1lvPtdcP+v3kWoT5JEJVoZnDJUZUagBTfMj/LoIxcIFDz+zJfRjZT/8PM/zb59c/zJH/0pW7nnzfvhoc/ey+ItKyjzCsJ60i3LWD1BsV6jRUQoAjxD2eUvXrKRNuj1eqysrGILQ0slKCfJXUm3sU15YEB1aw8mSrQusWwwe1PGR34i5S8efS+tFI4d+TzN4CwHD0QcuBUO7YN774HffvD7mMSy9kLGiW/WvPJSk289l/D1p7ZYXVnmrXfM8f7vhd17oN89zfGjn8OY59lzQ59bD8DHfhIe+tN3cfjOHZw4T0EBrQFyj0HcULOTdCldQRjoa48Y4msLt/m11RWiKGL33AKL0xM4X9Mtumzv3mD7PevIQ13ueOcctVmjdg6lI7zcRW32UFSHEG6ObHNA0e+T6BrcBo1oh/HxmAd+9WE++1mYnIO0Cf1tWF6Dn7sffvH+uzm33MDWU1SVJtIjCKEYaSqEXMcF54gb55DhJlXdIcAT2TYnH9sgOTZP9lVFcqbNQrybvMrxwuEuEqO8ac9uFvfcwvlcsbzpyIzA4VEIbGUIwwDnYHN1E2nU8G2oEi8uIORxkvCv0PZ/k9Z/xkzyN4w3vsjExNcI2kegOUCksJ1Ddx26a5BvgtuBQReErWiNHmdu/huMjnyZKPwCjeTz6OgRosbjxPGzCHkKyQY69NTWsJVvIEagUBkD20dpRVleypGvQkopmZmZZXZ6kX6WIQKBCgRBGKGDAB164gCUc2BByGEM4zNCsYl2pwjMMRrJy6TJcaJkiTA5x8h4RSV7rHWHAjYvYburyPshjfSijlQVUiwj+BYuX0Lkr2AHJ9m5cIJQnCUUm0gGQIFzBufAuiH9i38iSQ21YiTYPaUZjQoUBUJ6JAohJKHcIVAgRQXCDA/pRSgHQSlxGZBA3XC4JMbHKTkOLeDf/szdfOrTH2ByTtEvLVOLnt/+vfv48Z+8k2y7QxwM582OwUw7YFerxbhuYHohgWsgDeBevYI6ICoUUZ0SmRjpX79EIHUU4ExBohzzU6MIU+Nqi/UGYTzxoEU8AGU1XHET6cEZg8ktWJABEIHUBhnUWJuxwzIHDgnuuW+KWw95mmOw7zsM77vvBmbnBVFSDxWJADQwqiEJsLbClBXeiWHp0wqkUQRVTFi0Ccs2cdkkMDGCEHspiq6AuHDX93hXOyKfILE4SlA1PrRspZucHV0lW9xk/E4YuRla09BoQxpBYEPMNvR7NaN7EggMeVUj9fAFVzVEoca5BbqrN1JmKXGSMT5VEMVreM5SuQItQVTgSpAStraGX8vxSIiOQ6rCUmeK1ZMZ28vQ+SosdnaRro0Rl+NEroHyDumvIA+EQ8hXzZVCAA7nS7QJGM8XCDstgjwgsKAlpFqR9SEva4xziDDg6HM5W2uKRLcIfEhCQhJATEXIedqjK0xMLjPSXkEGa2z2ztEvDFoGWCdBz9ArYk6eAZWCCcBLg/MCHY5gc0lTjpGUUyRZjNqISOsGUoaXjbkSw9iSniqoKZWjVkOrlYOoUjQyQSuPifoxYalJRYMgbBFo2O5D7i3tuZt46htw+zsKfuHntnnpSBNXzVP1Rsi2UvrnPb4eoIIM5ys2tzIEE+SDCbL8Bo4fa/JLn1zjbXcUfOlxCNO9FDXkpaesDFVZI9DD49CPaVUTjGVjtIoW2gxrl9dCbNz1fu+FxF5kBYlB+YrQG5wwVIFjc+QCnV2nGXkrjB6Ckd0QTQ6VfGcJTpyAd37wXn7841/g0c/D3Azc9i+gvzMUunkOSQt0DEUF3e7wC1tKWFyE4y/B8rfhfe+F//GH7+KZr32ZXdMwPwtaCVSdsLFU0Tli6D6rmN3aze71ORrFCJk21GoYhtJz2Xuie/c93gPO+2GCkw7lHJGrUd5hBWRRwXmxQnobmMPr7LozQk6W6DBm9bmClbPwpu8+jE/28j9/7zH+y3/ehnBI8SoAZ4cEIeVQ5Rs7VPhCgtbga3jwP03z0Y/ejZSneObJI+y7GQ7tT9nuZNhuxLefLem/JGktTTO2NcNYtYvQBjhZDEMWiRfXGCa9A2fx0lFLEFgiA+qiF610iJbmlDvK+sI6b/nhNmNvn4JyB7ZjaM/xxSefZnLxZm65+QMcee48gZ4gKwUqbOCsBxyBFHgMztQ4b5HSEuoAazfYvz/lzNLTrJ05yTvvnGckAaIUKo0/lvHYHy3R6kyy0F+kXYxjS430IEQGwmKFwiOvNkw5R2SKYbksGP4xtKCcgouTDWCbA1bUMRpvsvTHMjYCmL4FJvbOcHJti1I49t44w+T4GI10gqL06DDGOocXBqnAe4uxFu8NQnp0qDE2Y+n0MTorGUENh26cZuXFDgxgKpkmW5JsPQ3j2Ryjto22EdaCp0aKAQCO6LJh364rRPfu93nlIDIFCEehJFYqlAPp5TDDe4kXEhEYNvKzqOmKpfo03SbM3Anp7halUGT0qITj0GFFa7RNWeaEOsB5gxcOKUE6i7EGAzgpCSKNLSVPPJbR1jCfasRGyCvPDMjOga5hwjTZy0HiQQtfWnAeEYCQbvjfCsATgZfkOO5dPT00THpQfpjaL9f6veRKFvXeIj2ERlPLin7QZ6fZY3u8S3+kh2/V2BHYd/soPdclbMGNB0aAPs55HIIYCfUwodNOsVLxyvIOdgDmfMjS12vSLkwUYwTrIWmZoo0mNDG6ahLY6LKU8t4hhMTLi1Wai+LhE+srfKXIhoYBSH9xgrh64qUxi0HZkKhOEUJhtaMf9OnqC/T1BQrVIZmTtPe3WTEbJIuweDDEyXrIuB4iIKmHtsk27JTwzFNQr8OtzWk6z2+jO5opO8Vo3SaqNcqDdBLh5bA+eQkX93el4vid7gU+tbMFgDh757uHhr1ufWqIYe1leAcJCIah4FxF5Uu8L1CiwrdqNtIeZ4Me9TxMH4RKQwUoC6EYrjd2mITrHjzxf8CtwFtGNfsnD9KoG9heTSJjJAYrKxCO0IYI/8aGfTkf8Eub51+t3f9zijn/P0JeWUm9nlp5ZSX1emqv8til63ro/wOycK9TuVJczQAAAABJRU5ErkJggg==';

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
const SUBS = {jackbox:'ícone da Jackbox Games', phone:'celular com o 8', proibido:'placa de proibido música', picross:'picross com o rosto do SCOUT', katamari:'bola com tralhas', heart:'coração', clock:'relógio', bell:'sino', cloud:'nuvem', duck:'patinho', apple:'maçã do Kindergarten', orbita:'órbita do menu de afinidade do jogo', rabanete:'o Dadish, sprite do jogo', yooka:'frasco de tônico do jogo', pylon310:'cabeça do Pylon, da tela de carregamento do jogo', garbanzo:'o Garbanzo da introdução do jogo', jumphobia:'ícone do robô do jogo', wendy:'a Wendy da tela de título', sleepy:'a cabeça do Sleepy', nemo:'a cabeça do Nemo', rubato:'o sapo do RUBATO', golf:'bandeira e bolinha de golfe', sign:'placa de seta', chat:'janela de bate-papo', vx:'logo VX com o pontinho', floppy:'disquete', gear:'engrenagem'};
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
// rotação: só os jogos (traduções & mods, na ordem da lista, e as traduções legado); jogo novo entra sozinho
const DEF = [...PROJETOS[0].items.map(p => 'p-' + p.key), 'p-legado'].filter(id => byId[id]);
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

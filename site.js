/* ==========================================================
   CONFIGURAÇÃO: troque aqui pelos arquivos oficiais
   Aceita caminho de arquivo ("img/logo.png") ou data URL.
   Enquanto estiver vazio, o site usa ilustrações próprias.
   ========================================================== */
const ASSETS = {
  logo: 'img/logo-esab-amarelo.webp',                 // logo ESAB, versão amarela com fundo transparente
  bantam: 'img/bantam-3-2.webp',             // Bantam 3.2 (foto do produto)
  bantamIntro: 'img/bantam-3-2-abertura.webp',  // corpo da Bantam usado na animação de abertura
  lata: 'img/eletrodos-ok-lata.webp',                 // eletrodos OK (lata ESAB)
  rogue: 'img/rogue-lhn-240i.webp',
  smash277: 'img/smashweld-277x.webp',
  smash455: 'img/smashweld-455.webp',
  kit: 'img/kit-handyarc-swarm.webp',
  swarm: 'img/mascara-swarm.webp',
  fundos: ['img/fundo-1.jpg','img/fundo-2.jpg','img/fundo-3.jpg'],  // imagens que trocam ao rolar: solda, fábrica, navio (troque pelas fotos oficiais)
  assistente: '',                   // ícone oficial do assistente virtual (Esabinho), quando a ESAB fornecer
  eletrodoIntro: ''                 // foto de um eletrodo avulso para a animação (opcional)
};
/* posição das duas tomadas na foto da Bantam da animação (fração da largura e da altura) */
const TOMADAS_INTRO = { pos:[0.112,0.811], neg:[0.224,0.860] };

/* Vídeos do canal da ESAB: cole o ID do YouTube (o código depois de "v=") */
const VIDEOS = [
  { titulo: 'Posições de soldagem: quais são e o que significam', desc: 'Universidade ESAB', id: '' },
  { titulo: 'ESAB Next: o futuro da fabricação começa aqui', desc: 'Lançamentos', id: '' },
  { titulo: 'Equipamentos de soldagem manual: evolução e novas tecnologias', desc: 'Webinar ESAB', id: '' }
];

/* Catálogo da loja (preços de referência aproximados, só para a demonstração) */
const PRODUTOS = [
  { id:'bantam32', nome:'Bantam 3.2 inversora MMA', cat:'maquinas', spec:'Bivolt automática, até 160 A em 220 V, com cabos e garra', preco:679.90, img:'bantam', loja:'https://www.lojaesab.com.br/bantam-3-2-dual-voltage' },
  { id:'kithandy', nome:'Kit HandyArc + máscara Swarm + OK na Medida', cat:'maquinas', spec:'Inversora para eletrodo, máscara automática e eletrodos', preco:1765.22, img:'kit', loja:'https://www.lojaesab.com.br/maquinas-de-solda' },
  { id:'rogue240', nome:'Rogue LHN 240i', cat:'maquinas', spec:'Inversora para eletrodo revestido e TIG', preco:3769.00, img:'rogue', loja:'https://www.lojaesab.com.br/maquinas-de-solda' },
  { id:'smash277', nome:'Smashweld 277X', cat:'maquinas', spec:'MIG/MAG, 250 A, trifásica 220/380 V', preco:7555.00, img:'smash277', loja:'https://www.lojaesab.com.br/maquinas-de-solda/maquinas-mig' },
  { id:'smash455', nome:'Smashweld 455 TopFlex', cat:'maquinas', spec:'MIG/MAG industrial com rodízios', preco:14749.00, img:'smash455', loja:'https://www.lojaesab.com.br/maquinas-de-solda/maquinas-mig' },
  { id:'ok4600', nome:'Eletrodo OK 46.00 E6013 2,5 mm', cat:'eletrodos', spec:'Lata de 18 kg, uso geral', preco:1798.58, img:'eletrodo', loja:'https://www.lojaesab.com.br/consumiveis' },
  { id:'ok4804', nome:'Eletrodo OK 48.04 E7018 3,25 mm', cat:'eletrodos', spec:'Lata de 18 kg, estruturas e vasos de pressão', preco:1256.04, img:'eletrodo', loja:'https://www.lojaesab.com.br/consumiveis' },
  { id:'swarm', nome:'Máscara de solda Swarm', cat:'protecao', spec:'Escurecimento automático', preco:249.90, img:'swarm', loja:'https://www.lojaesab.com.br/epi-s-e-acessorios/mascaras' }
];
const LINK_LOJA = 'https://www.lojaesab.com.br/';

/* ==========================================================
   Utilidades
   ========================================================== */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
const lerp = (a,b,k) => a + (b-a)*k;
const easeOut = k => 1 - Math.pow(1-k, 3);
const easeInOut = k => k<.5 ? 4*k*k*k : 1 - Math.pow(-2*k+2, 3)/2;
const brl = v => v.toLocaleString('pt-BR', { style:'currency', currency:'BRL' });
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const esc = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduzMov = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==========================================================
   Ilustrações (canvas). Substituídas pelas fotos de ASSETS.
   ========================================================== */
function rr(c,x,y,w,h,r){ r=Math.min(r,w/2,h/2); c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
function knob(c,x,y,r){
  c.save(); c.translate(x,y);
  c.strokeStyle='#8f9aa5'; c.lineWidth=2;
  for(let i=0;i<=10;i++){ const a=(-225+i*27)*Math.PI/180; c.beginPath(); c.moveTo(Math.cos(a)*(r+5),Math.sin(a)*(r+5)); c.lineTo(Math.cos(a)*(r+10),Math.sin(a)*(r+10)); c.stroke(); }
  const g=c.createRadialGradient(-r*.3,-r*.35,1,0,0,r); g.addColorStop(0,'#5b6570'); g.addColorStop(1,'#14181d');
  c.beginPath(); c.arc(0,0,r,0,Math.PI*2); c.fillStyle=g; c.fill();
  c.strokeStyle='#FFD200'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(-.7)*r*.72,Math.sin(-.7)*r*.72); c.stroke();
  c.restore();
}
function sock(c,x,y,ring){
  c.beginPath(); c.arc(x,y,11,0,Math.PI*2); c.fillStyle=ring; c.fill();
  const g=c.createRadialGradient(x-2,y-2,1,x,y,7); g.addColorStop(0,'#e8ecef'); g.addColorStop(1,'#68737d');
  c.beginPath(); c.arc(x,y,7,0,Math.PI*2); c.fillStyle=g; c.fill();
  c.beginPath(); c.arc(x,y,2.4,0,Math.PI*2); c.fillStyle='#22282e'; c.fill();
}
/* Bantam: coordenadas locais, corpo de 220 x 150 (alça sobe até y = -44) */
function drawBantam(c){
  c.save();
  c.lineCap='round';
  c.strokeStyle='#1b1f24'; c.lineWidth=12;
  c.beginPath(); c.moveTo(48,6); c.bezierCurveTo(62,-46,158,-46,172,6); c.stroke();
  c.strokeStyle='#2b3239'; c.lineWidth=17; c.beginPath(); c.moveTo(90,-32); c.lineTo(130,-32); c.stroke();
  const g=c.createLinearGradient(0,0,0,150); g.addColorStop(0,'#FFE24D'); g.addColorStop(.55,'#FFD200'); g.addColorStop(1,'#D4A900');
  rr(c,0,0,220,150,16); c.fillStyle=g; c.fill();
  c.globalAlpha=.35; rr(c,10,6,200,20,10); c.fillStyle='#fff6bf'; c.fill(); c.globalAlpha=1;
  c.fillStyle='#1b1f24';
  rr(c,-8,-4,26,42,9); c.fill(); rr(c,202,-4,26,42,9); c.fill();
  rr(c,-8,112,26,42,9); c.fill(); rr(c,202,112,26,42,9); c.fill();
  c.strokeStyle='rgba(0,0,0,.26)'; c.lineWidth=3;
  for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(62+i*17,17); c.lineTo(71+i*17,17); c.stroke(); }
  const pg=c.createLinearGradient(0,30,0,128); pg.addColorStop(0,'#2b323a'); pg.addColorStop(1,'#1a1f25');
  rr(c,28,30,164,94,10); c.fillStyle=pg; c.fill();
  knob(c,72,76,21);
  rr(c,112,44,64,26,4); c.fillStyle='#0c0f12'; c.fill();
  c.fillStyle='#ffb020'; c.font='700 18px ui-monospace,Menlo,monospace'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('160',144,58);
  c.fillStyle='#3ddc84'; c.beginPath(); c.arc(118,84,3.5,0,Math.PI*2); c.fill();
  c.fillStyle='#ff9f1c'; c.beginPath(); c.arc(132,84,3.5,0,Math.PI*2); c.fill();
  sock(c,132,106,'#c0392b'); sock(c,166,106,'#1b1f24');
  c.fillStyle='#1b1f24'; c.font='800 13px "Arial Narrow",Arial,sans-serif'; c.textAlign='left'; c.textBaseline='alphabetic'; c.fillText('Bantam 3.2',30,142);
  c.restore();
}
/* máquina genérica (linhas Rogue/Rebel) */
function drawMaquina(c){
  c.save();
  c.fillStyle='#1b1f24'; rr(c,32,-30,10,34,3); c.fill(); rr(c,188,-30,10,34,3); c.fill(); rr(c,32,-34,166,11,5); c.fill();
  const g=c.createLinearGradient(0,0,0,160); g.addColorStop(0,'#3d4650'); g.addColorStop(1,'#222930');
  rr(c,0,0,230,160,12); c.fillStyle=g; c.fill();
  c.fillStyle='#FFD200'; rr(c,0,0,230,22,12); c.fill(); c.fillRect(0,12,230,10);
  rr(c,22,36,186,84,8); c.fillStyle='#161a1f'; c.fill();
  rr(c,34,48,74,32,4); c.fillStyle='#0b0e11'; c.fill();
  c.strokeStyle='#5fd3ff'; c.lineWidth=2; c.beginPath(); c.moveTo(40,66); c.lineTo(52,66); c.lineTo(56,54); c.lineTo(62,74); c.lineTo(68,58); c.lineTo(72,66); c.lineTo(102,66); c.stroke();
  knob(c,142,78,18); knob(c,186,80,11);
  sock(c,62,140,'#c0392b'); sock(c,102,140,'#1b1f24'); sock(c,172,140,'#1b1f24');
  c.restore();
}
/* eletrodo revestido: de (0,0) ponta presa até (0,L) ponta de arco */
function drawRod(c,L,hot,k){
  k=k||1; const core=Math.max(10*k,L*.12), hw=4*k;
  c.fillStyle='#bcc4cb'; c.fillRect(-2*k,0,4*k,core+1);
  const g=c.createLinearGradient(-hw,0,hw,0); g.addColorStop(0,'#6e7a80'); g.addColorStop(.45,'#d0d8db'); g.addColorStop(1,'#646f77');
  c.fillStyle=g; rr(c,-hw,core,hw*2,L-core,Math.min(hw,3*k)); c.fill();
  if(L>70){ c.save(); c.translate(0,core+(L-core)*.16); c.rotate(Math.PI/2); c.fillStyle='rgba(25,32,40,.72)'; c.font=`700 ${Math.max(5,5.6*k)}px "Arial Narrow",Arial,sans-serif`; c.textBaseline='middle'; c.fillText('OK 46.00',0,0); c.restore(); }
  c.fillStyle='#34393f'; c.fillRect(-hw,L-2.5*k,hw*2,2.5*k);
  if(hot>0){ const tg=c.createLinearGradient(0,L-18*k,0,L); tg.addColorStop(0,'rgba(255,110,20,0)'); tg.addColorStop(1,`rgba(255,214,140,${hot})`); c.fillStyle=tg; c.fillRect(-hw,L-18*k,hw*2,18*k); }
}
/* porta-eletrodo: a garra fica em (0,0) e o cabo sai em (0,-100) */
function drawHolder(c,k){
  c.save(); c.scale(k,k);
  c.fillStyle='#8f99a2'; rr(c,-9,-6,18,17,3); c.fill();
  c.fillStyle='#5f6a74'; c.fillRect(-9,-1,18,3);
  c.fillStyle='#1c2126'; rr(c,-11,-100,22,94,10); c.fill();
  c.fillStyle='#2b323a'; for(let i=0;i<5;i++){ rr(c,-11,-90+i*15,22,6,3); c.fill(); }
  c.fillStyle='#FFD200'; c.fillRect(-11,-24,22,4);
  c.restore();
}
function sombra(c,x,y,rx,ry,a){ c.save(); c.translate(x,y); c.scale(1,ry/rx); const g=c.createRadialGradient(0,0,0,0,0,rx); g.addColorStop(0,`rgba(0,0,0,${a||.28})`); g.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,rx,0,Math.PI*2); c.fill(); c.restore(); }
function drawHelmet(c){
  c.save();
  c.beginPath(); c.moveTo(0,-112); c.bezierCurveTo(86,-112,106,-40,100,20); c.bezierCurveTo(95,80,55,116,0,118); c.bezierCurveTo(-55,116,-95,80,-100,20); c.bezierCurveTo(-106,-40,-86,-112,0,-112); c.closePath();
  const g=c.createLinearGradient(-100,-110,100,118); g.addColorStop(0,'#3a434d'); g.addColorStop(1,'#15191e'); c.fillStyle=g; c.fill();
  c.strokeStyle='#FFD200'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(-66,-76); c.quadraticCurveTo(0,-102,66,-76); c.stroke();
  rr(c,-54,-32,108,54,8); c.fillStyle='#0d1813'; c.fill();
  c.save(); rr(c,-54,-32,108,54,8); c.clip(); c.fillStyle='rgba(140,220,180,.16)'; c.beginPath(); c.moveTo(-54,-32); c.lineTo(-10,-32); c.lineTo(-48,22); c.lineTo(-54,22); c.fill(); c.restore();
  c.strokeStyle='rgba(255,255,255,.18)'; c.lineWidth=3; for(let i=-1;i<=1;i++){ c.beginPath(); c.moveTo(i*16-6,72); c.lineTo(i*16+6,72); c.stroke(); }
  c.restore();
}
function makeImg(w,h,draw){ const cv=document.createElement('canvas'); cv.width=w; cv.height=h; const c=cv.getContext('2d'); draw(c,w,h); return cv.toDataURL('image/png'); }
const IL = {
  bantam(c,w,h,semSombra){ const sc=Math.min(w/290,h/236); if(!semSombra) sombra(c,w/2,h/2+104*sc,150*sc,14*sc); c.save(); c.translate(w/2-110*sc,h/2-54*sc); c.scale(sc,sc); drawBantam(c); c.restore(); },
  maquina(c,w,h){ const sc=Math.min(w/300,h/240); sombra(c,w/2,h/2+96*sc,150*sc,14*sc); c.save(); c.translate(w/2-115*sc,h/2-60*sc); c.scale(sc,sc); drawMaquina(c); c.restore(); },
  kit(c,w,h){ const sc=Math.min(w/440,h/250); sombra(c,w*.4,h/2+100*sc,140*sc,13*sc); c.save(); c.translate(w*.4-150*sc,h/2-50*sc); c.scale(sc,sc); drawBantam(c); c.restore(); c.save(); c.translate(w*.76,h/2+8*sc); c.scale(sc*.78,sc*.78); drawHelmet(c); c.restore(); },
  eletrodo(c,w,h){ const L=h*.74, k=Math.min(w,h)/300*1.35; sombra(c,w/2,h*.88,w*.2,h*.035); for(let i=-2;i<=2;i++){ c.save(); c.translate(w/2,h*.87); c.rotate(i*.17); c.translate(0,-L); drawRod(c,L,0,k); c.restore(); } },
  vareta(c,w,h){ sombra(c,w/2,h*.8,w*.34,h*.035); c.save(); c.translate(w/2,h/2); c.rotate(-.42); for(let i=0;i<7;i++){ const y=(i-3)*7; const g=c.createLinearGradient(0,y-2,0,y+2); g.addColorStop(0,'#e0a06c'); g.addColorStop(.5,'#c47a45'); g.addColorStop(1,'#8f532c'); c.fillStyle=g; c.fillRect(-w*.42,y-2,w*.84,4); } c.fillStyle='#1b1f24'; c.fillRect(-w*.42+30,-26,26,52); c.fillStyle='#FFD200'; c.fillRect(-w*.42+30,-26,26,8); c.restore(); },
  spool(c,w,h){ const cx=w/2, cy=h*.48, R=Math.min(w,h)*.36; sombra(c,cx,cy+R*1.08,R*.9,R*.1); c.beginPath(); c.arc(cx,cy,R,0,Math.PI*2); c.fillStyle='#262c33'; c.fill(); for(let r=R*.9,i=0;r>R*.43;r-=2.3,i++){ c.beginPath(); c.arc(cx,cy,r,0,Math.PI*2); c.strokeStyle=i%2?'#9aa3ab':'#7b848d'; c.lineWidth=2.3; c.stroke(); } c.beginPath(); c.arc(cx,cy,R*.41,0,Math.PI*2); c.fillStyle='#FFD200'; c.fill(); for(let i=0;i<3;i++){ const a=i*2.094-1.57; c.beginPath(); c.arc(cx+Math.cos(a)*R*.27,cy+Math.sin(a)*R*.27,R*.06,0,Math.PI*2); c.fillStyle='#1b1f24'; c.fill(); } c.beginPath(); c.arc(cx,cy,R*.12,0,Math.PI*2); c.fillStyle='#14181d'; c.fill(); c.beginPath(); c.arc(cx,cy,R-1.5,Math.PI*1.1,Math.PI*1.6); c.strokeStyle='rgba(255,255,255,.18)'; c.lineWidth=3; c.stroke(); },
  tocha(c,w,h){ const s=Math.min(w,h)/300; sombra(c,w/2,h*.84,w*.3,h*.04); c.save(); c.translate(w*.5,h*.52); c.rotate(-.32); c.scale(s,s); c.lineCap='round'; c.strokeStyle='#1b1f24'; c.lineWidth=17; c.beginPath(); c.moveTo(-64,6); c.bezierCurveTo(-150,16,-170,96,-112,132); c.stroke(); rr(c,-74,-16,114,32,15); c.fillStyle='#252b31'; c.fill(); c.fillStyle='#323a42'; for(let i=0;i<5;i++){ rr(c,-62+i*16,-16,7,32,3); c.fill(); } c.fillStyle='#FFD200'; rr(c,-24,12,28,14,5); c.fill(); c.strokeStyle='#aab3bb'; c.lineWidth=13; c.beginPath(); c.moveTo(40,0); c.bezierCurveTo(84,0,104,10,120,42); c.stroke(); c.save(); c.translate(126,54); c.rotate(1.05); const ng=c.createLinearGradient(0,-12,0,12); ng.addColorStop(0,'#e3a465'); ng.addColorStop(.5,'#c88444'); ng.addColorStop(1,'#93582a'); rr(c,-8,-12,38,24,4); c.fillStyle=ng; c.fill(); c.restore(); c.restore(); },
  mascara(c,w,h){ const s=Math.min(w,h)/290; sombra(c,w/2,h*.9,w*.22,h*.035); c.save(); c.translate(w/2,h*.49); c.scale(s,s); drawHelmet(c); c.restore(); }
};
const IMG = {};
function gerarImagens(){
  /* foto oficial quando existir; ilustração própria só como reserva */
  IMG.bantam = ASSETS.bantam || makeImg(480,360,(c,w,h)=>IL.bantam(c,w,h));
  IMG.bantamHero = ASSETS.bantam || makeImg(760,600,(c,w,h)=>IL.bantam(c,w,h,true));
  IMG.eletrodo = ASSETS.lata || makeImg(480,360,IL.eletrodo);
  IMG.rogue = ASSETS.rogue || makeImg(480,360,IL.maquina);
  IMG.smash277 = ASSETS.smash277 || makeImg(480,360,IL.maquina);
  IMG.smash455 = ASSETS.smash455 || makeImg(480,360,IL.maquina);
  IMG.kit = ASSETS.kit || makeImg(480,360,IL.kit);
  IMG.swarm = ASSETS.swarm || makeImg(480,360,IL.mascara);
  $$('img[data-img]').forEach(im => { im.src = IMG[im.dataset.img]; });
}
function aplicarLogo(){
  if(!ASSETS.logo) return;
  $$('[data-logo]').forEach(el => { el.textContent=''; el.classList.add('com-logo'); const im=new Image(); im.src=ASSETS.logo; im.alt='ESAB'; el.appendChild(im); });
}

/* ==========================================================
   Menu
   ========================================================== */
function iniciarMenu(){
  const nav=$('#nav'), tog=$('#menu-toggle'), item=$('#item-produtos'), btn=$('button',item);
  tog.addEventListener('click',()=>{ const ab=nav.classList.toggle('aberta'); tog.setAttribute('aria-expanded',ab); tog.setAttribute('aria-label',ab?'Fechar menu':'Abrir menu'); });
  btn.addEventListener('click',e=>{ e.stopPropagation(); const ab=item.classList.toggle('aberto'); btn.setAttribute('aria-expanded',ab); });
  document.addEventListener('click',e=>{ if(!item.contains(e.target)){ item.classList.remove('aberto'); btn.setAttribute('aria-expanded','false'); } });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ item.classList.remove('aberto'); btn.setAttribute('aria-expanded','false'); } });
  nav.addEventListener('click',e=>{ if(e.target.closest('a')){ nav.classList.remove('aberta'); tog.setAttribute('aria-expanded','false'); item.classList.remove('aberto'); } });
}

/* ==========================================================
   Loja e carrinho
   ========================================================== */
let filtro='todos', termo='';
const carrinho=new Map();
function cardProduto(p){
  return `<article class="prod"><div class="prod-img"><img src="${IMG[p.img]}" alt=""></div>
  <div class="prod-corpo"><h3 class="prod-nome">${p.nome}</h3><p class="prod-spec">${p.spec}</p>${p.loja?`<a class="prod-loja" href="${p.loja}" target="_blank" rel="noopener">Ver na Loja ESAB</a>`:''}
  <div class="prod-pe"><span class="preco">${brl(p.preco)}</span><button class="btn-add" data-add="${p.id}" aria-label="Adicionar ${p.nome} ao carrinho">Adicionar</button></div></div></article>`;
}
function renderLoja(){
  const t=norm(termo.trim());
  const lista=PRODUTOS.filter(p=>(filtro==='todos'||p.cat===filtro) && (!t || norm(p.nome+' '+p.spec).includes(t)));
  let vazio;
  if(t) vazio=`Nenhum produto encontrado para “${esc(termo)}”. Tente “eletrodo”, “Bantam” ou “Smashweld”.`;
  else vazio=`Os produtos desta categoria entram na próxima versão, com as fotos oficiais da ESAB. <button class="link-sutil" data-filtro="todos">Ver todos os produtos</button>`;
  $('#grade').innerHTML = lista.length ? lista.map(cardProduto).join('') : `<p class="vazio">${vazio}</p>`;
}
function setFiltro(cat){
  filtro=cat;
  $$('#filtros .chip').forEach(b=>b.setAttribute('aria-pressed', b.dataset.cat===cat));
  renderLoja();
}
let toastT;
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('on'); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('on'),2400); }
function adicionar(id, btn){
  const p=PRODUTOS.find(x=>x.id===id); if(!p) return;
  carrinho.set(id,(carrinho.get(id)||0)+1);
  atualizarContador();
  toast(`${p.nome} foi adicionado ao carrinho.`);
  if(btn && btn.classList.contains('btn-add')){ btn.classList.add('feito'); btn.textContent='Adicionado'; setTimeout(()=>{ btn.classList.remove('feito'); btn.textContent='Adicionar'; },1300); }
  if($('#gaveta').classList.contains('aberta')) renderGaveta('itens');
}
function atualizarContador(){ let n=0; carrinho.forEach(q=>n+=q); $('#contador').textContent=n; $('#abrir-carrinho').setAttribute('aria-label',`Abrir carrinho, ${n} ${n===1?'item':'itens'}`); }
function subtotal(){ let s=0; carrinho.forEach((q,id)=>{ s+=PRODUTOS.find(p=>p.id===id).preco*q; }); return s; }
let focoAntes=null;
function abrirGaveta(){ focoAntes=document.activeElement; renderGaveta('itens'); const g=$('#gaveta'); g.classList.add('aberta'); g.setAttribute('aria-hidden','false'); $('#veu').classList.add('ativo'); setTimeout(()=>$('#fechar-gaveta').focus(),50); }
function fecharGaveta(){ const g=$('#gaveta'); g.classList.remove('aberta'); g.setAttribute('aria-hidden','true'); $('#veu').classList.remove('ativo'); if(focoAntes) focoAntes.focus(); }
function renderGaveta(view){
  const corpo=$('#gaveta-corpo'), pe=$('#gaveta-pe'), tit=$('#gaveta-titulo');
  if(view==='itens'){
    tit.textContent='Seu carrinho';
    if(!carrinho.size){
      corpo.innerHTML=`<div class="ok-pedido"><h3>Seu carrinho está vazio</h3><p>Escolha máquinas, eletrodos e acessórios na loja online.</p></div>`;
      pe.innerHTML=`<button class="btn btn-amarelo" data-acao="ver-loja">Ver produtos</button>`; return;
    }
    let html='<ul class="itens">';
    carrinho.forEach((q,id)=>{ const p=PRODUTOS.find(x=>x.id===id);
      html+=`<li class="item"><img src="${IMG[p.img]}" alt=""><div><div class="item-nome">${p.nome}</div><div class="item-preco">${brl(p.preco)} cada</div><button class="remover" data-rem="${id}">Remover</button></div>
      <div class="qtd"><button data-menos="${id}" aria-label="Diminuir quantidade de ${p.nome}">−</button><span aria-label="Quantidade">${q}</span><button data-mais="${id}" aria-label="Aumentar quantidade de ${p.nome}">+</button></div></li>`; });
    corpo.innerHTML=html+'</ul>';
    pe.innerHTML=`<div class="subtotal"><span>Subtotal</span><span>${brl(subtotal())}</span></div><p class="nota">Frete e prazo são informados pelo distribuidor.</p><button class="btn btn-amarelo" data-acao="checkout">Finalizar pedido</button>`;
  }
  if(view==='checkout'){
    tit.textContent='Finalizar pedido';
    corpo.innerHTML=`<form class="form-pedido" id="form-pedido" novalidate>
      <fieldset><legend>Como você quer comprar?</legend>
        <label class="opcao"><input type="radio" name="canal" value="loja" checked><span><strong>Loja ESAB, a loja oficial</strong><small>Abrimos a Loja ESAB em uma nova aba para você concluir a compra</small></span></label>
        <label class="opcao"><input type="radio" name="canal" value="distribuidor"><span><strong>Distribuidor autorizado</strong><small>Receba o orçamento do distribuidor mais perto do seu CEP</small></span></label>
      </fieldset>
      <div class="campo"><label for="f-nome">Nome</label><input id="f-nome" autocomplete="name" required></div>
      <div class="campo"><label for="f-empresa">Empresa (opcional)</label><input id="f-empresa" autocomplete="organization"></div>
      <div class="campo"><label for="f-email">E-mail</label><input id="f-email" type="email" autocomplete="email" required></div>
      <div class="campo"><label for="f-cep">CEP de entrega</label><input id="f-cep" inputmode="numeric" maxlength="9" autocomplete="postal-code" placeholder="00000-000" required></div>
      <p class="erro" id="f-erro" role="alert"></p>
    </form>`;
    pe.innerHTML=`<div class="subtotal"><span>Total dos produtos</span><span>${brl(subtotal())}</span></div><button class="btn btn-amarelo" type="submit" form="form-pedido">Enviar pedido</button><p class="nota" style="margin:12px 0 0"><button class="link-sutil" data-acao="voltar">Voltar ao carrinho</button></p>`;
    mascaraCep($('#f-cep'));
    $('#form-pedido').addEventListener('submit',enviarPedido);
    setTimeout(()=>$('#f-nome').focus(),50);
  }
}
function enviarPedido(e){
  e.preventDefault();
  const canal=$('input[name=canal]:checked').value, nome=$('#f-nome').value.trim(), email=$('#f-email').value.trim(), cep=$('#f-cep').value.replace(/\D/g,'');
  const erro=$('#f-erro');
  if(!nome){ erro.textContent='Informe seu nome para o distribuidor saber com quem falar.'; $('#f-nome').focus(); return; }
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ erro.textContent='Confira o e-mail: é por ele que chega o orçamento.'; $('#f-email').focus(); return; }
  if(cep.length!==8){ erro.textContent='O CEP precisa ter 8 números.'; $('#f-cep').focus(); return; }
  if(canal==='loja'){ const ids=[...carrinho.keys()]; const unico=ids.length===1?PRODUTOS.find(p=>p.id===ids[0]):null; window.open((unico&&unico.loja)||LINK_LOJA,'_blank','noopener'); }
  const primeiro=esc(nome.split(' ')[0]), cepF=cep.replace(/(\d{5})(\d{3})/,'$1-$2');
  $('#gaveta-titulo').textContent='Pedido enviado';
  $('#gaveta-corpo').innerHTML = canal==='loja'
    ? `<div class="ok-pedido"><h3>Tudo certo, ${primeiro}</h3><p>Abrimos a Loja ESAB em uma nova aba para você concluir a compra. Seu carrinho continua salvo aqui.</p></div>`
    : `<div class="ok-pedido"><h3>Pedido enviado, ${primeiro}</h3><p>Nesta demonstração nada é enviado de verdade. Na versão final, o distribuidor autorizado mais próximo do CEP ${cepF} recebe o pedido e responde para ${esc(email)}.</p></div>`;
  $('#gaveta-pe').innerHTML=`<button class="btn btn-escuro" data-acao="fechar">Continuar navegando</button>`;
  if(canal!=='loja'){ carrinho.clear(); atualizarContador(); }
}
function mascaraCep(inp){ inp.addEventListener('input',()=>{ let v=inp.value.replace(/\D/g,'').slice(0,8); if(v.length>5) v=v.slice(0,5)+'-'+v.slice(5); inp.value=v; }); }
function iniciarLoja(){
  renderLoja();
  $('#filtros').addEventListener('click',e=>{ const b=e.target.closest('.chip'); if(b) setFiltro(b.dataset.cat); });
  $('#busca').addEventListener('input',e=>{ termo=e.target.value; renderLoja(); });
  document.addEventListener('click',e=>{
    const add=e.target.closest('[data-add]'); if(add){ adicionar(add.dataset.add, add); return; }
    const f=e.target.closest('[data-filtro]'); if(f) setFiltro(f.dataset.filtro);
    const mais=e.target.closest('[data-mais]'); if(mais){ carrinho.set(mais.dataset.mais,carrinho.get(mais.dataset.mais)+1); atualizarContador(); renderGaveta('itens'); return; }
    const menos=e.target.closest('[data-menos]'); if(menos){ const id=menos.dataset.menos, q=carrinho.get(id)-1; q<=0?carrinho.delete(id):carrinho.set(id,q); atualizarContador(); renderGaveta('itens'); return; }
    const rem=e.target.closest('[data-rem]'); if(rem){ carrinho.delete(rem.dataset.rem); atualizarContador(); renderGaveta('itens'); return; }
    const ac=e.target.closest('[data-acao]'); if(ac){
      const a=ac.dataset.acao;
      if(a==='checkout') renderGaveta('checkout');
      if(a==='voltar') renderGaveta('itens');
      if(a==='fechar') fecharGaveta();
      if(a==='ver-loja'){ fecharGaveta(); location.hash='#loja'; }
    }
  });
  $('#abrir-carrinho').addEventListener('click',abrirGaveta);
  $('#fechar-gaveta').addEventListener('click',fecharGaveta);
  $('#veu').addEventListener('click',fecharGaveta);
  document.addEventListener('keydown',e=>{ if(e.key==='Escape' && $('#gaveta').classList.contains('aberta')) fecharGaveta(); });
}

/* ==========================================================
   IA: etapas do diagrama
   ========================================================== */
function iniciarIA(){
  const tabs=$$('#etapas .etapa'), diag=$('#diag');
  function ativar(tab,foco){ tabs.forEach(t=>{ const s=t===tab; t.setAttribute('aria-selected',s); t.tabIndex=s?0:-1; }); diag.dataset.step=tab.dataset.step; if(foco) tab.focus(); }
  tabs.forEach((t,i)=>{
    t.addEventListener('click',()=>ativar(t));
    t.addEventListener('keydown',e=>{ let j=null; if(e.key==='ArrowDown'||e.key==='ArrowRight') j=(i+1)%tabs.length; if(e.key==='ArrowUp'||e.key==='ArrowLeft') j=(i-1+tabs.length)%tabs.length; if(j!==null){ e.preventDefault(); ativar(tabs[j],true); } });
  });
}

/* ==========================================================
   Vídeos
   ========================================================== */
function iniciarVideos(){
  const play='<span class="play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#181D23"/></svg></span>';
  $('#grade-videos').innerHTML = VIDEOS.map((v,i)=>{
    const tela = v.id
      ? `<button class="video-tela" data-yt="${esc(v.id)}" aria-label="Assistir: ${esc(v.titulo)}">${play}</button>`
      : `<a class="video-tela" href="https://www.youtube.com/results?search_query=${encodeURIComponent('ESAB '+v.titulo)}" target="_blank" rel="noopener" aria-label="Procurar no YouTube: ${esc(v.titulo)}">${play}</a>`;
    return `<article class="video">${tela}<h3>${esc(v.titulo)}</h3><p>${esc(v.desc)}</p></article>`;
  }).join('');
  $('#grade-videos').addEventListener('click',e=>{ const b=e.target.closest('[data-yt]'); if(!b) return; b.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0" title="Vídeo ESAB" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`; });
}

/* ==========================================================
   Onde comprar
   ========================================================== */
function iniciarOnde(){
  const inp=$('#cep'); mascaraCep(inp);
  $('#form-cep').addEventListener('submit',e=>{ e.preventDefault(); const cep=inp.value.replace(/\D/g,''); const out=$('#saida-cep');
    if(cep.length!==8){ out.textContent='Digite os 8 números do CEP para encontrar o distribuidor mais próximo.'; inp.focus(); return; }
    out.textContent=`Busca de demonstração. Na versão final, aqui aparecem os distribuidores autorizados mais próximos do CEP ${inp.value}, com telefone, WhatsApp e rota.`; });
}

/* ==========================================================
   Imagens que trocam ao rolar
   ========================================================== */
function iniciarCinema(){
  const sec=$('#cinema'); if(!sec) return;
  const quadros=$$('.cinema-quadro',sec), textos=$$('.cinema-texto',sec), pontos=$$('.cinema-pontos span',sec);
  quadros.forEach(q=>{ const src=(ASSETS.fundos||[])[+q.dataset.fundo]; if(src) q.style.backgroundImage=`url("${src}")`; });
  let atual=0, pedido=false;
  function atualizar(){
    pedido=false;
    const r=sec.getBoundingClientRect(), total=Math.max(1,sec.offsetHeight-innerHeight);
    const p=clamp(-r.top/total,0,1), i=Math.min(quadros.length-1,Math.floor(p*quadros.length));
    if(i!==atual){ atual=i; quadros.forEach((q,k)=>q.classList.toggle('ativo',k===i)); textos.forEach((t,k)=>t.classList.toggle('ativo',k===i)); pontos.forEach((d,k)=>d.classList.toggle('ativo',k===i)); }
    if(!reduzMov){ const local=clamp(p*quadros.length-i,0,1); quadros[i].style.backgroundPosition=`center ${35+local*30}%`; }
  }
  addEventListener('scroll',()=>{ if(!pedido){ pedido=true; requestAnimationFrame(atualizar); } },{passive:true});
  addEventListener('resize',atualizar);
  atualizar();
}

/* ==========================================================
   Assistente virtual (demonstração com respostas prontas)
   ========================================================== */
function iniciarAssistente(){
  const botao=$('#assist-botao'), painel=$('#assist-painel'), msgs=$('#assist-msgs'), opcoes=$('#assist-opcoes');
  if(ASSETS.assistente){ const ic=$('[data-assist-icone]'); ic.innerHTML=''; const im=new Image(); im.src=ASSETS.assistente; im.alt=''; ic.appendChild(im); }
  const R={
    inicio:{txt:'Olá! Sou o assistente virtual da ESAB. Como posso ajudar?', ops:['comprar','bantam','eletrodo','sac']},
    comprar:{rot:'Onde comprar', txt:'Você pode comprar direto na Loja ESAB, a loja oficial, ou com um distribuidor autorizado perto de você.', links:[['Abrir a Loja ESAB',LINK_LOJA],['Buscar distribuidor','#onde-comprar']], ops:['bantam','sac']},
    bantam:{rot:'Bantam 3.2', txt:'A Bantam 3.2 é bivolt automática (127 ou 220 V), solda com eletrodo de até 3,25 mm e chega a 160 A em 220 V. Na Loja ESAB, sai por R$ 679,90.', links:[['Ver na Loja ESAB','https://www.lojaesab.com.br/bantam-3-2-dual-voltage']], ops:['eletrodo','comprar']},
    eletrodo:{rot:'Qual eletrodo usar?', txt:'Para uso geral em aço carbono, o OK 46.00 (E6013) é o mais versátil. Para estruturas e vasos de pressão, o OK 48.04 (E7018).', links:[['Ver os eletrodos','#loja']], ops:['bantam','sac']},
    sac:{rot:'Falar com uma pessoa', txt:'O SAC da ESAB atende pelo telefone 0800 701 3722.', links:[['Ligar para o SAC','tel:08007013722']], ops:['comprar','bantam']}
  };
  function bolha(classe,texto,links){
    const d=document.createElement('div'); d.className=classe; d.textContent=texto;
    if(links&&links.length){ const l=document.createElement('div'); l.className='msg-links';
      links.forEach(([t,u])=>{ const a=document.createElement('a'); a.textContent=t; a.href=u; if(/^https?:/.test(u)){ a.target='_blank'; a.rel='noopener'; } else if(u.startsWith('#')) a.addEventListener('click',fechar); l.appendChild(a); });
      d.appendChild(l); }
    msgs.appendChild(d); msgs.scrollTop=msgs.scrollHeight;
  }
  function mostrar(chave,doUsuario){
    const n=R[chave]; if(doUsuario) bolha('msg-eu',n.rot);
    setTimeout(()=>{ bolha('msg-bot',n.txt,n.links);
      opcoes.innerHTML=''; n.ops.forEach(k=>{ const b=document.createElement('button'); b.textContent=R[k].rot; b.addEventListener('click',()=>mostrar(k,true)); opcoes.appendChild(b); });
    }, doUsuario?350:0);
  }
  function abrir(){ painel.hidden=false; botao.setAttribute('aria-expanded','true'); if(!msgs.childElementCount) mostrar('inicio'); setTimeout(()=>{ const b=$('button',opcoes); b&&b.focus(); },60); }
  function fechar(){ painel.hidden=true; botao.setAttribute('aria-expanded','false'); }
  botao.addEventListener('click',()=>painel.hidden?abrir():fechar());
  $('#assist-fechar').addEventListener('click',()=>{ fechar(); botao.focus(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape' && !painel.hidden){ fechar(); botao.focus(); } });
}

/* ==========================================================
   ANIMAÇÃO DE ABERTURA
   1. atrair: o movimento do mouse traz a Bantam e o eletrodo ao centro
   2. pronto: dois cliques abrem o arco
   3. soldar: arrastar devagar para baixo deposita o cordão
   4. revelar: pergunta + marca + entrada no site
   ========================================================== */
const Intro = (() => {
  const root=$('#intro'), cv=$('#intro-canvas'), ctx=cv.getContext('2d');
  const hintEl=$('#intro-hint'), reveal=$('#intro-reveal');
  const grosso = matchMedia('(pointer: coarse)').matches;
  let W=0,H=0,G=null,raf=0,running=false,last=0,t=0,st=0,state='attract';
  let moved=0,prog=0,shown=0,ptr={},taps=[],mouse={x:null,y:null};
  let tip={u:0,dx:0},target=0,travel=0,ripples=[],sparks=[],dots=[],smoke=[],embers=[];
  let idle=0,lagT=0,revStep=0,snap=null,plateTex=null,hintAtual='';
  const photo={bantam:null,eletrodo:null};
  [['bantam','bantamIntro'],['eletrodo','eletrodoIntro']].forEach(([k,chave])=>{ if(ASSETS[chave]){ const im=new Image(); im.onload=()=>photo[k]=im; im.src=ASSETS[chave]; } });
  const FOTO_W=225;

  function layout(){
    W=innerWidth; H=innerHeight; const dpr=Math.min(2,devicePixelRatio||1);
    cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); cv.style.width=W+'px'; cv.style.height=H+'px'; ctx.setTransform(dpr,0,0,dpr,0,0);
    const s=clamp(Math.min(W/1280,H/820),.55,1.2);
    const cx=W/2, pw=Math.min(W*.3,380*s+60), top=H*.11, bottom=H*.95;
    const jTop=top+34*s, jEnd=bottom-34*s, jLen=jEnd-jTop, th=.36;
    const bs=clamp(Math.min(W/1500,H/950),.4,.82);
    const mx=Math.max(14,W*.03), my=Math.max(14,H*.03);
    const L0=clamp(H*.18,95,170);
    /* o cordão começa onde o eletrodo e o porta-eletrodo cabem inteiros na tela
       e termina antes da área do texto final */
    const yIni=Math.max(jTop,22+(L0+100*s)*Math.cos(th));
    let yFim=Math.min(yIni+jLen*.42,H*.6); if(yFim-yIni<120*s) yFim=Math.min(jEnd,yIni+120*s);
    G={s,cx,pw,top,bottom,jTop,jEnd,jLen,L0,bs,th,w0:9.5,
       uStart:(yIni-jTop)/jLen, finishU:(yFim-jTop)/jLen,
       bantW:{x:W-118*bs-mx,y:H-100*bs-my},
       bsA:clamp(Math.min(W,H)/1000,.42,1),
       bantA0:{x:W*.06,y:H*.74,r:-.35}, bantA1:{x:cx-Math.min(W*.2,250),y:H*.5,r:0},
       eleA0:{x:W*.94,y:H*.24,r:1.9}, eleA1:{x:cx+Math.min(W*.19,220),y:H*.45,r:th}};
    G.vmax=(yFim-yIni)/4.2;
    if(state!=='weld' && state!=='reveal'){ tip.u=G.uStart; target=G.uStart; }
    plateTex=makePlateTex();
  }
  function makePlateTex(){
    const N=320, c=document.createElement('canvas'); c.width=N; c.height=N; const x=c.getContext('2d');
    for(let i=0;i<900;i++){ const y=Math.round(Math.random()*N)+.5, l=40+Math.random()*200, X=Math.random()*N;
      x.strokeStyle=`rgba(${Math.random()<.5?'255,255,255':'0,0,0'},${.02+Math.random()*.05})`; x.lineWidth=1;
      x.beginPath(); x.moveTo(X,y); x.lineTo(X+l,y); x.stroke();
      if(X+l>N){ x.beginPath(); x.moveTo(X-N,y); x.lineTo(X+l-N,y); x.stroke(); } }
    return ctx.createPattern(c,'repeat');
  }
  function reset(){
    state='attract'; st=0; t=0; moved=0; prog=0; shown=0; ptr={}; taps=[]; mouse={x:null,y:null};
    tip={u:0,dx:0}; target=0; travel=0; ripples=[]; sparks=[]; dots=[]; smoke=[]; idle=0; lagT=0; revStep=0; snap=null;
    embers=Array.from({length:30},()=>({x:Math.random(),y:Math.random(),v:.01+Math.random()*.03,r:.6+Math.random()*1.4,ph:Math.random()*6}));
    hint(''); reveal.className='intro-reveal';
  }
  function hint(txt,tipo){ const k=txt+'|'+(tipo||''); if(k===hintAtual) return; hintAtual=k; if(!txt){ hintEl.classList.remove('on'); return; } hintEl.textContent=txt; hintEl.className='intro-hint on'+(tipo?' '+tipo:''); }

  /* ----- poses ----- */
  const tipXY=()=>({x:G.cx+tip.dx*G.s, y:G.jTop+tip.u*G.jLen});
  const eleLen=()=>G.L0*(1-.45*clamp((tip.u-G.uStart)/(G.finishU-G.uStart),0,1));
  function poseSolda(lift){ const T=tipXY(); T.y-=lift||0; const L=eleLen(); return {cx:T.x+Math.sin(G.th)*L/2, cy:T.y-Math.cos(G.th)*L/2, r:G.th, L, tipX:T.x, tipY:T.y}; }
  function poseAtrair(e){
    const P=(a,b)=>({x:lerp(a.x,b.x,e),y:lerp(a.y,b.y,e),r:lerp(a.r,b.r,e)});
    const b=P(G.bantA0,G.bantA1), el=P(G.eleA0,G.eleA1);
    const bob=Math.sin(t*1.6)*8*G.s, bob2=Math.cos(t*1.3)*10*G.s;
    b.y+=bob; el.y+=bob2; b.r+=Math.sin(t*1.1)*.05*(1-e*.7); el.r+=Math.sin(t*.9)*.12*(1-e*.8);
    if(mouse.x!==null){ const k=.07*(1-e*.5); b.x+=(mouse.x-b.x)*k; b.y+=(mouse.y-b.y)*k; el.x+=(mouse.x-el.x)*k; el.y+=(mouse.y-el.y)*k; }
    return {b,el};
  }
  const eleAnchor=(cx,cy,r,L)=>{ const d=L/2+100*G.s; return {x:cx+Math.sin(r)*d, y:cy-Math.cos(r)*d}; };
  function bantSocket(x,y,sc,qual){
    if(photo.bantam){ const im=photo.bantam, hh=FOTO_W*im.height/im.width, f=qual==='+'?TOMADAS_INTRO.pos:TOMADAS_INTRO.neg; return {x:x+(f[0]-.5)*FOTO_W*sc, y:y+(f[1]-.5)*hh*sc}; }
    const lx=qual==='+'?132:166; return {x:x+(lx-110)*sc, y:y+(106-56)*sc};
  }

  /* ----- desenho ----- */
  function fundo(){
    ctx.fillStyle='#14181d'; ctx.fillRect(0,0,W,H);
    const g=ctx.createRadialGradient(W/2,H*.45,0,W/2,H*.45,Math.max(W,H)*.72); g.addColorStop(0,'#262d36'); g.addColorStop(1,'rgba(20,24,29,0)');
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  }
  function brasas(dt,a){
    ctx.save(); ctx.globalCompositeOperation='lighter';
    for(const e of embers){ e.y-=e.v*dt; if(e.y<-.02){ e.y=1.02; e.x=Math.random(); } const x=e.x*W+Math.sin(t*.8+e.ph)*14, y=e.y*H; const al=(.25+.25*Math.sin(t*2+e.ph))*a; ctx.fillStyle=`rgba(255,150,60,${al})`; ctx.beginPath(); ctx.arc(x,y,e.r,0,Math.PI*2); ctx.fill(); }
    ctx.restore();
  }
  function chapas(a){
    if(a<=0) return; const {cx,pw,top,bottom,s}=G, gap=3;
    ctx.save(); ctx.globalAlpha=a;
    const g=ctx.createLinearGradient(0,top,0,bottom); g.addColorStop(0,'#4e5862'); g.addColorStop(1,'#343c45');
    ctx.fillStyle=g; ctx.fillRect(cx-gap/2-pw,top,pw,bottom-top); ctx.fillRect(cx+gap/2,top,pw,bottom-top);
    ctx.fillStyle=plateTex; ctx.globalAlpha=a*.9; ctx.fillRect(cx-gap/2-pw,top,pw,bottom-top); ctx.fillRect(cx+gap/2,top,pw,bottom-top);
    ctx.globalAlpha=a;
    const bw=9*s; let bg=ctx.createLinearGradient(cx-gap/2-bw,0,cx-gap/2,0); bg.addColorStop(0,'rgba(255,255,255,0)'); bg.addColorStop(1,'rgba(255,255,255,.16)');
    ctx.fillStyle=bg; ctx.fillRect(cx-gap/2-bw,top,bw,bottom-top);
    bg=ctx.createLinearGradient(cx+gap/2,0,cx+gap/2+bw,0); bg.addColorStop(0,'rgba(255,255,255,.12)'); bg.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=bg; ctx.fillRect(cx+gap/2,top,bw,bottom-top);
    ctx.fillStyle='#0c0f12'; ctx.fillRect(cx-gap/2,top,gap,bottom-top);
    ctx.fillStyle='rgba(255,255,255,.14)'; ctx.fillRect(cx-gap/2-pw,top,pw,1.5); ctx.fillRect(cx+gap/2,top,pw,1.5);
    ctx.restore();
  }
  const HEAT=[[0,255,252,235],[.25,255,214,110],[.8,255,140,35],[1.7,186,48,24],[3.2,66,70,78],[5.5,160,168,176]];
  function heat(a){ for(let i=1;i<HEAT.length;i++){ if(a<=HEAT[i][0]){ const A=HEAT[i-1],B=HEAT[i],k=(a-A[0])/(B[0]-A[0]); return [A[1]+(B[1]-A[1])*k,A[2]+(B[2]-A[2])*k,A[3]+(B[3]-A[3])*k]; } } const L=HEAT[HEAT.length-1]; return [L[1],L[2],L[3]]; }
  const rp=r=>({x:G.cx+r.dx*G.s, y:G.jTop+r.u*G.jLen});
  function cordao(){
    if(!ripples.length) return; const s=G.s;
    ctx.save(); ctx.lineCap='butt';
    const faixas=[[4.6,'60,92,165',.34],[3.5,'112,72,150',.3],[2.55,'222,172,84',.46]];
    for(const [mul,rgb,al] of faixas){
      for(let i=1;i<ripples.length;i++){ const r1=ripples[i]; const k=clamp((t-r1.born-.8)/3,0,1); if(k<=0) continue; const p0=rp(ripples[i-1]), p1=rp(r1);
        ctx.strokeStyle=`rgba(${rgb},${al*k})`; ctx.lineWidth=r1.w*s*mul; ctx.beginPath(); ctx.moveTo(p0.x,p0.y); ctx.lineTo(p1.x,p1.y+.6); ctx.stroke(); }
    }
    ctx.globalCompositeOperation='lighter';
    for(const r of ripples){ const a=t-r.born; if(a>1.8) continue; const P=rp(r), k=1-a/1.8, R=r.w*s*3.4; const g=ctx.createRadialGradient(P.x,P.y,0,P.x,P.y,R); g.addColorStop(0,`rgba(255,160,60,${.13*k})`); g.addColorStop(1,'rgba(255,90,20,0)'); ctx.fillStyle=g; ctx.fillRect(P.x-R,P.y-R,R*2,R*2); }
    ctx.globalCompositeOperation='source-over';
    for(const r of ripples){
      const a=t-r.born, [R,Gc,B]=heat(a), P=rp(r), w=r.w*s;
      ctx.fillStyle=`rgb(${R|0},${Gc|0},${B|0})`; ctx.beginPath(); ctx.ellipse(P.x,P.y,w,w*.66,0,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle=`rgba(${(R*.6)|0},${(Gc*.6)|0},${(B*.6)|0},.9)`; ctx.lineWidth=Math.max(1,w*.13);
      ctx.beginPath(); ctx.ellipse(P.x,P.y+w*.08,w*.9,w*.56,0,.12*Math.PI,.88*Math.PI); ctx.stroke();
      if(a>2.6){ ctx.strokeStyle='rgba(255,255,255,.2)'; ctx.lineWidth=Math.max(1,w*.1); ctx.beginPath(); ctx.ellipse(P.x-w*.15,P.y-w*.06,w*.55,w*.3,0,1.1*Math.PI,1.6*Math.PI); ctx.stroke(); }
    }
    ctx.restore();
  }
  function respingos(){
    for(const d of dots){ const a=t-d.born, x=G.cx+d.dx*G.s, y=G.jTop+d.u*G.jLen;
      let c; if(a<1.2) c=heat(a*1.7); else { const q=heat(2.04), k=clamp((a-1.2)/1.2,0,1); c=[lerp(q[0],58,k),lerp(q[1],62,k),lerp(q[2],68,k)]; }
      ctx.fillStyle=`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`; ctx.beginPath(); ctx.arc(x,y,d.r*G.s,0,Math.PI*2); ctx.fill(); }
  }
  function cabo(x1,y1,c1x,c1y,c2x,c2y,x2,y2,a){
    ctx.save(); ctx.globalAlpha=a; ctx.lineCap='round';
    ctx.strokeStyle='#0d1013'; ctx.lineWidth=7.5*G.s; ctx.beginPath(); ctx.moveTo(x1,y1); ctx.bezierCurveTo(c1x,c1y,c2x,c2y,x2,y2); ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,.07)'; ctx.lineWidth=2*G.s; ctx.beginPath(); ctx.moveTo(x1-1,y1-2); ctx.bezierCurveTo(c1x-1,c1y-2,c2x-1,c2y-2,x2-1,y2-2); ctx.stroke();
    ctx.restore();
  }
  function garraTerra(a){
    const x=G.cx+G.pw-4*G.s, y=G.bottom-70*G.s, s=G.s;
    ctx.save(); ctx.globalAlpha=a; ctx.translate(x,y);
    ctx.fillStyle='#b07b3e'; rr(ctx,-10*s,-8*s,22*s,16*s,3*s); ctx.fill();
    ctx.fillStyle='#1c2126'; rr(ctx,8*s,-6*s,30*s,12*s,5*s); ctx.fill();
    ctx.restore();
    return {x:x+36*s,y};
  }
  function bantamEm(x,y,sc,r,a){
    ctx.save(); ctx.globalAlpha=a==null?1:a; ctx.translate(x,y); ctx.rotate(r); ctx.scale(sc,sc);
    if(photo.bantam){ const im=photo.bantam, ww=FOTO_W, hh=ww*im.height/im.width; sombra(ctx,8,hh/2-8,ww*.48,12,.5); ctx.drawImage(im,-ww/2,-hh/2,ww,hh); }
    else { sombra(ctx,0,104,150,14,.35); ctx.translate(-110,-56); drawBantam(ctx); }
    ctx.restore();
  }
  function eletrodoEm(cx,cy,r,L,holderA,hot){
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(r); ctx.translate(0,-L/2);
    if(photo.eletrodo){ const im=photo.eletrodo, vert=im.height>=im.width, lado=vert?im.width/im.height:im.height/im.width, esp=clamp(L*lado,8*G.s,26*G.s);
      if(vert) ctx.drawImage(im,-esp/2,0,esp,L); else { ctx.save(); ctx.rotate(Math.PI/2); ctx.drawImage(im,0,-esp/2,L,esp); ctx.restore(); }
      if(hot>0){ const tg=ctx.createRadialGradient(0,L,0,0,L,14*G.s); tg.addColorStop(0,`rgba(255,214,140,${hot})`); tg.addColorStop(1,'rgba(255,110,20,0)'); ctx.fillStyle=tg; ctx.fillRect(-14*G.s,L-14*G.s,28*G.s,28*G.s); }
    } else drawRod(ctx,L,hot,G.s*1.05);
    if(holderA>0){ ctx.globalAlpha=holderA; drawHolder(ctx,G.s); }
    ctx.restore();
  }
  function arco(T){
    const f=.76+Math.random()*.24;
    ctx.save(); ctx.globalCompositeOperation='lighter';
    let R=Math.max(W,H)*.85, g=ctx.createRadialGradient(T.x,T.y,0,T.x,T.y,R);
    g.addColorStop(0,`rgba(165,205,255,${.17*f})`); g.addColorStop(.35,`rgba(120,160,230,${.05*f})`); g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    R=48*G.s*f; g=ctx.createRadialGradient(T.x,T.y,0,T.x,T.y,R);
    g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(.18,'rgba(236,246,255,.95)'); g.addColorStop(.45,'rgba(150,195,255,.35)'); g.addColorStop(1,'rgba(90,140,255,0)');
    ctx.fillStyle=g; ctx.fillRect(T.x-R,T.y-R,R*2,R*2);
    ctx.fillStyle=`rgba(220,236,255,${.32*f})`; ctx.beginPath(); ctx.ellipse(T.x,T.y,150*G.s*f,2.2*G.s,0,0,Math.PI*2); ctx.fill();
    ctx.restore();
  }
  function emitir(T,dt,fator){
    const n=Math.round((6+Math.random()*8)*dt*60*fator);
    for(let i=0;i<n;i++){ const a=-Math.PI/2+(Math.random()-.5)*Math.PI*1.5, sp=(140+Math.random()*470)*G.s;
      sparks.push({x:T.x,y:T.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-40*G.s,life:0,max:.25+Math.random()*.75}); }
    if(Math.random()<.5*dt*60) smoke.push({x:T.x+(Math.random()-.5)*10,y:T.y-6,vx:(Math.random()-.5)*14,vy:-(26+Math.random()*30)*G.s,r:6*G.s,life:0,max:2+Math.random()});
  }
  function faiscas(dt){
    const g=900*G.s;
    for(let i=sparks.length-1;i>=0;i--){ const p=sparks[i]; p.vx*=.985; p.vy+=g*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.life+=dt;
      if(p.life>p.max){ if(Math.random()<.05 && Math.abs(p.x-G.cx)<G.pw && p.y>G.top && p.y<G.bottom && dots.length<90) dots.push({dx:(p.x-G.cx)/G.s,u:(p.y-G.jTop)/G.jLen,r:.7+Math.random()*1.3,born:t}); sparks.splice(i,1); } }
    ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.lineCap='round'; ctx.lineWidth=1.7*G.s;
    for(const p of sparks){ const k=p.life/p.max, col=k<.2?'255,250,225':k<.5?'255,205,110':'255,130,40'; ctx.strokeStyle=`rgba(${col},${1-k})`; ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(p.x-p.vx*.018,p.y-p.vy*.018); ctx.stroke(); }
    ctx.restore();
  }
  function fumaca(dt){
    for(let i=smoke.length-1;i>=0;i--){ const p=smoke[i]; p.x+=p.vx*dt; p.y+=p.vy*dt; p.r+=14*G.s*dt; p.life+=dt; if(p.life>p.max) smoke.splice(i,1); }
    for(const p of smoke){ const k=p.life/p.max, g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r); g.addColorStop(0,`rgba(175,185,196,${.1*(1-k)})`); g.addColorStop(1,'rgba(175,185,196,0)'); ctx.fillStyle=g; ctx.fillRect(p.x-p.r,p.y-p.r,p.r*2,p.r*2); }
  }
  function cena(dt,o){
    /* o: {plates, cabos, bant:{x,y,sc,r}, ele:{cx,cy,r,L}, holderA, hot, arco} */
    fundo();
    if(o.brasas) brasas(dt,o.brasas);
    chapas(o.plates);
    cordao(); respingos();
    bantamEm(o.bant.x,o.bant.y,o.bant.sc,o.bant.r);
    if(o.cabos>0){
      const gt=garraTerra(o.cabos), sm=bantSocket(o.bant.x,o.bant.y,o.bant.sc,'-');
      cabo(sm.x,sm.y,sm.x-30*G.s,sm.y+90*G.s,gt.x+60*G.s,gt.y+80*G.s,gt.x,gt.y,o.cabos);
    }
    if(o.cabos>0){
      const an=eleAnchor(o.ele.cx,o.ele.cy,o.ele.r,o.ele.L), sp=bantSocket(o.bant.x,o.bant.y,o.bant.sc,'+');
      /* na foto as tomadas ficam na face esquerda da máquina, então o cabo chega pela esquerda */
      if(photo.bantam) cabo(an.x,an.y,an.x+Math.sin(o.ele.r)*140*G.s,an.y-Math.cos(o.ele.r)*50*G.s,sp.x-170*G.s,sp.y-30*G.s,sp.x,sp.y,o.cabos);
      else cabo(an.x,an.y,an.x+Math.sin(o.ele.r)*160*G.s,an.y-Math.cos(o.ele.r)*60*G.s,sp.x+190*G.s,sp.y-80*G.s,sp.x,sp.y,o.cabos);
    }
    eletrodoEm(o.ele.cx,o.ele.cy,o.ele.r,o.ele.L,o.holderA,o.hot);
    fumaca(dt);
    if(o.arco) arco(o.arco);
    faiscas(dt);
  }

  /* ----- estados ----- */
  function update(dt){
    if(state==='attract'){
      prog=Math.max(prog,Math.min(1,moved/(Math.min(W,H)*1.5)),Math.min(1,st/13));
      shown+=(prog-shown)*Math.min(1,dt*3.2);
      if(st>1.2 && moved<30) hint(grosso?'Deslize o dedo pela tela':'Mexa o mouse'); else if(moved>=30) hint('');
      if(prog>=1 && shown>.985){ const e=easeOut(shown), P=poseAtrair(e); snap={b:P.b,el:P.el}; state='assemble'; st=0; hint(''); }
      const e=easeOut(shown), P=poseAtrair(e);
      cena(dt,{brasas:1,plates:0,cabos:0,bant:{x:P.b.x,y:P.b.y,sc:G.bsA,r:P.b.r},ele:{cx:P.el.x,cy:P.el.y,r:P.el.r,L:G.L0},holderA:0,hot:0});
    }
    else if(state==='assemble'){
      const k=easeInOut(Math.min(1,st/1)), pose=poseSolda(10*G.s);
      const bant={x:lerp(snap.b.x,G.bantW.x,k),y:lerp(snap.b.y,G.bantW.y,k),sc:lerp(G.bsA,G.bs,k),r:lerp(snap.b.r,0,k)};
      const ele={cx:lerp(snap.el.x,pose.cx,k),cy:lerp(snap.el.y,pose.cy,k),r:lerp(snap.el.r,pose.r,k),L:G.L0};
      cena(dt,{brasas:1-k,plates:k,cabos:clamp((k-.55)*2.2,0,1),bant,ele,holderA:k,hot:0});
      if(st>=1){ state='ready'; st=0; }
    }
    else if(state==='ready'){
      const pose=poseSolda((10+Math.sin(t*3)*3)*G.s);
      cena(dt,{plates:1,cabos:1,bant:{x:G.bantW.x,y:G.bantW.y,sc:G.bs,r:0},ele:pose,holderA:1,hot:0});
      const pulse=(Math.sin(t*4)+1)/2;
      ctx.save(); ctx.strokeStyle=`rgba(255,210,0,${.35+pulse*.5})`; ctx.lineWidth=2*G.s; ctx.beginPath(); ctx.arc(pose.tipX,pose.tipY+10*G.s,(14+pulse*10)*G.s,0,Math.PI*2); ctx.stroke(); ctx.restore();
      hint(grosso?'Toque para abrir o arco':'Clique para abrir o arco','forte');
    }
    else if(state==='weld'){
      const u0=tip.u, lagPx=(target-tip.u)*G.jLen;
      const dyPx=Math.min(Math.max(0,lagPx),G.vmax*dt);
      if(lagPx<.5) idle+=dt; else idle=0;
      if(idle>7) target=Math.min(1,target+(G.vmax*.35*dt)/G.jLen);
      if(lagPx>110*G.s){ lagT+=dt; target=Math.min(target,tip.u+(170*G.s)/G.jLen); } else lagT=Math.max(0,lagT-dt*2);
      tip.u+=dyPx/G.jLen;
      tip.dx=Math.sin(t*8.5)*1.4+Math.sin(t*2.3)*1;
      const sr=(dyPx/dt)/G.vmax, wmul=sr>.85?.8:sr<.25?1.12:1;
      travel+=dyPx;
      if(travel>=3*G.s){ travel=0; ripples.push({u:tip.u,dx:tip.dx,w:G.w0*wmul,born:t}); }
      else if(dyPx<.2 && ripples.length){ const l=ripples[ripples.length-1]; l.w=Math.min(l.w+1.8*dt,G.w0*1.35); }
      const pose=poseSolda(0), T={x:pose.tipX,y:pose.tipY};
      emitir(T,dt,sr>.85?1.5:1);
      cena(dt,{plates:1,cabos:1,bant:{x:G.bantW.x,y:G.bantW.y,sc:G.bs,r:0},ele:pose,holderA:1,hot:1,arco:T});
      if(idle>2.2 && tip.u<G.uStart+.04) hint(grosso?'Agora arraste o dedo devagar para baixo':'Agora arraste o mouse devagar para baixo');
      else if(lagT>.35) hint('Mais devagar. A poça de fusão precisa de tempo.','aviso');
      else hint('');
      if(tip.u>=G.finishU){ state='reveal'; st=0; hint(''); if(navigator.vibrate&&grosso) navigator.vibrate(20); }
    }
    else if(state==='reveal'){
      const k=easeOut(Math.min(1,st/1.4)), pose=poseSolda(0);
      pose.cx+=40*G.s*k; pose.cy-=60*G.s*k;
      cena(dt,{plates:1,cabos:1,bant:{x:G.bantW.x,y:G.bantW.y,sc:G.bs,r:0},ele:pose,holderA:1,hot:Math.max(0,1-st*.8)});
      if(st>.6 && revStep<1){ revStep=1; reveal.classList.add('on','on-q'); }
      if(st>1.9 && revStep<2){ revStep=2; reveal.classList.add('on-brand'); }
      if(st>2.7 && revStep<3){ revStep=3; reveal.classList.add('on-btn'); $('#intro-enter').focus({preventScroll:true}); }
      if(st>8) entrar();
    }
  }
  function loop(now){ if(!running) return; const dt=Math.min(.05,(now-last)/1000||0); last=now; t+=dt; st+=dt; update(dt); raf=requestAnimationFrame(loop); }

  /* ----- entrada do usuário ----- */
  function acender(){ if(state!=='ready') return; state='weld'; st=0; tip={u:G.uStart,dx:0}; target=G.uStart; travel=0; idle=0; ripples.push({u:G.uStart,dx:0,w:G.w0*1.1,born:t}); hint(''); }
  root.addEventListener('pointerdown',e=>{ ptr[e.pointerId]={x:e.clientX,y:e.clientY}; });
  root.addEventListener('pointermove',e=>{
    const prev=ptr[e.pointerId]; ptr[e.pointerId]={x:e.clientX,y:e.clientY}; mouse.x=e.clientX; mouse.y=e.clientY;
    if(!prev) return; const dx=e.clientX-prev.x, dy=e.clientY-prev.y;
    if(state==='attract') moved+=Math.hypot(dx,dy);
    if(state==='weld' && dy>0) target=Math.min(1,target+dy/G.jLen);
  });
  root.addEventListener('pointerup',e=>{
    if(e.target.closest('button')) return;
    if(state==='ready') acender();
    if(e.pointerType!=='mouse') delete ptr[e.pointerId];
  });
  root.addEventListener('wheel',e=>{ e.preventDefault(); const d=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?H:1);
    if(state==='weld' && d>0) target=Math.min(1,target+d*.5/G.jLen);
    if(state==='attract') moved+=Math.abs(d)*.6; },{passive:false});
  root.addEventListener('keydown',e=>{
    if(e.key==='Escape'){ e.preventDefault(); entrar(); return; }
    if(e.target.closest('button')) return;
    if((e.key==='Enter'||e.key===' ') && state==='ready'){ e.preventDefault(); acender(); }
    if(e.key==='ArrowDown'){ e.preventDefault(); if(state==='weld') target=Math.min(1,target+14/G.jLen); if(state==='attract') moved+=60; }
  });
  addEventListener('resize',()=>{ if(running) layout(); });
  $('#intro-skip').addEventListener('click',entrar);
  $('#intro-enter').addEventListener('click',entrar);

  function entrar(){
    if(!running) return; running=false; hint('');
    root.classList.add('saindo'); document.documentElement.classList.remove('intro-on');
    setTimeout(()=>{ root.hidden=true; cancelAnimationFrame(raf); },720);
    scrollTo(0,0); $('#conteudo').focus({preventScroll:true});
  }
  function start(){
    reset(); root.hidden=false; root.classList.remove('saindo'); layout();
    document.documentElement.classList.add('intro-on');
    running=true; last=performance.now(); cancelAnimationFrame(raf); raf=requestAnimationFrame(loop);
    root.focus({preventScroll:true});
  }
  return { start, entrar, get estado(){ return state; } };
})();

/* ==========================================================
   Início
   ========================================================== */
gerarImagens(); aplicarLogo();
iniciarMenu(); iniciarLoja(); iniciarIA(); iniciarVideos(); iniciarOnde(); iniciarCinema(); iniciarAssistente();
$$('[data-rever]').forEach(b=>b.addEventListener('click',()=>Intro.start()));
if(reduzMov){ document.documentElement.classList.remove('intro-on'); }
else { Intro.start(); }

// Visionneuse d'arbre passif : dessine arbre.json (PathOfBuilding-PoE2) et les points de builds-arbres.json.
(()=>{
const $=id=>document.getElementById(id),dlg=$('vue'),cv=$('vc'),ctx=cv.getContext('2d');
let T,B,build,i,asc=false,z=1,ox=0,oy=0,sel=null,etat;
const charger=()=>T?Promise.resolve():Promise.all(['arbre.json','builds-arbres.json'].map(u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()}))).then(([a,b])=>{T=a;B=b});
const COUL={neuf:'#3fbf6a',pris:'#e0a93a',s1:'#e0605a',s2:'#4d95e8'};
function calculer(){
  const st=B[build][i],av=B[build][i-1]||['',[],[],[],[]],champ=asc?4:1;
  const pris=new Map(),avant=new Set(asc?av[4]:[...av[1],...av[2],...av[3]]);
  for(const n of st[champ])pris.set(n,avant.has(n)?'pris':'neuf');
  if(!asc){for(const n of st[2])pris.set(n,'s1');for(const n of st[3])pris.set(n,'s2')}
  // ascendance du build : celle des points d'ascendance alloués
  let nom='';for(const s of B[build])for(const n of s[4])if(T.n[n]&&T.n[n][5]){nom=T.n[n][5];break}
  const vis=new Set(Object.keys(T.n).filter(k=>T.n[k][5]===(asc?nom:'')).map(Number));
  etat={pris,vis,nom,retires:[...avant].filter(n=>!pris.has(n)).length};
  $('vt').textContent=st[0]+' ('+(i+1)+'/'+B[build].length+')'+(asc&&nom?' · '+nom:'');
  $('vp').disabled=i===0;$('vn').disabled=i===B[build].length-1;$('va').setAttribute('aria-pressed',asc);
  const nb=[...pris.keys()].length;
  $('vi').innerHTML='';
  dire(nb?nb+' points. Vert : nouveaux à ce palier. Or : déjà pris. Rouge / bleu : weapon set I / II.'+(etat.retires?' '+etat.retires+' point(s) retiré(s) depuis le palier précédent (respec).':'')+' Touche un point pour ses stats.':'Aucun point renseigné pour ce palier.');
}
function dire(t,titre){const v=$('vi');v.textContent='';if(titre){const b=document.createElement('b');b.textContent=titre;v.append(b,document.createElement('br'))}v.append(t)}
function taille(){const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;cv.width=r.width*d;cv.height=r.height*d;ctx.setTransform(d,0,0,d,0,0)}
function cadrer(){
  let pts=[...etat.pris.keys()].filter(n=>etat.vis.has(n)).map(n=>T.n[n]);
  if(asc||!pts.length)pts=[...etat.vis].map(n=>T.n[n]);
  if(!pts.length)return;
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const r=cv.getBoundingClientRect();
  z=Math.min(r.width/(x1-x0+600),r.height/(y1-y0+600),.6);ox=r.width/2-(x0+x1)/2*z;oy=r.height/2-(y0+y1)/2*z;
}
function dessiner(){
  const r=cv.getBoundingClientRect(),css=getComputedStyle(dlg),gris=css.getPropertyValue('--trait'),doux=css.getPropertyValue('--doux'),encre=css.getPropertyValue('--encre');
  ctx.clearRect(0,0,r.width,r.height);
  const P=n=>[T.n[n][0]*z+ox,T.n[n][1]*z+oy],{pris,vis}=etat;
  for(const actif of [false,true]){
    ctx.beginPath();
    for(const[a,b]of T.e){if(!vis.has(a)||!vis.has(b)||(pris.has(a)&&pris.has(b))!==actif)continue;ctx.moveTo(...P(a));ctx.lineTo(...P(b))}
    ctx.strokeStyle=actif?COUL.pris:gris;ctx.lineWidth=actif?2.5:1;ctx.stroke();
  }
  const etiq=[];
  for(const n of vis){
    const d=T.n[n],[x,y]=P(n);if(x<-40||y<-40||x>r.width+40||y>r.height+40)continue;
    const c=pris.get(n),ray=Math.max(([0,26,44,62,40][d[2]])*z,c?3.5:1.2);
    ctx.beginPath();ctx.arc(x,y,ray,0,7);ctx.fillStyle=c?COUL[c]:doux;ctx.globalAlpha=c?1:.55;ctx.fill();ctx.globalAlpha=1;
    if(n===sel){ctx.lineWidth=2;ctx.strokeStyle=encre;ctx.beginPath();ctx.arc(x,y,ray+4,0,7);ctx.stroke()}
    if(c&&(d[2]===2||d[2]===3||asc))etiq.push([d[3],x,y+ray+11]);
  }
  if(z>.09||asc){ctx.font='600 11px system-ui,sans-serif';ctx.textAlign='center';ctx.fillStyle=encre;for(const e of etiq)ctx.fillText(...e)}
}
function zoom(f,x,y){const r=cv.getBoundingClientRect();x??=r.width/2;y??=r.height/2;const k=Math.min(Math.max(z*f,.015),1.5)/z;ox=x-(x-ox)*k;oy=y-(y-oy)*k;z*=k;dessiner()}
function montrer(){calculer();sel=null;taille();cadrer();dessiner()}
document.addEventListener('click',e=>{
  const b=e.target.closest('button.arbre');if(!b)return;
  charger().then(()=>{build=b.dataset.b;i=+b.dataset.s;asc=false;dlg.showModal();montrer()}).catch(()=>{b.textContent="Arbre indisponible (ouvre le site en ligne)"});
});
$('vx').onclick=()=>dlg.close();
$('vp').onclick=()=>{i--;montrer()};$('vn').onclick=()=>{i++;montrer()};
$('va').onclick=()=>{asc=!asc;montrer()};
$('vz').onclick=()=>zoom(1.4);$('vm').onclick=()=>zoom(1/1.4);
const doigts=new Map();let depart,bouge=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);doigts.set(e.pointerId,[e.offsetX,e.offsetY]);if(doigts.size===1)bouge=0});
cv.addEventListener('pointermove',e=>{
  const a=doigts.get(e.pointerId);if(!a)return;const n=[e.offsetX,e.offsetY];
  if(doigts.size===1){ox+=n[0]-a[0];oy+=n[1]-a[1];bouge+=Math.hypot(n[0]-a[0],n[1]-a[1]);doigts.set(e.pointerId,n);dessiner()}
  else{const o=[...doigts].find(([k])=>k!==e.pointerId)[1],d0=Math.hypot(a[0]-o[0],a[1]-o[1]),d1=Math.hypot(n[0]-o[0],n[1]-o[1]);doigts.set(e.pointerId,n);bouge=99;if(d0)zoom(d1/d0,(n[0]+o[0])/2,(n[1]+o[1])/2)}
});
const lever=e=>{
  if(!doigts.delete(e.pointerId)||e.type!=='pointerup'||bouge>8||doigts.size)return;
  let meilleur=null,dm=22;for(const n of etat.vis){const d=Math.hypot(T.n[n][0]*z+ox-e.offsetX,T.n[n][1]*z+oy-e.offsetY);if(d<dm){dm=d;meilleur=n}}
  if(meilleur){sel=meilleur;dire(T.n[sel][4].join(' · ')||'Pas de stat.',T.n[sel][3]);dessiner()}
};
cv.addEventListener('pointerup',lever);cv.addEventListener('pointercancel',lever);
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY<0?1.2:1/1.2,e.offsetX,e.offsetY)},{passive:false});
addEventListener('resize',()=>{if(dlg.open){taille();dessiner()}});
addEventListener('hashchange',()=>dlg.close());
})();

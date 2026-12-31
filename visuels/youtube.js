// Crée youtube-banniere.png (2560 × 1440) et youtube-profil.png (800 × 800)
// Bannière : seule la zone centrale de 1546 × 423 est visible sur tous les écrans, tout le texte doit y rester.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const f=p=>'data:font/woff2;base64,'+fs.readFileSync(path.join(__dirname,'node_modules/@fontsource',p)).toString('base64');
const arabe='unicode-range:U+0600-06FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFF';
const fonts=`
@font-face{font-family:Corm;font-weight:600;src:url(${f('cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2')})}
@font-face{font-family:Mont;font-weight:500;src:url(${f('montserrat/files/montserrat-latin-500-normal.woff2')})}
@font-face{font-family:Mont;font-weight:600;src:url(${f('montserrat/files/montserrat-latin-600-normal.woff2')})}
@font-face{font-family:Cai;font-weight:700;src:url(${f('cairo/files/cairo-arabic-700-normal.woff2')});${arabe}}`;
const defs=`<defs><linearGradient id="t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f8f8d"/><stop offset="1" stop-color="#0d3f4c"/></linearGradient><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a4a92"/><stop offset="1" stop-color="#3e1a4c"/></linearGradient><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0dba9"/><stop offset="1" stop-color="#c79f58"/></linearGradient></defs>`;
const leaf=(x,y,r,s,c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-26-30-26-76 0-112C26-76 26-30 0 0Z" fill="url(#${c})" stroke="#d9b978" stroke-width="2.6"/><path d="M0-6V-84" stroke="#d9b978" stroke-width="1.8"/></g>`;
const sprig=`<path d="M0 0C-10-110 20-230 70-350" fill="none" stroke="#d9b978" stroke-width="3"/>`+leaf(-3,-60,-62,1,'p')+leaf(-1,-100,58,1,'t')+leaf(6,-170,-52,1,'t')+leaf(14,-205,64,.95,'p')+leaf(32,-268,-38,.85,'p')+leaf(44,-292,70,.8,'t')+leaf(68,-344,20,.85,'t');
const base=`${fonts}*{margin:0;box-sizing:border-box}body{position:relative;width:100vw;height:100vh;overflow:hidden;color:#f4ecdc;background:radial-gradient(ellipse at 50% 50%,#1d2a55,#111a3a 62%,#0c132c)}svg{position:absolute;left:0;top:0}`;

const banniere=`<style>${base}
.z{position:absolute;left:507px;top:509px;width:1546px;height:422px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.w{font:600 158px/1 Corm;letter-spacing:.14em;margin-right:-.14em;color:#e3c78c;white-space:nowrap}
.fr{font:500 45px/1.2 Mont;margin-top:14px;white-space:nowrap}
.l{display:flex;align-items:center;gap:44px;margin-top:38px;white-space:nowrap}
.n{font:600 42px/1 Mont;background:#e3c78c;color:#111a3a;padding:19px 38px;border-radius:60px}
.ar{font:700 43px/1.5 Cai,Mont;direction:rtl}</style>
<svg width="2560" height="1440">${defs}
<g transform="translate(262 1000) rotate(-4) scale(1.55)">${sprig}</g><g transform="translate(2298 1000) scale(-1.55 1.55) rotate(-4)">${sprig}</g></svg>
<div class="z"><div class="w">MAISON ZNITI</div><div class="fr">Mode féminine · Prêt-à-porter &amp; Accessoires</div>
<div class="l"><div class="n">WhatsApp&ensp;07 30 67 31 84</div><div class="ar">التوصيل لجميع المدن · الدفع عند الإستلام</div></div></div>`;

// Couronne de feuilles ouverte en haut ; YouTube découpe la photo en rond
const couronne=r=>{let o=`<path d="M${r*Math.sin(.42)} ${-r*Math.cos(.42)}A${r} ${r} 0 1 1 ${-r*Math.sin(.42)} ${-r*Math.cos(.42)}" fill="none" stroke="#d9b978" stroke-width="5"/>`;const n=8;
 for(const c of [1,-1])for(let i=0;i<n;i++){const a=.2+i*(Math.PI-.72)/(n-1);const x=c*r*Math.sin(a),y=r*Math.cos(a);
  const t=c*(90-a*180/Math.PI);
  o+=leaf(x,y,t+c*30,.92,i%3==1?'p':'t')+(i<n-1?leaf(x,y,t-c*34,.62,i%3==0?'p':'t'):'')}
 return o};
const profil=`<style>${base}</style><svg width="800" height="800">${defs}<g transform="translate(400 410)">${couronne(290)}</g>
<text x="400" y="506" text-anchor="middle" font-family="Corm" font-weight="600" font-size="308" letter-spacing="-6" fill="url(#g)">MZ</text></svg>`;

(async()=>{const b=await chromium.launch();
for(const [nom,html,width,height] of [['youtube-banniere',banniere,2560,1440],['youtube-profil',profil,800,800]]){
 const p=await b.newPage({viewport:{width,height}});await p.setContent('<!doctype html><meta charset=utf-8>'+html);
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
 await p.screenshot({path:path.join(__dirname,nom+'.png')});
 const hors=await p.evaluate(()=>[...document.querySelectorAll('.z > *, .l > *')].map(e=>e.getBoundingClientRect()).filter(r=>r.left<507||r.right>2053||r.top<509||r.bottom>931).length);
 console.log(nom,hors?`ATTENTION : ${hors} élément(s) hors de la zone visible`:'ok')}
await b.close()})();

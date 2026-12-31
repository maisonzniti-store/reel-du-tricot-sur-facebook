// Crée nouvel-an-2027.png (Facebook et Instagram) et nouvel-an-2027-tiktok.png (1080 × 1350)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const f=p=>'data:font/woff2;base64,'+fs.readFileSync(path.join(__dirname,'node_modules/@fontsource',p)).toString('base64');
const fonts=`
@font-face{font-family:Corm;font-weight:600;src:url(${f('cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2')})}
@font-face{font-family:Mont;font-weight:500;src:url(${f('montserrat/files/montserrat-latin-500-normal.woff2')})}
@font-face{font-family:Cai;font-weight:600;src:url(${f('cairo/files/cairo-arabic-600-normal.woff2')})}
@font-face{font-family:Cai;font-weight:700;src:url(${f('cairo/files/cairo-arabic-700-normal.woff2')})}`;
const defs=`<defs><linearGradient id="t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f8f8d"/><stop offset="1" stop-color="#0d3f4c"/></linearGradient><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a4a92"/><stop offset="1" stop-color="#3e1a4c"/></linearGradient><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0dba9"/><stop offset="1" stop-color="#c79f58"/></linearGradient></defs>`;
const leaf=(x,y,r,s,c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-26-30-26-76 0-112C26-76 26-30 0 0Z" fill="url(#${c})" stroke="#d9b978" stroke-width="${2.4/s}"/><path d="M0-6V-84" stroke="#d9b978" stroke-width="${1.5/s}"/></g>`;
// Couronne de feuilles : le « 0 » de 2027, ouverte en haut
const wreath=(rx,ry)=>{let o=`<ellipse rx="${rx}" ry="${ry}" fill="none" stroke="#d9b978" stroke-width="3"/>`;const n=11;
 for(const side of [1,-1])for(let i=0;i<n;i++){const a=Math.PI/2-side*(0.12+i*(Math.PI-0.46)/(n-1));const x=rx*Math.cos(a),y=ry*Math.sin(a);
  const tang=Math.atan2(-side*ry*Math.cos(a),side*rx*Math.sin(a))*180/Math.PI+90;
  o+=leaf(x,y,tang+side*34,.62,i%3==1?'p':'t')+(i<n-1?leaf(x,y,tang-side*36,.5,i%3==0?'p':'t'):'')}
 return o};
// Confettis dorés, positions fixes
let seed=27;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;let dots='';
for(let i=0;i<120;i++){const x=rnd()*1080,y=Math.pow(rnd(),1.7)*1350,r=1.2+rnd()*3.4;const mid=x>110&&x<970&&y>150&&y<1290;if(mid)continue;dots+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#e3c78c" opacity="${(.3+rnd()*.6).toFixed(2)}"/>`}
const page=compte=>`<!doctype html><meta charset=utf-8><style>${fonts}*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;position:relative;background:radial-gradient(ellipse at 50% 44%,#22306180,transparent 60%),radial-gradient(ellipse at 50% 42%,#1d2a55,#111a3a 62%,#0b1129);color:#f4ecdc;text-align:center}
svg{position:absolute;left:0;top:0}.x{position:absolute;left:0;right:0}
.w{top:92px;font:600 46px Corm;letter-spacing:.2em;padding-left:.2em;color:#e3c78c}
.b{top:206px;font:600 118px/1 Corm;color:#f4ecdc}
.a{top:868px;font:700 82px/1.4 Cai;direction:rtl}
.m{top:1020px;font:600 38px/1.7 Cai;direction:rtl;color:#d6daeb}
.f{top:1216px;font:500 28px Mont;color:#e3c78c;letter-spacing:.02em}</style>
<svg width="1080" height="1350" viewBox="0 0 1080 1350">${defs}${dots}
<g font-family="Corm" font-weight="600" font-size="470" fill="url(#g)" text-anchor="middle" style="font-variant-numeric:lining-nums"><text x="167" y="764">2</text><text x="685" y="764">2</text><text x="918" y="764">7</text></g>
<g transform="translate(427 612)">${wreath(104,150)}</g></svg>
<div class="x w">MAISON ZNITI</div><div class="x b">Bonne année</div>
<div class="x a">كل عام وانتوما بخير</div>
<div class="x m">شكرا بزاف على الثقة ديالكم<br>نتمناو ليكم عام كلو صحة، فرحة وأناقة</div>
<div class="x f">${compte}</div>`;
const images=[['@maisonzniti','nouvel-an-2027.png'],['@maison.zniti','nouvel-an-2027-tiktok.png']];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(const [compte,fichier] of images){await p.setContent(page(compte));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);await p.screenshot({path:path.join(__dirname,fichier)})}
await b.close()})();

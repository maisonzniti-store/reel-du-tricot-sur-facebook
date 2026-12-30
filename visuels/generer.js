const {chromium}=require('playwright');const fs=require('fs');
const f=p=>'data:font/woff2;base64,'+fs.readFileSync(require('path').join(__dirname,'node_modules/@fontsource',p)).toString('base64');
const fonts=`
@font-face{font-family:Corm;font-weight:600;src:url(${f('cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2')})}
@font-face{font-family:Mont;font-weight:500;src:url(${f('montserrat/files/montserrat-latin-500-normal.woff2')})}
@font-face{font-family:Mont;font-weight:600;src:url(${f('montserrat/files/montserrat-latin-600-normal.woff2')})}
@font-face{font-family:Cai;font-weight:600;src:url(${f('cairo/files/cairo-arabic-600-normal.woff2')});unicode-range:U+0600-06FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFF}
@font-face{font-family:Cai;font-weight:700;src:url(${f('cairo/files/cairo-arabic-700-normal.woff2')});unicode-range:U+0600-06FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFF}`;
const leaf=(x,y,r,s,c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-26-30-26-76 0-112C26-76 26-30 0 0Z" fill="url(#${c})" stroke="#d9b978" stroke-width="2.6"/><path d="M0-6V-84" stroke="#d9b978" stroke-width="1.8"/></g>`;
const defs=`<defs><linearGradient id="t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f8f8d"/><stop offset="1" stop-color="#0d3f4c"/></linearGradient><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a4a92"/><stop offset="1" stop-color="#3e1a4c"/></linearGradient></defs>`;
const sprig=`<path d="M0 0C-10-110 20-230 70-350" fill="none" stroke="#d9b978" stroke-width="3"/>`+leaf(-3,-60,-62,1,'p')+leaf(-1,-100,58,1,'t')+leaf(6,-170,-52,1,'t')+leaf(14,-205,64,.95,'p')+leaf(32,-268,-38,.85,'p')+leaf(44,-292,70,.8,'t')+leaf(68,-344,20,.85,'t');
const base=`*{margin:0;box-sizing:border-box}body{background:radial-gradient(ellipse at 50% 40%,#1d2a55,#111a3a 62%,#0c132c);color:#f4ecdc;position:relative;overflow:hidden}
.w{font-family:Corm;font-weight:600;color:#e3c78c;letter-spacing:.16em;margin-right:-.16em;white-space:nowrap}.ar{font-family:Cai,Mont;direction:rtl}.fr{font-family:Mont;font-weight:500}svg{position:absolute;overflow:visible}`;
const cover=`<style>${fonts}${base}body{width:1640px;height:720px}.c{position:absolute;left:300px;width:1040px;top:112px;text-align:center}
.w{font-size:114px;line-height:1}.fr{font-size:31px;margin-top:22px}.r{width:120px;height:2px;background:#d9b978;margin:32px auto}.ar{font-size:38px;font-weight:600;line-height:1.6}.n{display:inline-block;margin-top:26px;font-family:Mont;font-weight:600;font-size:36px;background:#e3c78c;color:#111a3a;padding:14px 38px;border-radius:50px}</style>
<svg width="1640" height="720" style="left:0;top:0">${defs}<g transform="translate(120 640) rotate(-6) scale(1.35)">${sprig}</g><g transform="translate(1520 640) scale(-1.35 1.35) rotate(-6)">${sprig}</g></svg>
<div class="c"><div class="w">MAISON ZNITI</div><div class="fr">Mode féminine · Prêt-à-porter &amp; Accessoires</div><div class="r"></div><div class="ar">التوصيل لجميع المدن &nbsp;·&nbsp; الدفع عند الإستلام</div><div class="n">WhatsApp&ensp;07 30 67 31 84</div></div>`;
const step=(n,a,b)=>`<div class="s"><div class="k">${n}</div><div><div class="a">${a}</div><div class="b">${b}</div></div></div>`;
const post=`<style>${fonts}${base}body{width:1080px;height:1350px}.c{position:absolute;inset:78px 84px}
.w{font-size:62px;text-align:center}.h{font-size:78px;font-weight:700;text-align:center;line-height:1.35;margin-top:26px}
.s{display:flex;align-items:center;gap:38px;padding:33px 0;border-bottom:1px solid #d9b97855}.s:last-child{border:0}.st{margin-top:28px;direction:rtl}
.k{flex:none;width:100px;height:100px;border-radius:50%;border:2.5px solid #d9b978;color:#e3c78c;font:600 44px Mont;display:flex;align-items:center;justify-content:center}
.a{font:700 45px/1.45 Cai,Mont}.b{font:600 32px/1.55 Cai,Mont;color:#cfd3e6}
.n{position:absolute;bottom:0;left:0;right:0;background:#e3c78c;color:#111a3a;border-radius:28px;text-align:center;padding:26px 0;font:600 50px Mont}.n small{display:block;font:700 34px/1.4 Cai,Mont}</style>
<svg width="1080" height="1350" style="left:0;top:0;opacity:.95">${defs}<g transform="translate(66 330) rotate(-8) scale(.62)">${sprig}</g><g transform="translate(1014 330) scale(-.62 .62) rotate(-8)">${sprig}</g></svg>
<div class="c"><div class="w">MAISON ZNITI</div><div class="h ar">كيفاش تكوموندي؟</div><div class="st">
${step(1,'ختاري الموديل اللي عجبك','من الصور والفيديوهات ديال الصفحة')}${step(2,'صيفطي لينا ميساج فواتساب','الموديل، القياس والمدينة ديالك')}${step(3,'كنوصلو ليك الطلب','كازا والمحمدية: 20 درهم · باقي المدن: 30 درهم')}${step(4,'خلصي عند الإستلام','ملي توصلك الكوموند ديالك')}</div>
<div class="n"><small dir="rtl">واتساب</small>07 30 67 31 84</div></div>`;
(async()=>{const b=await chromium.launch();for(const [n,h,w,ht] of [['couverture-facebook',cover,1640,720],['post-comment-commander',post,1080,1350]]){const p=await b.newPage({viewport:{width:w,height:ht}});await p.setContent('<!doctype html><meta charset=utf-8>'+h);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.screenshot({path:require('path').join(__dirname,`${n}.png`)});
console.log(n,await p.evaluate(()=>{const r=q=>{const e=document.querySelector(q);if(!e)return null;const b=e.getBoundingClientRect();return [q,b.left|0,b.top|0,b.right|0,b.bottom|0]};return JSON.stringify(['.w','.ar','.st','.n'].map(r))}))}await b.close()})();

/* Theme state, presets, controls, apply() */
const PACK='https://cdn.jsdelivr.net/npm/basecoat-css@1.3.0/dist/basecoat-';
const STYLES=['vega','nova','maia','lyra','mira','luma','sera','rhea'];
const BASES={neutral:[0,0],stone:[70,.012],zinc:[286,.014],gray:[264,.016],slate:[257,.032]};
const THEMES=[
 ['Red',.577,.245,27.3],['Orange',.646,.222,41.1],['Amber',.769,.188,70],['Yellow',.795,.184,86],
 ['Lime',.648,.2,131.7],['Green',.627,.194,149.2],['Emerald',.596,.145,163.2],['Teal',.6,.118,184.7],
 ['Cyan',.609,.126,221.7],['Sky',.588,.158,241.9],['Blue',.546,.245,262.9],['Indigo',.511,.262,276.9],
 ['Violet',.541,.281,293],['Purple',.558,.288,302.3],['Fuchsia',.591,.293,322.9],['Pink',.592,.249,.6],['Rose',.586,.253,17.6]];
const THEME_NAMES=['Neutral',...THEMES.map(t=>t[0])];
const RADII=[['None','0rem'],['Small','.25rem'],['Default','.625rem'],['Medium','.875rem'],['Large','1.125rem']];
const RSCALE=[['sm',.6],['md',.8],['lg',1],['xl',1.4],['2xl',1.8],['3xl',2.2],['4xl',2.6]];
const rscale=(k,m)=>k==='lg'?'var(--radius)':`calc(var(--radius) * ${m})`;
/* same list and grouping as ui.shadcn.com/create */
const SANS=['Geist','Inter','Noto Sans','Nunito Sans','Figtree','Roboto','Raleway','DM Sans','Public Sans','Outfit','Oxanium','Manrope','Space Grotesk','Montserrat','IBM Plex Sans','Source Sans 3','Instrument Sans'];
const MONO=['Geist Mono','JetBrains Mono'];
const SERIF=['Noto Serif','Roboto Slab','Merriweather','Lora','Playfair Display','EB Garamond','Instrument Serif'];
const FONT_GROUPS=[['Sans',SANS],['Mono',MONO],['Serif',SERIF]];
const ALLF=[...SANS,...MONO,...SERIF];
const famOf=n=>SERIF.includes(n)?'serif':MONO.includes(n)?'mono':'sans';
const GENERIC={sans:'ui-sans-serif, system-ui, sans-serif',serif:'ui-serif, Georgia, serif',mono:'ui-monospace, SFMono-Regular, monospace'};
const CHARTS=['Neutral','Theme','Multi','Blue','Green','Orange','Rose'];
const MENUS=['Default / Solid','Default / Translucent','Inverted / Solid','Inverted / Translucent'];
const ACCENTS=['Subtle','Bold'];
const DEF={style:'rhea',base:'neutral',theme:'Neutral',custom:null,chart:'Neutral',radius:'.625rem',sans:'Inter',head:'inherit',mono:'JetBrains Mono',menu:'Default / Solid',accent:'Subtle',icons:'Lucide',dark:false,view:'1'};
let S=Object.assign({},DEF);

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const f=n=>+n.toFixed(3);
const ok=(l,c,h,a)=>`oklch(${f(l)} ${f(c)} ${f(h)}${a!=null?' / '+a:''})`;
const cap=s=>s[0].toUpperCase()+s.slice(1);
const CHECK='<svg class="ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';

function hexToOklch(hex){
  const v=parseInt(hex.slice(1),16),lin=c=>{c/=255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)};
  const r=lin(v>>16&255),g=lin(v>>8&255),b=lin(v&255);
  const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
  const L=.2104542553*l+.793617785*m-.0040720468*s,A=1.9779984951*l-2.428592205*m+.4505937099*s,B=.0259040371*l+.7827717662*m-.808675766*s;
  return [L,Math.hypot(A,B),(Math.atan2(B,A)*180/Math.PI+360)%360];
}
function themeColor(){
  if(S.custom) return hexToOklch(S.custom);
  const t=THEMES.find(x=>x[0]===S.theme);
  return t?[t[1],t[2],t[3]]:null;
}
function chartSet(){
  const named={Blue:262.9,Green:149.2,Orange:41.1,Rose:17.6};
  if(S.chart==='Neutral') return [.87,.708,.556,.439,.371].map(L=>ok(L,0,0));
  if(S.chart==='Multi') return [[.65,.2,262],[.7,.16,163],[.78,.16,70],[.65,.22,17],[.6,.22,302]].map(a=>ok(...a));
  let h;
  if(named[S.chart]) h=named[S.chart]; else {const t=themeColor();h=t?t[2]:262.9}
  return [.85,.75,.65,.55,.45].map((L,i)=>ok(L,.04+i*.045,h));
}
function vars(dark){
  const t=themeColor(), [nh,nc]=BASES[S.base];
  const N=(L,k=1)=>ok(L,nc*k,nh);
  const fg=L=>L>.72?'oklch(.205 0 0)':'oklch(.985 0 0)';
  let primary,pfg,ring;
  if(t){const L=dark?Math.min(Math.max(t[0],.62),.8):t[0];primary=ok(L,t[1],t[2]);pfg=fg(L);ring=ok(L,t[1]*.8,t[2]);}
  else{primary=dark?N(.922):N(.205);pfg=dark?N(.205):N(.985,.3);ring=dark?N(.556):N(.708);}
  const v={};
  if(!dark) Object.assign(v,{background:N(1,.2),foreground:N(.145),card:N(1,.2),'card-foreground':N(.145),popover:N(1,.2),'popover-foreground':N(.145),
    primary,'primary-foreground':pfg,secondary:N(.967,.7),'secondary-foreground':N(.205),muted:N(.967,.7),'muted-foreground':N(.556),
    accent:N(.967,.7),'accent-foreground':N(.205),destructive:'oklch(.577 .245 27.325)',border:N(.922,.6),input:N(.922,.6),ring});
  else Object.assign(v,{background:N(.145),foreground:N(.985,.2),card:N(.205),'card-foreground':N(.985,.2),popover:N(.205),'popover-foreground':N(.985,.2),
    primary,'primary-foreground':pfg,secondary:N(.269),'secondary-foreground':N(.985,.2),muted:N(.269),'muted-foreground':N(.708),
    accent:N(.3),'accent-foreground':N(.985,.2),destructive:'oklch(.704 .191 22.216)',border:'oklch(1 0 0 / 10%)',input:'oklch(1 0 0 / 15%)',ring});
  chartSet().forEach((c,i)=>v['chart-'+(i+1)]=c);
  Object.assign(v,{sidebar:v.card,'sidebar-foreground':v.foreground,'sidebar-primary':primary,'sidebar-primary-foreground':pfg,
    'sidebar-accent':v.accent,'sidebar-accent-foreground':v['accent-foreground'],'sidebar-border':v.border,'sidebar-ring':ring});
  return v;
}
const stack=n=>`"${n}", ${GENERIC[famOf(n)]}`;
function fonts(st=S){return {'--font-sans':stack(st.sans),'--font-heading':st.head==='inherit'?'var(--font-sans)':stack(st.head),'--font-mono':stack(st.mono)}}
const gfPart=n=>'family='+n.replace(/ /g,'+')+(n==='Instrument Serif'?'':':wght@400;500;600;700');
const loaded=new Set(['Geist','Geist Mono']);
function loadFonts(list){
  const need=[...new Set(list)].filter(n=>n&&n!=='inherit'&&!loaded.has(n));
  if(!need.length)return;need.forEach(n=>loaded.add(n));
  const l=document.createElement('link');l.rel='stylesheet';
  l.href='https://fonts.googleapis.com/css2?'+need.map(gfPart).join('&')+'&display=swap';
  document.head.appendChild(l);
}
const loadFont=n=>loadFonts([n]);
function fontsUrl(){return 'https://fonts.googleapis.com/css2?'+[...new Set([S.sans,S.head==='inherit'?S.sans:S.head,S.mono])].map(gfPart).join('&')+'&display=swap'}
function setFontVars(st){const p=$('#preview');Object.entries(fonts(st)).forEach(([k,x])=>p.style.setProperty(k,x))}

/* export */
function themeCss(){
  const block=(sel,o,extra)=>sel+' {\n'+Object.entries(o).map(([k,v])=>`  --${k}: ${v};`).join('\n')+(extra||'')+'\n}';
  const fo=fonts(),fl='\n'+Object.entries(fo).map(([k,v])=>`  ${k}: ${v};`).join('\n');
  const rad={radius:S.radius};RSCALE.forEach(([k,m])=>rad['radius-'+k]=rscale(k,m));
  return block(':root',Object.assign(rad,vars(false)),fl)+'\n\n'+block('.dark',vars(true));
}
function exportText(k){
  if(k==='css') return themeCss();
  if(k==='llm'){
    const pkg={Lucide:'lucide-static','Tabler Icons':'@tabler/icons',HugeIcons:'@hugeicons/core-free-icons','Phosphor Icons':'@phosphor-icons/core','Remix Icon':'remixicon'}[S.icons];
    return `I'm building a web UI with Basecoat UI (https://basecoatui.com): plain HTML + CSS,
no React, shadcn/ui-compatible class names. Use my theme exactly as given.

Rules
- Build components with Basecoat markup: .btn, .card, .input, .badge, .alert, .field,
  .input-group, .tabs, .accordion, .progress, .avatar, with data-variant / data-size
  attributes (e.g. <button class="btn" data-variant="outline" data-size="sm">).
  Don't invent new component styles when a Basecoat one exists.
- Colours, radius and fonts come only from the CSS variables in theme.css below
  (var(--primary), var(--muted-foreground), var(--radius-xl), var(--font-sans)...).
  Never hardcode hex or oklch values in components.
- Dark mode is a .dark class on an ancestor; the theme already defines both modes.
- Icons: ${S.icons} (${pkg}), inline SVG, 16px, stroke follows currentColor.
- Keep spacing on a 4px grid and type to 12/14/16px unless I ask otherwise.

Setup
${exportText('npm')}

-- or, without a build step --
${exportText('cdn')}

theme.css
${themeCss()}
`}
  if(k==='icons'){
    const L=ICONS[S.icons],pkg={Lucide:'lucide-static','Tabler Icons':'@tabler/icons',HugeIcons:'@hugeicons/core-free-icons','Phosphor Icons':'@phosphor-icons/core','Remix Icon':'remixicon'}[S.icons];
    const sym=Object.entries(L.icons).map(([n,i])=>`  <symbol id="icon-${n}" viewBox="${L.vb}"><g ${L.attrs}>${i}</g></symbol>`).join('\n');
    return `/* ${S.icons} — terminal */\nnpm install ${pkg}\n\n<!-- SVG sprite of the icons used in this preview. Put it once in <body>. -->\n<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${sym}\n</svg>\n\n<!-- use anywhere -->\n<svg width="16" height="16"><use href="#icon-search"/></svg>`;
  }
  if(k==='npm') return `/* styles.css — needs a Tailwind build step */\n@import "tailwindcss";\n@import "basecoat-css/${S.style}";\n@import "./theme.css";\n\n/* terminal: npm install basecoat-css */`;
  return `<!-- fonts -->\n<link rel="stylesheet" href="${fontsUrl()}">\n<!-- Basecoat (${S.style} style) -->\n<link rel="stylesheet" href="${PACK}${S.style}.cdn.min.css">\n<!-- your theme: paste the theme.css tab into this file -->\n<link rel="stylesheet" href="theme.css">\n\n<!-- dark mode: add class="dark" to <html> -->`;
}
let etab='css';
function showHowto(){
  const h=$('#howto'),on=etab==='llm';h.hidden=!on;$('#code').classList.toggle('short',on);
  if(on)h.innerHTML=`<b>How to hand this to an LLM</b><ol><li>Press <b>Copy</b>. It copies only the box below, which is everything the LLM needs.</li><li>Paste it into a new chat, or into your project's custom instructions so every chat starts with your theme.</li><li>Add one line about what you're building.</li></ol><div style="margin-top:8px">To change the look later, use <b>Open Preset</b> with <code>--preset ${presetCode()}</code>, tweak, and copy again.</div>`;
}

/* preset code: one base-36 char per setting */
function presetCode(){
  const i=(a,v)=>Math.max(0,a.indexOf(v));
  const parts=[i(STYLES,S.style),i(Object.keys(BASES),S.base),i(THEME_NAMES,S.theme==='Custom'?'Neutral':S.theme),i(CHARTS,S.chart),i(RADII.map(r=>r[1]),S.radius),i(ALLF,S.sans),S.head==='inherit'?0:1+i(ALLF,S.head),i(MONO,S.mono),i(MENUS,S.menu),i(ACCENTS,S.accent),i(Object.keys(ICONS),S.icons)];
  const isPreset=RADII.some(r=>r[1]===S.radius);
  return parts.map(n=>n.toString(36)).join('')+(S.custom?'-'+S.custom.slice(1):'')+(isPreset?'':'-r'+Math.round(parseFloat(S.radius)*16));
}
function loadPreset(code){
  code=code.trim().replace(/^--preset\s*/,'');
  const [main,...extra]=code.split('-');
  if(!/^[0-9a-z]{10,11}$/.test(main))return false;
  const n=[...main].map(c=>parseInt(c,36)),g=(a,k)=>a[n[k]];
  const next={style:g(STYLES,0),base:g(Object.keys(BASES),1),theme:g(THEME_NAMES,2),chart:g(CHARTS,3),radius:g(RADII.map(r=>r[1]),4),sans:g(ALLF,5),head:n[6]===0?'inherit':ALLF[n[6]-1],mono:g(MONO,7),menu:g(MENUS,8),accent:g(ACCENTS,9),icons:Object.keys(ICONS)[n[10]||0]};
  if(Object.values(next).some(v=>v==null))return false;
  Object.assign(S,next,{custom:null});
  extra.forEach(x=>{if(/^[0-9a-f]{6}$/.test(x)){S.custom='#'+x;S.theme='Custom'}else if(/^r\d{1,2}$/.test(x)){S.radius=(+x.slice(1)/16)+'rem'}});
  applyPack();apply();return true;
}

/* tiles */
const TILES=[
 {k:'style',label:'Style',vals:()=>STYLES,name:v=>cap(v),icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="8" width="18" height="8" rx="4"/></svg>'},
 {k:'base',label:'Base Color',vals:()=>Object.keys(BASES),name:v=>cap(v),dot:v=>{const[h,c]=BASES[v];return ok(.55,c*6+.0,h)}},
 {k:'theme',label:'Theme',vals:()=>THEME_NAMES,name:v=>v,dot:v=>{const t=THEMES.find(x=>x[0]===v);return t?ok(t[1],t[2],t[3]):'oklch(.7 0 0)'},custom:true},
 {k:'chart',label:'Chart Color',vals:()=>CHARTS,name:v=>v,dot:v=>{const n={Blue:262.9,Green:149.2,Orange:41.1,Rose:17.6};if(v==='Neutral')return'oklch(.62 0 0)';if(v==='Multi')return'conic-gradient(#3b82f6,#10b981,#f59e0b,#ef4444,#a855f7,#3b82f6)';if(v==='Theme'){const t=themeColor();return t?ok(.6,.15,t[2]):'oklch(.62 .15 263)'}return ok(.62,.18,n[v])}},
 {k:'head',label:'Heading',vals:()=>['inherit',...ALLF],name:v=>v==='inherit'?S.sans:v,aa:true,fonts:true},
 {k:'sans',label:'Font',vals:()=>ALLF,name:v=>v,aa:true,fonts:true},
 {k:'icons',label:'Icon Library',vals:()=>Object.keys(ICONS),name:v=>v,iconKey:'search'},
 {k:'radius',label:'Radius',vals:()=>RADII.map(r=>r[1]),name:v=>{const r=RADII.find(x=>x[1]===v);return r?r[0]:'Custom · '+Math.round(parseFloat(v)*16)+'px'},rad:true},
 {k:'mono',label:'Mono Font',vals:()=>MONO,name:v=>v,aa:true,fonts:true,only:'Mono'},
 {k:'menu',label:'Menu',vals:()=>MENUS,name:v=>v},
 {k:'accent',label:'Menu Accent',vals:()=>ACCENTS,name:v=>v}
];
function buildTiles(){
  $('#rows').innerHTML=`<button class="tile head" id="collapse" aria-label="Menu"><span class="t"><b>Menu</b></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 9h14M5 15h14"/></svg></button>`+
  TILES.map(t=>(t.k==='style'?'<div class="gsep g0"></div>':['base','head','icons','menu'].includes(t.k)?'<div class="gsep"></div>':'')+`<button class="tile" data-k="${t.k}" aria-haspopup="listbox" aria-expanded="false"><span class="t"><small>${t.label}</small><b></b></span><span class="ind"></span></button>`).join('');
  $$('#rows .tile[data-k]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();openPicker(b)}));
  $('#collapse').onclick=()=>{$$('#rows .tile[data-k]').forEach(b=>b.hidden=!b.hidden);$$('#rows .gsep').forEach(b=>b.hidden=!b.hidden)};
}
function syncTiles(){
  TILES.forEach(t=>{
    const b=$(`#rows .tile[data-k="${t.k}"]`);if(!b)return;
    const val=S[t.k];
    b.querySelector('b').textContent=t.name(val);
    const ind=b.querySelector('.ind');
    if(t.dot){const cv=t.k==='theme'&&S.custom?S.custom:t.dot(val);ind.innerHTML=`<i class="dot" style="background:${cv}"></i>`}
    else if(t.aa)ind.innerHTML=`<span class="aa" style="font-family:'${val==='inherit'?S.sans:val}',sans-serif">Aa</span>`;
    else if(t.icon)ind.innerHTML=t.icon;
    else if(t.iconKey)ind.innerHTML='<svg data-icon="'+t.iconKey+'" width="16" height="16"></svg>';
    else ind.innerHTML='';
  });
  $('#presetBtn').textContent='--preset '+presetCode();
}

/* picker popover */
let pk=null;
function closePicker(){if(pk){if(pk.fonts)setFontVars(S);{const el=pk.el;el.classList.add('out');setTimeout(()=>el.remove(),100)}pk.btn.setAttribute('aria-expanded','false');pk=null}}
function openPicker(btn){
  const was=pk&&pk.btn===btn;closePicker();if(was)return;
  const t=TILES.find(x=>x.k===btn.dataset.k);if(t.fixed)return;
  const el=document.createElement('div');el.className='picker';el.setAttribute('role','listbox');
  const cur=S[t.k];
  const row=v=>`<button role="option" data-v="${v}" aria-checked="${String(cur===v)}"><span>${t.name(v)}</span>${CHECK}</button>`;
  if(t.fonts){
    const groups=FONT_GROUPS.filter(g=>!t.only||g[0]===t.only);
    el.innerHTML=(t.k==='head'?row('inherit'):'')+groups.map(([gl,list])=>`<div class="pl" role="presentation">${gl}</div>`+list.map(row).join('')).join('');
    el.style.maxHeight=(innerHeight-16)+'px';
    loadFonts(t.k==='head'?ALLF:groups.flatMap(g=>g[1]));
  }else
  el.innerHTML=t.vals().map(v=>row(v)+((t.k==='chart'||t.k==='theme')&&v==='Neutral'?'<hr class="sp">':'')).join('')+
    (t.custom?`<hr><label class="cu"><input type="color" value="${S.custom||'#e11d48'}" id="pkcolor"> Custom color…</label>`:'')+
    (t.rad?`<hr><label class="cu">Custom <input type="number" id="pkradius" min="0" max="48" step="2" value="${Math.round(parseFloat(S.radius)*16)}"> px</label>`:'');
  document.body.appendChild(el);
  const r=btn.getBoundingClientRect(),w=el.offsetWidth,h=el.offsetHeight;
  const pr=$('#panel').getBoundingClientRect();
  let left=pr.right+8;if(left+w>innerWidth-8)left=Math.max(8,pr.left-w-8);
  const top=Math.max(8,Math.min(r.top+8,innerHeight-h-8));
  el.style.left=left+'px';el.style.top=top+'px';
  el.style.setProperty('--o',(left>pr.left?'left ':'right ')+Math.max(0,Math.min(h,r.top+r.height/2-top))+'px');
  btn.setAttribute('aria-expanded','true');pk={el,btn,fonts:!!t.fonts};
  if(t.fonts){
    const c=el.querySelector('[aria-checked=true]');if(c)el.scrollTop=Math.max(0,c.offsetTop-el.clientHeight/2+16);
    const prev=e=>{const o=e.target.closest('button[data-v]');if(o)setFontVars({...S,[t.k]:o.dataset.v})};
    el.addEventListener('mouseover',prev);el.addEventListener('focusin',prev);
    el.addEventListener('mouseleave',()=>setFontVars(S));
  }
  el.addEventListener('click',e=>{
    const o=e.target.closest('button[data-v]');if(!o)return;
    S[t.k]=o.dataset.v;if(t.k==='theme')S.custom=null;
    if(t.k==='style')applyPack();
    apply();closePicker();
  });
  const rin=el.querySelector('#pkradius');
  if(rin){rin.addEventListener('input',()=>{const n=parseFloat(rin.value);if(!isFinite(n))return;S.radius=(Math.min(48,Math.max(0,n))/16)+'rem';apply();el.querySelectorAll('button[data-v]').forEach(o=>o.setAttribute('aria-checked',String(o.dataset.v===S.radius)))});rin.addEventListener('change',()=>{let n=parseFloat(rin.value);if(!isFinite(n))n=10;n=Math.min(48,Math.max(0,Math.round(n/2)*2));rin.value=n;S.radius=(n/16)+'rem';apply();el.querySelectorAll('button[data-v]').forEach(o=>o.setAttribute('aria-checked',String(o.dataset.v===S.radius)))});rin.addEventListener('keydown',e=>{if(e.key==='Enter')closePicker();e.stopPropagation()})}
  const c=el.querySelector('#pkcolor');
  if(c)c.addEventListener('input',e=>{S.custom=e.target.value;S.theme='Custom';apply()});
}
document.addEventListener('click',e=>{if(pk&&!pk.el.contains(e.target))closePicker()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePicker()});
$('#rows').addEventListener('scroll',closePicker);

/* custom selects inside the preview */
let sp=null;
function closeSel(){if(sp){const el=sp;el.classList.add('out');setTimeout(()=>el.remove(),100);sp=null}}
function openSel(sel){
  closeSel();
  const pv=$('#preview'),r=sel.getBoundingClientRect(),idx=sel.selectedIndex;
  const el=document.createElement('div');el.className='selpop';el.setAttribute('role','listbox');
  el.style.minWidth=r.width+'px';el.style.width='max-content';
  el.innerHTML=[...sel.options].map((o,n)=>`<div role="option" data-i="${n}" aria-selected="${n===idx}">${o.textContent}${CHECK}</div>`).join('');
  pv.appendChild(el);
  const h=el.offsetHeight;
  let top=r.top+(r.height-32)/2-6-idx*32;
  top=Math.max(8,Math.min(top,innerHeight-h-8));
  el.style.left=r.left+'px';el.style.top=top+'px';
  el.addEventListener('click',e=>{const d=e.target.closest('[data-i]');if(!d)return;sel.selectedIndex=+d.dataset.i;sel.dispatchEvent(new Event('change',{bubbles:true}));closeSel()});
  sp=el;
}
$('#preview').addEventListener('mousedown',e=>{const sel=e.target.closest('select');if(sel){e.preventDefault();sp?closeSel():openSel(sel)}});
$('#preview').addEventListener('keydown',e=>{const sel=e.target.closest&&e.target.closest('select');if(sel&&(e.key===' '||e.key==='Enter'||e.key==='ArrowDown')){e.preventDefault();openSel(sel)}});
document.addEventListener('mousedown',e=>{if(sp&&!sp.contains(e.target)&&!e.target.closest('select'))closeSel()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSel()});
window.addEventListener('scroll',closeSel,true);


/* apply */
function applyPack(){
  const old=$('#pack'),n=document.createElement('link');
  n.rel='stylesheet';n.href=PACK+S.style+'.cdn.min.css';
  n.onload=()=>{old.remove();n.id='pack'};old.after(n);
}
let morphT;
function morph(p){if(!apply.done){apply.done=1;return}p.classList.add('morph');clearTimeout(morphT);morphT=setTimeout(()=>p.classList.remove('morph'),420)}
function apply(){
  const p=$('#preview'),v=vars(S.dark);morph(p);
  Object.entries(v).forEach(([k,x])=>{p.style.setProperty('--'+k,x);p.style.setProperty('--color-'+k,'var(--'+k+')')});
  p.style.setProperty('--radius',S.radius);
  RSCALE.forEach(([k,m])=>p.style.setProperty('--radius-'+k,rscale(k,m)));
  setFontVars(S);
  loadFonts([S.sans,S.head,S.mono]);
  p.classList.toggle('dark',S.dark);
  p.dataset.rounded=parseFloat(S.radius)>0?'1':'0';
  document.documentElement.classList.toggle('dark',S.dark);
  /* menu settings -> every dropdown / select popup in the preview */
  { const inv=S.menu.startsWith('Inverted'),tr=S.menu.endsWith('Translucent'),base=inv?'var(--foreground)':'var(--popover)';
    p.style.setProperty('--mbg',tr?`color-mix(in oklab, ${base} 78%, transparent)`:base);
    p.style.setProperty('--mfg',inv?'var(--background)':'var(--popover-foreground)');
    p.style.setProperty('--mblur',tr?'blur(10px)':'none');
    p.style.setProperty('--mact-bg',S.accent==='Bold'?'var(--primary)':(inv?'color-mix(in oklab, var(--background) 16%, transparent)':'var(--accent)'));
    p.style.setProperty('--mact-fg',S.accent==='Bold'?'var(--primary-foreground)':'inherit'); }
  const hs=[800,1100,900,1300,750,1400].map(v=>+(v/14).toFixed(1));
  const bw=$('#bars');
  if(bw.children.length!==hs.length)bw.innerHTML=hs.map((h,i)=>`<i style="--i:${i};height:${h}%"></i>`).join('');
  [...bw.children].forEach(e=>e.style.background='var(--chart-2)');
  $('#code').textContent=exportText(etab);
  $$('.pill button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===S.view)));
  {const nv=$('#v'+S.view);if(apply.lv&&apply.lv!==S.view){nv.classList.remove('vin');void nv.offsetWidth;nv.classList.add('vin')}apply.lv=S.view}
  $('#v1').hidden=S.view!=='1';$('#v2').hidden=S.view!=='2';
  if(apply.rv!==S.view){const first=apply.rv===undefined;apply.rv=S.view;if(!first)requestAnimationFrame(()=>replayCharts(S.view))}
  syncTiles();
  renderIcons();
  if(window.v2Sync)v2Sync();
  { const L=ICONS[S.icons],col=v['muted-foreground'];
    const uri=(key,extra)=>{const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="${L.vb}" ${L.attrs.replace(/currentColor/g,col)} ${extra||''}>${L.icons[key].replace(/currentColor/g,col)}</svg>`;return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`};
    p.style.setProperty('--chevron-down-icon',uri('chevd'));p.style.setProperty('--chevron-down-icon-50',uri('chevd','opacity=".5"'));p.style.setProperty('--check-icon',uri('check')); }
  record();
}

function renderIcons(){
  const L=ICONS[S.icons]||ICONS.Lucide;
  document.querySelectorAll('svg[data-icon]').forEach(el=>{
    const inner=L.icons[el.dataset.icon];if(inner==null)return;
    ['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin'].forEach(a=>el.removeAttribute(a));
    el.setAttribute('viewBox',L.vb);
    L.attrs.replace(/([\w-]+)="([^"]*)"/g,(m,k,v)=>{el.setAttribute(k,v);return m});
    el.innerHTML=inner;
  });
}
/* undo / redo */
const snap=()=>{const {dark,view,...r}=S;return JSON.stringify(r)};
let hist=[],hi=-1,restoring=false;
function record(){
  if(restoring)return;
  const s=snap();
  if(hi>=0&&hist[hi]===s){syncUndo();return}
  if(hi>=0){
    const a=JSON.parse(hist[hi]),b=JSON.parse(s);
    /* dragging the custom color picker: merge into one step */
    const isP=v=>RADII.some(r=>r[1]===v);
    const colorDrag=a.custom&&b.custom&&JSON.stringify({...a,custom:0})===JSON.stringify({...b,custom:0});
    const radiusType=!isP(a.radius)&&!isP(b.radius)&&JSON.stringify({...a,radius:0})===JSON.stringify({...b,radius:0});
    if((colorDrag||radiusType)&&hi===hist.length-1){hist[hi]=s;syncUndo();return}
  }
  hist=hist.slice(0,hi+1);hist.push(s);hi=hist.length-1;
  if(hist.length>100){hist.shift();hi--}
  syncUndo();
}
function syncUndo(){$('#undo').disabled=hi<=0;$('#redo').disabled=hi>=hist.length-1}
function go(d){
  const n=hi+d;if(n<0||n>=hist.length)return;
  hi=n;restoring=true;
  Object.assign(S,JSON.parse(hist[hi]));
  applyPack();apply();restoring=false;syncUndo();
  toast(d<0?'Undo':'Redo');
}
$('#reset').onclick=()=>{closePicker();const {dark,view}=S;S=Object.assign({},DEF,{dark,view});applyPack();apply();toast('Reset to defaults')};
$('#undo').onclick=()=>go(-1);
$('#redo').onclick=()=>go(1);
document.addEventListener('keydown',e=>{
  if(!(e.ctrlKey||e.metaKey)||e.altKey)return;
  const k=e.key.toLowerCase();
  if(k!=='z'&&k!=='y')return;
  if(e.target.matches&&e.target.matches('textarea,input:not([type=range]):not([type=checkbox]):not([type=color])'))return;
  e.preventDefault();
  go(k==='y'||e.shiftKey?1:-1);
});

/* actions */
function toast(msg){const t=$('#tip');t.textContent=msg;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),1400)}
function copy(text,msg){
  const fb=()=>{const a=document.createElement('textarea');a.value=text;document.body.appendChild(a);a.select();try{document.execCommand('copy');toast(msg)}catch(e){toast('Copy failed')}a.remove()};
  try{navigator.clipboard.writeText(text).then(()=>toast(msg),fb)}catch(e){fb()}
}
const pick=a=>a[Math.floor(Math.random()*a.length)];
$('#shuffle').onclick=()=>{
  Object.assign(S,{style:pick(STYLES),base:pick(Object.keys(BASES)),theme:pick(THEME_NAMES),custom:null,chart:pick(CHARTS),radius:pick(RADII)[1],sans:pick(SANS),head:pick(['inherit',...ALLF]),mono:pick(MONO),menu:pick(MENUS),accent:pick(ACCENTS),icons:pick(Object.keys(ICONS))});
  applyPack();apply();};
$('#mode').onclick=()=>{S.dark=!S.dark;apply();};
$$('.pill button').forEach(b=>b.onclick=()=>{S.view=b.dataset.v;apply()});
$('#presetBtn').onclick=()=>copy(presetCode(),'Preset code copied');
$('#getCode').onclick=()=>{$('#code').textContent=exportText(etab);showHowto();$('#dlg').showModal()};
function closeDlg(d){if(!d.open||d.classList.contains('out'))return;d.classList.add('out');setTimeout(()=>{d.classList.remove('out');d.close()},120)}
$$('dialog').forEach(d=>{d.addEventListener('cancel',e=>{e.preventDefault();closeDlg(d)});d.addEventListener('click',e=>{if(e.target===d)closeDlg(d)})});
$('#dclose').onclick=()=>closeDlg($('#dlg'));
$('#dlg').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
$$('#etabs button').forEach(b=>b.onclick=()=>{etab=b.dataset.e;$('#dnote').textContent=etab==='llm'?'Copies only the box above: setup rules, setup snippet and theme.css.':'Same variable names as shadcn/ui, so theme.css works in either.';showHowto();$$('#etabs button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#code').textContent=exportText(etab)});
$('#copyCode').onclick=()=>copy(exportText(etab),'Copied');
$('#openBtn').onclick=e=>{
  e.stopPropagation();closePicker();
  const el=document.createElement('div');el.className='picker';
  el.innerHTML='<div class="openbox"><input id="pin" placeholder="Paste preset code" spellcheck="false"><button style="width:auto;padding:7px 12px" id="pgo">Open</button></div>';
  document.body.appendChild(el);
  const r=e.currentTarget.getBoundingClientRect();
  el.style.left=($('#panel').getBoundingClientRect().right+8)+'px';el.style.top=Math.max(8,r.top-8)+'px';
  pk={el,btn:e.currentTarget};
  const go=()=>{if(loadPreset($('#pin').value)){closePicker()}else toast('Not a valid preset code')};
  $('#pgo').onclick=go;$('#pin').addEventListener('keydown',ev=>{if(ev.key==='Enter')go()});$('#pin').focus();
};


/* showcase extras */
const NAV={Overview:[['Analytics','chart'],['Transactions','card'],['Investments','trend'],['Accounts','bank'],['Spending','clock']],
 Planning:[['Documents','file'],['Budget','wallet'],['Reports','chart'],['Goals','target'],['Calendar','calendar']],
 Support:[['Help Center','help'],['Docs','book'],['Contact Us','mail'],['Status','pulse'],['Community','users']],
 Account:[['Profile','user'],['Billing','card'],['Notifications','bell'],['Security','shield'],['Appearance','palette']]};
/* sample QR (decorative placeholder, not a real code) */
(()=>{const N=25;let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)&0x7fffffff)/0x7fffffff;let d='';
  const finder=(x,y)=>x<8&&y<8||x>=N-8&&y<8||x<8&&y>=N-8;
  const fp=(x,y)=>{const ox=x<8?0:N-7,oy=y<8?0:N-7;const lx=x-ox,ly=y-oy;if(lx<0||lx>6||ly<0||ly>6)return false;return lx==0||lx==6||ly==0||ly==6||(lx>=2&&lx<=4&&ly>=2&&ly<=4)};
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const on=finder(x,y)?fp(x,y):rnd()>.52;if(on)d+=`M${x} ${y}h1v1h-1z`}
  $('#qr1').innerHTML=`<svg viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges"><path d="${d}" fill="#111"/></svg>`})();

/* v1 charts (decorative placeholders) */
function drawV1(){
  $$('#v1 .spk').forEach(sv=>{const v=sv.dataset.v.split(',').map(Number),mx=Math.max(...v),mn=Math.min(...v);
    const pts=v.map((x,i)=>(i*60/(v.length-1)).toFixed(1)+' '+(24-(x-mn)/((mx-mn)||1)*20).toFixed(1));
    sv.innerHTML=`<path d="M${pts.join('L')}" fill="none" stroke="var(--chart-2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`});
  $$('#v1 .bars2').forEach(sv=>{const v=sv.dataset.v.split(',').map(Number),mx=Math.max(...v),w=280/v.length;
    sv.setAttribute('preserveAspectRatio','none');sv.innerHTML=v.map((x,i)=>`<rect style="--i:${i}" x="${(i*w+3).toFixed(1)}" y="${(40-x/mx*38).toFixed(1)}" width="${(w-6).toFixed(1)}" height="${(x/mx*38).toFixed(1)}" rx="4" fill="var(--chart-2)"/>`).join('')});
  const g=$('#gauge');if(g){const R=80,cx=100,cy=100,a=Math.PI*.8,ex=cx-R*Math.cos(a),ey=cy-R*Math.sin(a);
    g.innerHTML=`<path d="M${cx-R} ${cy}A${R} ${R} 0 0 1 ${cx+R} ${cy}" fill="none" stroke="var(--muted)" stroke-width="14" stroke-linecap="round"/><path class="gauge-val" pathLength="100" d="M${cx-R} ${cy}A${R} ${R} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="var(--chart-2)" stroke-width="14" stroke-linecap="round"/>`}
  const pu=$('#area1');if(pu){const v=[1.2,2.8,3.1,2.4,3.4,2.9,3.8,3.2],H=120,st=280/v.length,bw=st*.788;
    pu.innerHTML=v.map((x,i)=>{const h=x/3.8*(H-4);return `<rect style="--i:${i}" x="${(i*st+(st-bw)/2).toFixed(2)}" y="${(H-h).toFixed(2)}" width="${bw.toFixed(2)}" height="${h.toFixed(2)}" rx="4" fill="var(--chart-2)"/>`}).join('')}
  const sp=$('#area2');if(sp){const v=[412,438,395,450,420,462],W=280,H=110,X=i=>i*W/(v.length-1),Y=x=>H-(H-8)*x/600;
    const P=v.map((x,i)=>[X(i),Y(x)]),n=P.length,dx=W/(n-1),sl=[];
    for(let i=0;i<n-1;i++)sl.push((P[i+1][1]-P[i][1])/dx);
    const m=P.map((_,i)=>i===0?sl[0]:i===n-1?sl[n-2]:(sl[i-1]*sl[i]<=0?0:(sl[i-1]+sl[i])/2));
    for(let i=0;i<n-1;i++){if(sl[i]===0){m[i]=m[i+1]=0;continue}const a=m[i]/sl[i],b=m[i+1]/sl[i],h=Math.hypot(a,b);if(h>3){const t=3/h;m[i]=t*a*sl[i];m[i+1]=t*b*sl[i]}}
    let d='M'+P[0][0].toFixed(2)+','+P[0][1].toFixed(2);
    for(let i=0;i<n-1;i++){const x0=P[i][0],x1=P[i+1][0],c=dx/3;d+=`C${(x0+c).toFixed(2)},${(P[i][1]+m[i]*c).toFixed(2)},${(x1-c).toFixed(2)},${(P[i+1][1]-m[i+1]*c).toFixed(2)},${x1.toFixed(2)},${P[i+1][1].toFixed(2)}`}
    sp.style.overflow='visible';
    sp.innerHTML=`<defs><linearGradient id="fillPrice2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--chart-2)" stop-opacity=".3"/><stop offset="100%" stop-color="var(--chart-2)" stop-opacity=".05"/></linearGradient></defs><g class="rv"><path d="${d}L${W},${H}L0,${H}Z" fill="url(#fillPrice2)"/><path d="${d}" fill="none" stroke="var(--chart-2)" stroke-width="2"/></g><circle class="adot" r="4" fill="var(--chart-2)" stroke="#fff" stroke-width="2" style="display:none"/>`;
    sp._pts=P}
}
document.addEventListener('click',e=>{const t=e.target.closest('#v1 .tablist button');if(!t)return;t.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',String(b===t)))});
document.addEventListener('click',e=>{const t=e.target.closest('#v1 .tgl .btn');if(!t)return;t.parentElement.querySelectorAll('.btn').forEach(b=>b.setAttribute('aria-pressed',String(b===t)))});

/* interactions */
document.addEventListener('click',e=>{
  const sm=e.target.closest('#preview details>summary');if(!sm)return;
  const d=sm.parentElement;e.preventDefault();
  if(d._a){d._a.cancel();d._a=null}
  const opening=!d.open;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){d.open=opening;return}
  d.style.boxSizing='border-box';
  const cs=getComputedStyle(d),edge=['paddingTop','paddingBottom','borderTopWidth','borderBottomWidth'].reduce((n,k)=>n+(parseFloat(cs[k])||0),0);
  const closedH=sm.getBoundingClientRect().height+edge;
  if(opening)d.open=true;
  const fullH=opening?d.offsetHeight:d.offsetHeight;
  d.style.overflow='hidden';
  const a=d.animate([{height:(opening?closedH:fullH)+'px'},{height:(opening?fullH:closedH)+'px'}],{duration:200,easing:'ease-out'});
  d._a=a;
  const done=()=>{d.style.overflow='';d.style.boxSizing='';d._a=null};
  a.onfinish=()=>{done();if(!opening)d.open=false};
  a.oncancel=done;
});
/* sliders: Basecoat paints the filled track from --slider-value (its range.js does this) */
function updRange(el){const mn=el.min===''?0:+el.min,mx=el.max===''?100:+el.max,v=+el.value;el.style.setProperty('--slider-value',(mx===mn?0:(v-mn)/(mx-mn)*100)+'%');if(el.id==='payout')$('#payoutVal').textContent='$'+v.toFixed(2)}
$$('input[type=range]').forEach(updRange);
document.addEventListener('input',e=>{if(e.target.matches&&e.target.matches('input[type=range]'))updRange(e.target)});
buildTiles();apply();
drawV1();


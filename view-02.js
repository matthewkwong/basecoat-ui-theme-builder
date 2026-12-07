/* ===== view 02 : copy of shadcn's real preview page ===== */
(function(){
document.querySelectorAll('#v2 input:not([type=checkbox]):not([type=radio]):not([role=switch]),#v2 textarea,#v2 select').forEach(function(e){if(e.closest('.input-group'))return;e.classList.add(e.tagName==='TEXTAREA'?'textarea':e.tagName==='SELECT'?'select':'input')});
const NS='http://www.w3.org/2000/svg';
const mk=(t,a,p)=>{const n=document.createElementNS(NS,t);for(const k in a)n.setAttribute(k,a[k]);if(p)p.appendChild(n);return n};
const root=$('#v2');if(!root)return;
const C=i=>`var(--chart-${i})`;
const MO=['Jan','Feb','Mar','Apr','May','Jun'],MOF=['January','February','March','April','May','June'];
const DK=[186,305,237,73,209,214],MB=[80,200,120,190,130,140];
const topR=(x,y,w,h,r)=>{r=Math.min(r,w/2,h);return `M${x},${y+h}V${y+r}A${r},${r} 0 0 1 ${x+r},${y}H${x+w-r}A${r},${r} 0 0 1 ${x+w},${y+r}V${y+h}Z`};

/* ---------- charts ---------- */
(()=>{ /* traffic channels: grouped bars */
  const s=$('#cTraffic svg');if(!s)return;
  [8,54.5,101].forEach(y=>mk('line',{x1:0,x2:283,y1:y,y2:y,stroke:'var(--border)','stroke-dasharray':'3 3'},s));
  MO.forEach((m,i)=>{const bx=i*47.1667;
    [[DK,5.58,1],[MB,20.58,2]].forEach(([d,off,c])=>{const h=d[i]/3.44;mk('path',{class:'bx',style:`--i:${i}`,d:topR(bx+off,101-h,16,h,6),fill:C(c)},s)});
    const t=mk('text',{x:bx+23.58,y:120,'text-anchor':'middle'},s);t.textContent=m});
})();
(()=>{ /* sleep: stacked bars */
  const s=$('#cSleep svg');if(!s)return;const u=128/12;
  [[0,6,0],[4,2,0],[8,0,2],[6,1,3],[2,4,6],[5,2,4],[3,5,2],[1,7,3],[0,4,5]].forEach((d,i)=>{
    const g=mk('g',{class:'bx',style:`--i:${i}`},s);let y=128;const x=7+i*31.44;
    d.forEach((n,k)=>{if(!n)return;const h=n*u;y-=h;
      if(k===2)mk('path',{d:topR(x,y,16,h,2),fill:C(3)},g);else mk('rect',{x,y,width:16,height:h,fill:C(k+1)},g)})});
})();
const DON=[['Chrome',275,1],['Safari',200,2],['Firefox',287,3],['Edge',173,4]];
(()=>{ /* browser share: donut */
  const s=$('#cBrowser svg');if(!s)return;const cx=95,cy=81,R=60.8,r=50,T=935;let a0=0;
  const g=mk('g',{class:'dn'},s);
  DON.forEach(([n,v,c],i)=>{const a1=a0+v/T*2*Math.PI,P=(a,rd)=>[cx+rd*Math.cos(a),cy-rd*Math.sin(a)];
    const [x0,y0]=P(a0,R),[x1,y1]=P(a1,R),[x2,y2]=P(a1,r),[x3,y3]=P(a0,r),L=a1-a0>Math.PI?1:0;
    mk('path',{d:`M${x0},${y0}A${R},${R} 0 ${L} 0 ${x1},${y1}L${x2},${y2}A${r},${r} 0 ${L} 1 ${x3},${y3}Z`,fill:C(c)},g);a0=a1});
  const t1=mk('text',{x:95,y:79,'text-anchor':'middle','dominant-baseline':'middle',style:'font:700 24px var(--font-sans);fill:var(--foreground)'},s);t1.textContent='935';
  const t2=mk('text',{x:95,y:99,'text-anchor':'middle','dominant-baseline':'middle'},s);t2.textContent='Visitors';
})();
const AN=[47.3,5.3,29.3,87.2,39.2,37.4],VS_PATH='M0,83.887C21.533,53.692,43.067,23.497,64.6,14.719C86.133,5.941,107.667,18.58,129.2,54.244C150.733,89.908,172.267,148.596,193.8,149.569C215.333,150.541,236.867,93.797,258.4,70.519C279.933,47.24,301.467,57.426,323,67.613';
const VS=[83.887,14.719,54.244,149.569,70.519,67.613];
(()=>{ /* analytics: linear area */
  const s=$('#cAnalytics svg');if(!s)return;
  const d='M'+AN.map((y,i)=>(i*64.6).toFixed(1)+','+y).join('L');
  const g=mk('g',{class:'rv'},s);
  mk('path',{d:d+'L323,113L0,113Z',fill:C(1),'fill-opacity':.4},g);mk('path',{d,fill:'none',stroke:C(1),'stroke-width':1},g);
})();
(()=>{ /* visitors: monotone area */
  const s=$('#cVisitors svg');if(!s)return;
  const g=mk('g',{class:'rv'},s);
  mk('path',{d:VS_PATH+'L323,192L0,192Z',fill:C(1),'fill-opacity':.15},g);mk('path',{d:VS_PATH,fill:'none',stroke:C(1),'stroke-width':2},g);
})();

/* ---------- chart tooltips (recharts / shadcn ChartTooltip spec) ---------- */
function mkTip(box,svg,cfg){
  const tw=document.createElement('div');tw.className='ctw';
  tw.innerHTML='<div class="ctt'+(cfg.head?' m':'')+'"></div>';box.appendChild(tw);const bx=tw.firstChild;
  const dot=cfg.pts?mk('circle',{class:'adot',r:4,fill:cfg.dot,stroke:'#fff','stroke-width':2,style:'display:none'},svg):null;
  let vis=false,last=-1;
  const hide=()=>{vis=false;last=-1;tw.style.visibility='hidden';if(dot)dot.style.display='none'};
  svg.addEventListener('mouseleave',hide);
  svg.addEventListener('mousemove',e=>{
    const r=svg.getBoundingClientRect(),pr=box.getBoundingClientRect(),k=r.width/cfg.W;
    const x=Math.min(Math.max(e.clientX-r.left,0),r.width),y=e.clientY-r.top;
    const hit=cfg.hit(x/k,y/k);if(!hit){hide();return}
    if(hit.i!==last){last=hit.i;
      bx.innerHTML=(cfg.head?`<div class="cth">${cfg.head(hit.i)}</div>`:'')+cfg.rows(hit.i).map(o=>`<div class="ctrow"><i class="cts" style="background:${o.c}"></i><div class="ctr"><span class="ctl">${o.l}</span><span class="ctv">${o.v}</span></div></div>`).join('')}
    if(dot){dot.setAttribute('cx',cfg.pts[hit.i][0]);dot.setAttribute('cy',cfg.pts[hit.i][1]);dot.style.display=''}
    const W=r.width,H=r.height,w=bx.offsetWidth,h=bx.offsetHeight,ax=hit.ax*k;
    let tx=ax+10,ty=y+10;
    if(tx+w>W)tx=ax-w-10;if(tx<0)tx=0;
    if(ty+h>H)ty=y-h-10;if(ty<0)ty=0;
    const ox=r.left-pr.left,oy=r.top-pr.top;
    if(!vis){tw.style.transition='none';tw.style.transform=`translate(${ox+tx}px,${oy+ty}px)`;void tw.offsetWidth;tw.style.transition='';tw.style.visibility='visible';vis=true}
    else tw.style.transform=`translate(${ox+tx}px,${oy+ty}px)`;
  });
}
const band=(n,W)=>x=>{const i=Math.min(n-1,Math.floor(x/W*n));return{i,ax:(i+.5)/n*W}};
const pt=(n,W)=>x=>{const i=Math.round(x/W*(n-1));return{i,ax:i/(n-1)*W}};
mkTip($('#cTraffic'),$('#cTraffic svg'),{W:283,hit:band(6,283),head:i=>MOF[i],rows:i=>[{c:C(1),l:'Desktop',v:DK[i]},{c:C(2),l:'Mobile',v:MB[i]}]});
mkTip($('#cBrowser'),$('#cBrowser svg'),{W:190,
  hit:(x,y)=>{const dx=x-95,dy=81-y,rd=Math.hypot(dx,dy);if(rd<50||rd>60.8)return null;
    let a=Math.atan2(dy,dx);if(a<0)a+=2*Math.PI;let acc=0;const f=a/(2*Math.PI)*935;
    for(let i=0;i<4;i++){acc+=DON[i][1];if(f<=acc)return{i,ax:x}}return{i:3,ax:x}},
  rows:i=>[{c:C(DON[i][2]),l:DON[i][0],v:DON[i][1]}]});
mkTip($('#cAnalytics'),$('#cAnalytics svg'),{W:323,hit:pt(6,323),dot:C(1),pts:AN.map((y,i)=>[i*64.6,y]),rows:i=>[{c:C(1),l:'Visitors',v:DK[i]}]});
mkTip($('#cVisitors'),$('#cVisitors svg'),{W:323,hit:pt(6,323),dot:C(1),pts:VS.map((y,i)=>[i*64.6,y]),head:i=>MOF[i],rows:i=>[{c:C(1),l:'Desktop',v:DK[i]}]});

/* ---------- dropdown menus ---------- */
let cm=null;
function closeMenu(){if(!cm)return;const{el,tr}=cm;tr.setAttribute('aria-expanded','false');el.classList.add('out');setTimeout(()=>el.remove(),100);cm=null}
function openMenu(tr,spec,o){
  o=o||{};if(cm&&cm.tr===tr){closeMenu();return}closeMenu();hideTip();
  const m=document.createElement('div');m.className='ddm';m.setAttribute('role','menu');if(o.w)m.style.width=o.w+'px';
  m.innerHTML=spec.map(x=>x.sep?'<div class="msep" role="separator"></div>':x.lab?`<div class="ml2">${x.lab}</div>`:
    `<div class="mi${x.dst?' dst':''}" role="menuitem" tabindex="-1">${x.ic?`<svg class="ico" data-icon="${x.ic}" width="16" height="16" aria-hidden="true"></svg>`:''}${x.t}</div>`).join('');
  $('#preview').appendChild(m);renderIcons();
  const r=tr.getBoundingClientRect(),w=m.offsetWidth,h=m.offsetHeight;
  let left=o.align==='start'?r.left:r.right-w,top=r.bottom+4,org=o.align==='start'?'top left':'top right';
  left=Math.max(8,Math.min(left,innerWidth-w-8));
  if(top+h>innerHeight-8){top=Math.max(8,r.top-4-h);org=org.replace('top','bottom')}
  m.style.left=left+'px';m.style.top=top+'px';m.style.setProperty('--o',org);
  tr.setAttribute('aria-expanded','true');cm={el:m,tr};
  m.addEventListener('click',e=>{if(e.target.closest('.mi')){const t=tr;closeMenu();t.focus()}});
  m.addEventListener('mouseover',e=>{const i=e.target.closest('.mi');m.querySelectorAll('.act').forEach(a=>a.classList.remove('act'));if(i)i.classList.add('act')});
  m.addEventListener('mouseleave',()=>m.querySelectorAll('.act').forEach(a=>a.classList.remove('act')));
  if(o.kbd){const f=m.querySelector('.mi');if(f)f.classList.add('act')}
}
document.addEventListener('mousedown',e=>{if(cm&&!cm.el.contains(e.target)&&!cm.tr.contains(e.target))closeMenu()});
document.addEventListener('keydown',e=>{
  if(!cm)return;
  const items=[...cm.el.querySelectorAll('.mi')],cur=items.findIndex(i=>i.classList.contains('act'));
  if(e.key==='Escape'){e.preventDefault();const t=cm.tr;closeMenu();t.focus();return}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const n=e.key==='ArrowDown'?(cur+1)%items.length:(cur<=0?items.length-1:cur-1);items.forEach(i=>i.classList.remove('act'));items[n].classList.add('act')}
  else if(e.key==='Enter'||e.key===' '){if(cur>=0){e.preventDefault();items[cur].click()}}
  else if(e.key==='Tab')closeMenu();
});
window.addEventListener('scroll',()=>{if(cm)closeMenu()},true);
window.addEventListener('resize',()=>{if(cm)closeMenu()});
const M_CHEV=[{lab:'Quick Actions'},{t:'Mute Conversation'},{t:'Mark as Read'},{t:'Block User'},{sep:1},{lab:'Conversation'},{t:'Share Conversation'},{t:'Copy Conversation'},{t:'Report Conversation'},{sep:1},{t:'Delete Conversation',dst:1}];
const M_CS=[{t:'New with options...',ic:'plus'},{t:'Configure container',ic:'container'},{t:'Set up prebuilds',ic:'zap'},{sep:1},{t:'Manage codespaces',ic:'server'},{t:'Share deep link',ic:'share'},{t:'What are codespaces?',ic:'info'}];
const trig=(id,spec,o)=>{const b=$(id);if(!b)return;
  b.addEventListener('click',()=>openMenu(b,spec,o));
  b.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();openMenu(b,spec,Object.assign({kbd:1},o))}})};
trig('#bgChev',M_CHEV,{align:'end'});
trig('#csMore',M_CS,{align:'end',w:220});

/* ---------- tooltips ---------- */
let tp=null;
function hideTip(){if(!tp)return;const d=tp;tp=null;d.classList.add('out');setTimeout(()=>d.remove(),100)}
function showTip(t){
  if(tp&&tp._t===t)return;hideTip();if(cm)return;
  const d=document.createElement('div');d.className='xtip';d.textContent=t.dataset.tip;d._t=t;$('#preview').appendChild(d);
  const r=t.getBoundingClientRect(),w=d.offsetWidth;
  d.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';d.style.top=(r.bottom+8)+'px';tp=d;
}
root.addEventListener('mouseover',e=>{const t=e.target.closest('[data-tip]');if(t)showTip(t)});
root.addEventListener('mouseout',e=>{const t=e.target.closest('[data-tip]');if(t&&!t.contains(e.relatedTarget))hideTip()});
root.addEventListener('focusin',e=>{const t=e.target.closest('[data-tip]');if(t&&e.target.matches(':focus-visible'))showTip(t)});
root.addEventListener('focusout',hideTip);
root.addEventListener('mousedown',hideTip);

/* ---------- dialogs, tabs, toggles, copy ---------- */
const dlg=(btn,d)=>{const b=$(btn);if(b)b.onclick=()=>$(d).showModal()};
dlg('#fbBtn','#dFb');dlg('#adBtn','#dAd');
$$('#dFb [data-close],#dAd [data-close]').forEach(b=>b.addEventListener('click',()=>closeDlg(b.closest('dialog'))));
document.addEventListener('click',e=>{
  let t=e.target.closest('#v2 .tlist [role=tab]');
  if(t){const x=t.closest('.tabx');t.parentElement.querySelectorAll('[role=tab]').forEach(b=>b.setAttribute('aria-selected',String(b===t)));
    x.querySelectorAll(':scope>.tpanel').forEach(p=>p.hidden=p.dataset.tp!==t.dataset.t);return}
  t=e.target.closest('#v2 .llist [role=tab]');
  if(t){const x=t.closest('.ltabs');t.parentElement.querySelectorAll('[role=tab]').forEach(b=>b.setAttribute('aria-selected',String(b===t)));
    x.querySelectorAll('.lpanel').forEach(p=>p.hidden=p.dataset.lp!==t.dataset.lt);return}
  t=e.target.closest('#v2 .tg');
  if(t){t.parentElement.querySelectorAll('.tg').forEach(b=>b.setAttribute('aria-pressed',String(b===t)));return}
  t=e.target.closest('#v2 [data-copy]');
  if(t){const v=t.closest('.input-group').querySelector('input').value;copy(v,'Copied');
    const s=t.querySelector('svg');if(s){s.dataset.icon='check';renderIcons();clearTimeout(t._c);t._c=setTimeout(()=>{s.dataset.icon='copy';renderIcons()},1500)}}
});
document.addEventListener('keydown',e=>{
  const t=e.target.closest&&e.target.closest('#v2 [role=tablist] [role=tab]');if(!t)return;
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
  const bs=[...t.parentElement.querySelectorAll('[role=tab]')],n=bs[(bs.indexOf(t)+(e.key==='ArrowRight'?1:bs.length-1))%bs.length];
  e.preventDefault();n.focus();n.click();
});

/* ---------- live audio waveform ---------- */
(()=>{
  const cv=$('#wave');if(!cv)return;const g=cv.getContext('2d');
  let mode='idle',raf=0,levels=[],stream=null,ac=null,an=null,buf=null,t0=0,lastPush=0;
  const BW=6,GAP=4,N=Math.floor(cv.width/(BW+GAP));
  const col=()=>getComputedStyle(cv).color;
  cv.style.color='var(--foreground)';
  const paint=(arr)=>{g.clearRect(0,0,cv.width,cv.height);g.fillStyle=col();g.globalAlpha=.9;const H=cv.height;
    for(let i=0;i<N;i++){const v=Math.max(.04,arr[i]||0),h=Math.max(4,v*H*.9),x=i*(BW+GAP),y=(H-h)/2;
      g.beginPath();if(g.roundRect)g.roundRect(x,y,BW,h,3);else g.rect(x,y,BW,h);g.fill()}};
  const staticPat=Array.from({length:N},(_,i)=>{const x=i/N;return .18+.55*Math.abs(Math.sin(x*Math.PI*3.2))*(.55+.45*Math.sin(x*Math.PI*9+1))});
  const level=()=>{if(an){an.getByteTimeDomainData(buf);let s=0;for(let i=0;i<buf.length;i++){const v=(buf[i]-128)/128;s+=v*v}return Math.min(1,Math.sqrt(s/buf.length)*4)}
    const t=(performance.now()-t0)/1000;return Math.max(.05,Math.min(1,.28+.3*Math.sin(t*2.1)+.22*Math.sin(t*5.3+1)+.18*(Math.random()-.5)))};
  const loop=ts=>{
    if(mode==='live'){if(ts-lastPush>45){levels.push(level());if(levels.length>N)levels.shift();lastPush=ts}paint(levels.concat(Array(Math.max(0,N-levels.length)).fill(0)).slice(0,N))}
    else if(mode==='static')paint(staticPat);else paint([]);
    raf=requestAnimationFrame(loop)};
  const stop=()=>{mode='idle';levels=[];if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}if(ac){try{ac.close()}catch(e){}ac=null}an=null};
  $('#waveStart').onclick=async()=>{stop();t0=performance.now();mode='live';
    try{stream=await navigator.mediaDevices.getUserMedia({audio:true});ac=new (window.AudioContext||window.webkitAudioContext)();const s=ac.createMediaStreamSource(stream);an=ac.createAnalyser();an.fftSize=512;buf=new Uint8Array(an.fftSize);s.connect(an)}catch(e){an=null}};
  $('#waveStop').onclick=()=>stop();
  $('#waveStatic').onclick=()=>{stop();mode='static'};
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){if(!raf)raf=requestAnimationFrame(loop)}else{cancelAnimationFrame(raf);raf=0}}));io.observe(cv);
})();

/* ---------- live bits ---------- */
document.querySelectorAll('#v2 .sld').forEach(function(sl){
  var mn=+sl.getAttribute('aria-valuemin'),mx=+sl.getAttribute('aria-valuemax');
  function set(v){v=Math.max(mn,Math.min(mx,v));sl.setAttribute('aria-valuenow',v);sl.style.setProperty('--p',((v-mn)/(mx-mn)*100)+'%');}
  function fromX(x){var r=sl.getBoundingClientRect();set(mn+(x-r.left)/r.width*(mx-mn));}
  sl.addEventListener('pointerdown',function(e){sl.setPointerCapture(e.pointerId);sl.classList.add('drag');sl.focus({preventScroll:true});fromX(e.clientX);});
  sl.addEventListener('pointermove',function(e){if(sl.classList.contains('drag'))fromX(e.clientX);});
  var up=function(){sl.classList.remove('drag');};
  sl.addEventListener('pointerup',up);sl.addEventListener('pointercancel',up);
  sl.addEventListener('keydown',function(e){var v=+sl.getAttribute('aria-valuenow'),st=(mx-mn)/100;
    if(e.key==='ArrowRight'||e.key==='ArrowUp'){set(v+st);e.preventDefault();}
    else if(e.key==='ArrowLeft'||e.key==='ArrowDown'){set(v-st);e.preventDefault();}
    else if(e.key==='Home'){set(mn);e.preventDefault();}
    else if(e.key==='End'){set(mx);e.preventDefault();}});
});
window.v2Sync=function(){
  const a=$('#tyTitle');if(!a)return;
  a.textContent=cap(S.style)+' - '+S.sans;
  $('#hdLab').textContent=(S.head==='inherit'?'Inherit':S.head)+' - '+S.sans;
};
v2Sync();
})();


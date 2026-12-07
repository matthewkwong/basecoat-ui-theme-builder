/* ===== chart tooltips (shadcn ChartTooltip / recharts spec) ===== */
(function(){
  const cfgs=[
    {el:'#bars',label:'Contribution',vals:[800,1100,900,1300,750,1400],kind:'band'},
    {el:'#v1 .bars2',label:'Activity',vals:[40,55,35,60,45,50,65,40,55,70,45,80],kind:'band'},
    {el:'#area1',label:'Usage (kW)',vals:[1.2,2.8,3.1,2.4,3.4,2.9,3.8,3.2],kind:'band'},
    {el:'#area2',label:'Price',vals:[412,438,395,450,420,462],kind:'point',dot:true}
  ];
  cfgs.forEach(c=>{
    const el=document.querySelector(c.el);if(!el)return;
    const par=el.parentElement;if(getComputedStyle(par).position==='static')par.style.position='relative';
    const tw=document.createElement('div');tw.className='ctw';
    tw.innerHTML='<div class="ctt"><i class="cts"></i><div class="ctr"><span class="ctl"></span><span class="ctv"></span></div></div>';
    par.appendChild(tw);
    const lab=tw.querySelector('.ctl'),val=tw.querySelector('.ctv'),sw=tw.querySelector('.cts'),box=tw.firstChild;
    lab.textContent=c.label;
    const dot=el.querySelector('.adot');
    let vis=false,last=-1;
    const hide=()=>{vis=false;last=-1;tw.style.visibility='hidden';const d=el.querySelector('.adot');if(d)d.style.display='none'};
    el.addEventListener('mouseleave',hide);
    el.addEventListener('mousemove',e=>{
      const r=el.getBoundingClientRect(),pr=par.getBoundingClientRect(),W=r.width,H=r.height,n=c.vals.length;
      const x=Math.min(Math.max(e.clientX-r.left,0),W),y=e.clientY-r.top;
      let i,ax;
      if(c.kind==='band'){i=Math.min(n-1,Math.floor(x/W*n));ax=(i+.5)/n*W}
      else{i=Math.round(x/W*(n-1));ax=i/(n-1)*W}
      sw.style.background='var(--chart-2)';
      val.textContent=c.vals[i];
      const d=el.querySelector('.adot');
      if(c.dot&&d&&el._pts){const vb=el.viewBox.baseVal,k=r.width/vb.width;d.setAttribute('cx',el._pts[i][0]);d.setAttribute('cy',el._pts[i][1]);d.style.display=''}
      const w=box.offsetWidth,h=box.offsetHeight;
      let tx=ax+10,ty=y+10;
      if(tx+w>W)tx=ax-w-10;if(tx<0)tx=0;
      if(ty+h>H)ty=y-h-10;if(ty<0)ty=0;
      const ox=r.left-pr.left,oy=r.top-pr.top;
      if(!vis){tw.style.transition='none';tw.style.transform=`translate(${ox+tx}px,${oy+ty}px)`;void tw.offsetWidth;tw.style.transition='';tw.style.visibility='visible';vis=true}
      else tw.style.transform=`translate(${ox+tx}px,${oy+ty}px)`;
    });
  });
})();

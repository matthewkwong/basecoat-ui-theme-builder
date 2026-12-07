/* Chart load animations + boot */
const CV='#bars,#v1 .bars2,#v1 .spk,#gauge,#area1,#area2,#preview .progress,#v2 .vc';
const cvIO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');cvIO.unobserve(en.target)}}),{threshold:.2}):null;
$$(CV).forEach(el=>{el.classList.add('cva');cvIO?cvIO.observe(el):el.classList.add('in')});
function replayCharts(view){if(!cvIO)return;$$(CV).forEach(el=>{if(!el.closest('#v'+view))return;cvIO.unobserve(el);el.classList.remove('in');void el.getBoundingClientRect();cvIO.observe(el)})}

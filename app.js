const eur=(x,d=0)=>isFinite(x)?x.toLocaleString('es-ES',{style:'currency',currency:'EUR',maximumFractionDigits:d,minimumFractionDigits:d}):'—';
const pct=(x,d=2)=>isFinite(x)?(x*100).toLocaleString('es-ES',{maximumFractionDigits:d,minimumFractionDigits:d})+' %':'—';
const num=(x,d=1)=>isFinite(x)?x.toLocaleString('es-ES',{maximumFractionDigits:d}):'—';
function val(id){const v=parseFloat(String(document.getElementById(id).value).replace(',','.'));return isFinite(v)?v:0}
function chart(el,data,fmt){if(!data||!data.length){el.innerHTML='';return}
 const W=600,H=220,pad=28,n=data.length,max=Math.max(...data.map(d=>d[1]),1),bw=(W-pad)/n;
 let s=`<svg viewBox="0 0 ${W} ${H+22}" role="img">`;
 data.forEach((d,i)=>{const h=(H-20)*d[1]/max,x=pad+i*bw+bw*0.12,w=bw*0.76;
  s+=`<rect x="${x}" y="${H-h}" width="${w}" height="${h}" rx="3" fill="var(--bar)"><title>${d[0]}: ${fmt(d[1])}</title></rect>`;
  if(n<=12||i%Math.ceil(n/10)==0||i==n-1)s+=`<text x="${x+w/2}" y="${H+15}" text-anchor="middle">${d[0]}</text>`});
 s+=`<text x="0" y="12">${fmt(max)}</text></svg>`;el.innerHTML=s}
function run(){const r=CALC(val);const out=document.getElementById('res');
 out.innerHTML=r.rows.map((x,i)=>`<div class="row${i==0?' big':''}"><span class="k">${x[0]}</span><span class="v">${x[1]}</span></div>`).join('');
 chart(document.getElementById('chart'),r.chart,r.chartFmt||eur);
 document.getElementById('charttitle').textContent=r.chart&&r.chart.length?(r.chartTitle||''):''}
document.querySelectorAll('input').forEach(i=>i.addEventListener('input',run));run();

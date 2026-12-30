const PHONE='910000000000'; // replace with the real number
const $$=s=>document.querySelectorAll(s),wa=t=>open('https://wa.me/'+PHONE+'?text='+encodeURIComponent(t));
let L=[];try{L=JSON.parse(localStorage.da||'[]')}catch(e){}
const BASE=new URL('.',document.currentScript.src).href;
const PNG={'Aqua V5 Sangria Maroon V112':'models/v5-maroon-v112.png','Aqua 4070 Blue 503':'models/4070-blue-503.png','Aqua Orca Blue':'models/orca-blue.png','Aqua 4070 Black 501':'models/4070-black-501.png','Aqua Orca Grey':'models/orca-grey.png','Aqua 4070 Bronze 902':'models/4070-bronze-902.png','Aqua 4070 White 504':'models/4070-white-504.png'};
const pic=n=>BASE+(PNG[n]||(/V5/.test(n)?'models/v5-maroon-v112.png':/4070/.test(n)?'models/4070-blue-503.png':/UV/i.test(n)?'uv.jpg':/gravity/i.test(n)?'grav.jpg':/commercial|industrial/i.test(n)?'com.jpg':/filter|membrane|lamp/i.test(n)?'s2.jpg':'ro.jpg'));
function draw(){const c=L.reduce((a,i)=>a+i.q,0);$$('.count').forEach(e=>e.textContent=c);
const html=L.map((i,k)=>`<div class="ci"><img src="${pic(i.n)}" alt=""><div><b>${i.n}</b><span class="qty"><button data-q="${k},-1" aria-label="Decrease">−</button>${i.q}<button data-q="${k},1" aria-label="Increase">+</button></span></div><button class="rm" data-q="${k},${-i.q}">Remove</button></div>`).join('');
const items=document.getElementById('items');items.innerHTML=html?html+`<div class="ct"><span>Total items</span><b>${c}</b></div><p class="small">We confirm prices on WhatsApp.</p>`:'<div class="ce"><b>Your cart is empty</b><p>Add a purifier or spare to get a price.</p></div>';
const s=document.getElementById('sum');if(s)s.innerHTML=items.innerHTML;const b=document.getElementById('send');if(b)b.hidden=!c;
try{localStorage.da=JSON.stringify(L)}catch(e){}}
document.addEventListener('click',e=>{const t=e.target.closest('[data-add],[data-q],[data-wa],[data-call],[data-send],#send');if(!t)return;e.preventDefault();const d=t.dataset;
if(d.add){const keep='keep'in d;const i=L.find(x=>x.n==d.add);i?i.q++:L.push({n:d.add,q:1});if(!keep)t.textContent='Added to cart';const o=document.getElementById('cart');if(o&&window.bootstrap)bootstrap.Offcanvas.getOrCreateInstance(o).show()}
if(d.q){const[k,v]=d.q.split(',').map(Number);L[k].q+=v;if(!L[k].q)L.splice(k,1)}
if('wa'in d)wa(d.wa||'Hello Deesh Aqua');if('call'in d)location.href='tel:+'+PHONE;
if((t.id=='send'||'send'in d)&&L.length)wa('Order enquiry:\n'+L.map(i=>i.n+' x '+i.q).join('\n'));draw()});
document.addEventListener('submit',e=>{e.preventDefault();wa([...new FormData(e.target)].filter(x=>x[1]).map(x=>x[0]=='Phone'?['Phone','+91 '+x[1]]:x).map(x=>x.join(': ')).join('\n'));location.href=e.target.dataset.next});
const el=i=>document.getElementById(i);
const io=new IntersectionObserver(a=>a.forEach(x=>{if(!x.isIntersecting)return;const s=x.target,d=s.dataset;
$$('.step').forEach(e=>e.classList.toggle('on',e==s));$$('.screen img').forEach((e,i)=>e.classList.toggle('on',i==d.i));
el('stat').textContent=d.s;el('note').textContent=d.n;el('flow').style.width=(+d.i+1)*25+'%';count(el('tds'),+d.t)}),{rootMargin:'-55% 0px -30% 0px'});
function count(e,to){clearInterval(e.t);let v=+e.textContent;e.t=setInterval(()=>{v+=Math.sign(to-v)*Math.min(15,Math.abs(to-v));e.textContent=v;if(v==to)clearInterval(e.t)},30)}
$$('.step').forEach(s=>io.observe(s));draw();
if(el('people')){const calc=()=>{const n=+el('people').value,l=Math.round(n*el('kind').value);el('pv').textContent=n;el('ltr').textContent=l;el('lph').textContent=Math.ceil(l/8/50)*50};
el('people').oninput=el('kind').onchange=calc;calc();el('quote').onclick=()=>wa('Bulk quote: '+el('kind').selectedOptions[0].text+', '+el('people').value+' people, about '+el('lph').textContent+' LPH')}
const spy=new IntersectionObserver(a=>a.forEach(x=>x.isIntersecting&&$$('.side a').forEach(l=>l.classList.toggle('on',l.hash=='#'+x.target.id))),{rootMargin:'-20% 0px -65% 0px'});$$('.qg').forEach(q=>spy.observe(q));
function tick(){const n=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'})),m=n.getHours()*60+n.getMinutes();el('clock').textContent='Madurai time '+n.toLocaleTimeString('en-IN');el('open').textContent=n.getDay()&&m>=570&&m<1200?'Open now':'Closed now';el('yr').textContent=n.getFullYear()}tick();setInterval(tick,1000);
document.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;$$('[data-f]').forEach(x=>x.classList.toggle('active',x==b));$$('[data-type]').forEach(c=>c.hidden=b.dataset.f!='all'&&c.dataset.type!=b.dataset.f)});
if(el('ppl')){const c=()=>{const k=document.querySelector('[name=kind]:checked'),n=+el('ppl').value,l=Math.round(n*k.value),p=Math.ceil(l/400)*50;el('pv2').textContent=n;el('ltr2').textContent=l;el('lph2').textContent=p;el('q2').dataset.wa='Bulk quote: '+k.dataset.n+', '+n+' people, about '+p+' LPH'};$$('[name=kind],#ppl').forEach(e=>e.oninput=c);c()}
const rail=document.querySelector('.rail');if(rail&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const move=()=>{const r=rail.getBoundingClientRect();rail.firstElementChild.style.height=Math.max(0,Math.min(r.height,innerHeight/2-r.top))+'px';
$$('[data-speed]').forEach(e=>{const b=e.parentElement.getBoundingClientRect();e.style.transform=innerWidth>767?`translateY(${(b.top+b.height/2-innerHeight/2)*e.dataset.speed}px)`:''})};addEventListener('scroll',()=>requestAnimationFrame(move),{passive:true});move()}
;(()=>{const r=document.getElementById('tds');if(!r)return;const g=id=>document.getElementById(id),f=()=>{const v=+r.value,p=g('nopow').checked;g('tdsv').textContent=v;
const x=v>500?['RO purifier','Dissolved salts are high, so RO is the usual choice.','ro.jpg','Domestic RO model']:v>200?['RO purifier','RO with mineral control is worth considering. A water test will confirm.','ro.jpg','Domestic RO model']:p?['Gravity purifier','Low TDS and no power needed.','grav.jpg','Domestic Gravity model']:['UV / UF purifier','TDS is low, so UV or UF may be enough.','uv.jpg','Domestic UV / UF model'];
g('fd-n').textContent=x[0];g('fd-d').textContent=x[1]+(p&&v>200?' RO needs power, so ask us about backup.':'');g('fd-img').src=BASE+x[2];g('fd-add').dataset.add=x[3]};r.oninput=g('nopow').onchange=f;f()})();
;(()=>{const s=document.querySelector('.wh');if(!s)return;const q=a=>[...s.querySelectorAll(a)],btn=q('.wh-s'),dim=q('.dim'),art=s.querySelector('.wh-art'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let last=-1;
const set=i=>{if(i==last)return;last=i;btn.forEach((e,k)=>{e.classList.toggle('on',k==i);e.classList.toggle('done',k<i)});art.classList.toggle('all',i==3);q('.wh-col').forEach((e,k)=>e.classList.toggle('on',k<=i))};
const move=()=>{const r=s.getBoundingClientRect();if(still||r.bottom<0||r.top>innerHeight)return;const p=Math.max(0,Math.min(1,-r.top/(r.height-innerHeight)));set(Math.min(3,Math.floor(p*4)));
q('.bub').forEach(e=>e.style.transform=`translateY(${p*e.dataset.s}px)`);art.style.transform=`translateY(${(0.5-p)*30}px) scale(${.96+p*.04})`};
btn.forEach((e,i)=>e.onclick=()=>still?set(i):scrollTo({top:scrollY+s.getBoundingClientRect().top+(s.offsetHeight-innerHeight)*(i+.5)/4,behavior:'smooth'}));
set(still?3:0);addEventListener('scroll',()=>requestAnimationFrame(move),{passive:true});move()})();
;(()=>{const s=document.querySelector('.s3');if(!s||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const li=[...s.querySelectorAll('.s3-ring li')],lim=x=>Math.max(0,Math.min(1,x)),last=li.length-1;let cur=0,mx=0,tx=0;s.classList.add('go');s.style.height=(100+last*55)+'vh';
s.addEventListener('pointermove',e=>{if(e.pointerType=='mouse')mx=e.clientX/innerWidth-.5});
(function frame(){requestAnimationFrame(frame);const r=s.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
cur+=(lim(-r.top/(r.height-innerHeight))-cur)*.08;tx+=(mx-tx)*.06;const pos=cur*last,gap=Math.min(innerWidth*.56,360);
li.forEach((e,i)=>{const d=i-pos,n=Math.abs(d);e.style.transform=`translate3d(calc(-50% + ${d*gap}px),0,${-Math.min(n,3)*260}px) rotateY(${-d*24+tx*16}deg)`;e.style.opacity=lim(1-n*.33);e.style.zIndex=10-Math.round(n*2);e.style.setProperty('--f',lim(1-n));e.inert=n>.6});})()})();
;(()=>{const m={'Aqua V5 Sangria Maroon V112':'models/v5-maroon-v112.png','Aqua V5 Blue V111':'models/v5-blue-v111.png','Aqua V5 Grey V113':'models/v5-grey-v113.png','Aqua V5 Silver V114':'models/v5-silver-v114.png','Aqua 4070 Blue 503':'models/4070-blue-503.png','Aqua 4070 Black 501':'models/4070-black-501.png','Aqua 4070 White 504':'models/4070-white-504.png','Aqua 4070 Grey 502':'models/4070-grey-502.png','Aqua 4070 Bronze 902':'models/4070-bronze-902.png','Aqua 4070 Sand 901':'models/4070-sand-901.png','Aqua Orca Blue':'models/orca-blue.png','Aqua Orca Grey':'models/orca-grey.png','Aqua Orca Wall':'models/orca-wall.png'};Object.assign(PNG,m);draw();
document.addEventListener('click',e=>{const b=e.target.closest('[data-s-f]');if(!b)return;const v=b.dataset.sF;$$('[data-s-f]').forEach(x=>x.classList.toggle('active',x==b));$$('.pl').forEach(p=>p.hidden=v&&p.dataset.s!=v)});
const q=document.getElementById('q2');if(q){const u=()=>{const l=+document.getElementById('lph2').textContent,c=[100,250,500,1000].find(x=>x>=l)||2000;$$('.plant-pick').forEach(p=>p.classList.toggle('sel',+p.dataset.lph==c));document.getElementById('bname').textContent=c==2000?'2000 LPH and above':c+' LPH';document.getElementById('bplace').textContent=document.querySelector('[name=kind]:checked').dataset.n};$$('[name=kind],#ppl').forEach(x=>x.addEventListener('input',u));u()}})();
;(()=>{const p=[...$$('.pl')];if(p.length<2)return;const w=document.createElement('div');p[0].before(w);w.append(...p);const t=document.createElement('div');t.className='vt';t.innerHTML='<button data-v="list">List</button><button data-v="grid">Grid</button>';w.before(t);
const set=v=>{w.className=v=='grid'?'pgrid':'';t.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v));try{localStorage.daView=v}catch(e){}};t.onclick=e=>{const b=e.target.closest('[data-v]');if(b)set(b.dataset.v)};let v='grid';try{v=localStorage.daView||v}catch(e){}set(v)})();

;(()=>{document.addEventListener('change',e=>{const c=e.target.closest('.jn');if(!c)return;const a=c.querySelectorAll('input'),n=c.querySelectorAll('input:checked').length;c.querySelector('u').style.width=n/a.length*100+'%';c.querySelector('small').textContent=n+' of '+a.length+' done'});
const t=document.createElement('button');t.type='button';t.className='totop';t.setAttribute('aria-label','Back to top');t.textContent='↑';document.body.append(t);const s=()=>t.classList.toggle('show',scrollY>500);addEventListener('scroll',s,{passive:true});s();t.onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})();

;document.addEventListener('click',e=>{const s=e.target.closest('.dx-sw'),w=document.getElementById('tp-wa');if(s&&w)w.dataset.wa='Price for Aqua 4070 '+s.dataset.name+', please'});

;document.addEventListener('input',e=>{if(e.target.id!='cbPhone')return;let d=e.target.value.replace(/\D/g,'');if(d.length>10)d=d.replace(/^(91|0)/,'');d=d.slice(0,10);e.target.value=d.length>5?d.slice(0,5)+' '+d.slice(5):d});

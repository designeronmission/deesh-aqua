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
const q=document.getElementById('q2');if(q){const picks=[...$$('.plant-pick')];let chosen=null;
const u=()=>{const by=id=>document.getElementById(id),l=+by('lph2').textContent,c=[100,250,500,1000].find(x=>x>=l)||2000,kind=document.querySelector('[name=kind]:checked').dataset.n,size=n=>n==2000?'2000 LPH and above':n+' LPH',n=chosen||c;
picks.forEach(p=>{const on=+p.dataset.lph==n;p.classList.toggle('sel',on);p.setAttribute('aria-pressed',on);p.querySelector('b').textContent=on?'✓ Selected':'Select'});
by('bname').textContent=size(c);by('bsel').textContent=size(n);by('bplace').textContent=kind;
q.dataset.wa='Bulk quote: '+kind+', '+by('pv2').textContent+' people, about '+l+' LPH needed. Selected plant: '+size(n)};
picks.forEach(p=>p.addEventListener('click',()=>{chosen=+p.dataset.lph;u()}));
// changing the place or the number of people goes back to the suggested size
$$('[name=kind],#ppl').forEach(x=>x.addEventListener('input',()=>{chosen=null;u()}));u()}})();
;(()=>{const p=[...$$('.pl')];if(p.length<2)return;const w=document.createElement('div');p[0].before(w);w.append(...p);const t=document.createElement('div');t.className='vt';t.innerHTML='<button data-v="list">List</button><button data-v="grid">Grid</button>';w.before(t);
const set=v=>{w.className=v=='grid'?'pgrid':'';t.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v));try{localStorage.daView=v}catch(e){}};t.onclick=e=>{const b=e.target.closest('[data-v]');if(b)set(b.dataset.v)};let v='grid';try{v=localStorage.daView||v}catch(e){}set(v)})();

;(()=>{const t=document.createElement('button');t.type='button';t.className='totop';t.setAttribute('aria-label','Back to top');t.textContent='↑';document.body.append(t);const s=()=>t.classList.toggle('show',scrollY>500);addEventListener('scroll',s,{passive:true});s();t.onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})();

;document.addEventListener('click',e=>{const s=e.target.closest('.dx-sw'),w=document.getElementById('tp-wa');if(s&&w)w.dataset.wa='Price for Aqua 4070 '+s.dataset.name+', please'});

;document.addEventListener('input',e=>{if(e.target.id!='cbPhone')return;let d=e.target.value.replace(/\D/g,'');if(d.length>10)d=d.replace(/^(91|0)/,'');d=d.slice(0,10);e.target.value=d.length>5?d.slice(0,5)+' '+d.slice(5):d});

// Enquire now: fill the callback form, or open it on the home page
function enquire(product,source){const f=document.getElementById('cbProduct');if(!f){location.href=BASE+'../index.html?product='+encodeURIComponent(product)+'#callback';return}
f.value=product;if(source){const r=document.querySelector(`[name="Water source"][value="${source}"]`);if(r)r.checked=true}
document.getElementById('callback').scrollIntoView({behavior:'smooth'});document.getElementById('cbName').focus({preventScroll:true})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-enquire]');if(b){e.preventDefault();enquire(b.dataset.enquire,b.dataset.source)}});
(()=>{const q=new URLSearchParams(location.search).get('product'),f=document.getElementById('cbProduct');if(q&&f)f.value=q})();

// Mega menu: related items on the right
;(()=>{
const p=(n,img)=>({n,img}),l=(n,d,u)=>({n,d,u});
const v5=p('Aqua V5 Sangria Maroon V112','models/v5-maroon-v112.png'),blue=p('Aqua 4070 Blue 503','models/4070-blue-503.png'),black=p('Aqua 4070 Black 501','models/4070-black-501.png'),bronze=p('Aqua 4070 Bronze 902','models/4070-bronze-902.png'),orcaB=p('Aqua Orca Blue','models/orca-blue.png'),orcaG=p('Aqua Orca Grey','models/orca-grey.png'),
ro=p('Domestic RO model','ro.jpg'),uv=p('UV / UF model','uv.jpg'),grav=p('Gravity model','grav.jpg'),
c=n=>p('Commercial RO plant '+n,'com.jpg'),ind=p('Industrial water system','ind.jpg'),
sed=p('Sediment filter','range/sediment-filter.webp'),sand=p('Sand filter','range/sand-filter.webp'),carb=p('Carbon filter','range/carbon-filter.webp'),act=p('Activated carbon filter','range/activated-carbon-filter.webp'),mem=p('RO membrane','range/ro-membrane.webp'),lamp=p('UV lamp'),pump=p('Booster pump');
const install=l('Installation','Free, same or next day. Conditions apply.','services/installation/'),repair=l('Repair & Maintenance','Service response within 24 hours.','services/repair/'),amc=l('AMC Plans','Basic, Standard and Complete plans.','services/amc/'),
tds=l('TDS and Minerals','Test your water before choosing a purifier.','guides/tds-and-minerals/'),vs=l('RO vs UV vs UF','What each method does and does not remove.','guides/ro-vs-uv-vs-uf/'),change=l('Filter Replacement','Signs that a filter needs changing.','guides/filter-replacement/'),care=l('Maintenance Tips','Keep the tank clean and out of direct sun.','guides/maintenance/'),health=l('Water and Health','Use a safe source and a maintained purifier.','guides/water-and-health/'),
certs=l('Certificates','ISO and BIS details.','about/certificates/'),stories=l('Installations & Customer Stories','Where we have installed.','about/installations/'),warranty=l('Warranty','1 year. See exclusions.','warranty/'),contact=l('Contact us','Ask about your water.','contact/');
const R={
'category/water-purifiers/domestic/':[v5,blue,black,bronze,orcaB,orcaG],
'category/water-purifiers/domestic/ro/':[ro,mem,pump],
'category/water-purifiers/domestic/uv-uf/':[uv,lamp,carb],
'category/water-purifiers/domestic/gravity/':[grav],
'category/water-purifiers/commercial/':[c('100 LPH'),c('250 LPH'),c('500 LPH'),c('1000 LPH')],
'category/water-purifiers/industrial/':[c('2000 LPH and above'),ind],
'category/water-purifiers/':[v5,blue,orcaB,c('250 LPH'),c('1000 LPH'),ind],
'spares/sediment-filters/':[sed,sand],'spares/carbon-filters/':[carb,act],'spares/ro-membranes/':[mem,pump],'spares/uv-lamps/':[lamp],'spares/':[sed,carb,mem,lamp,pump,act],
'services/installation/':[install,warranty,amc],'services/repair/':[repair,change,amc],'services/amc/':[amc,repair,change],'services/':[install,repair,amc],
'guides/tds-and-minerals/':[tds,vs,health],'guides/ro-vs-uv-vs-uf/':[vs,tds,health],'guides/filter-replacement/':[change,care,amc],'guides/maintenance/':[care,change,repair],'guides/water-and-health/':[health,tds,contact],
'about/':[certs,stories,warranty],'about/certificates/':[certs,warranty],'about/installations/':[stories,contact],
'bulk-orders/':[c('500 LPH'),c('1000 LPH'),c('2000 LPH and above'),ind],'bulk-orders/purifier-supply/':[blue,black,orcaB,c('100 LPH'),c('250 LPH'),c('500 LPH')]};
const keyOf=a=>a.href.split(/[?#]/)[0].replace(new URL('..',BASE).href,'').replace(/index\.html$/,'');
const card=x=>x.u?`<a class="mm-link" href="${BASE}../${x.u}index.html"><b>${x.n}</b><span>${x.d}</span></a>`
:`<a class="mm-card" href="${BASE}../index.html?product=${encodeURIComponent(x.n)}#callback" data-enquire="${x.n}"><span class="mm-img">${x.img?`<img src="${BASE+x.img}" alt="">`:'<i class="fa-solid fa-gears" aria-hidden="true"></i>'}</span><b>${x.n}</b><em>Enquire now</em></a>`;
const clean=e=>e.textContent.replace(/\s+/g,' ').trim();
const products=a=>{const items=R[keyOf(a)];return `<div class="mm-bar"><h5>${clean(a.querySelector('span'))}</h5><a class="mm-view" href="${a.getAttribute('href')}">View page <span aria-hidden="true">→</span></a></div>
<div class="${items[0].u?'mm-list':'mm-grid'}">${items.map(card).join('')}</div>`};
const wide=matchMedia('(min-width:1200px)'),menus=[];
// three columns: groups, the chosen group's categories, the chosen category's products
$$('.mega').forEach(m=>{const row=m.querySelector('.row');const groups=[...row.children].filter(c=>c.querySelector('.mi'));if(!groups.length)return;
const el=(tag,cls,parent)=>{const e=parent.appendChild(document.createElement(tag));e.className=cls;return e};
const box=el('div','mm3',row.parentElement),left=el('div','mm-groups',box),mid=el('div','mm-cats',box),right=el('div','mm-prods',box);
const mock=row.querySelector('.mock'),intro=el('div','mm-intro',right);if(mock)intro.append(mock);
const view=el('div','mm-view-area',right);view.hidden=true;
let timer,group,cat;
const list=groups.map(g=>{const b=el('button','mm-group',left);b.type='button';b.setAttribute('aria-expanded','false');
b.innerHTML=`<span>${clean(g.querySelector('h5'))}</span><i aria-hidden="true">›</i>`;
const pane=el('div','mm-pane',mid);pane.hidden=true;pane.append(...g.querySelectorAll('.mi'));return{b,pane}});
row.remove();
const clearCat=()=>{cat=null;view.hidden=true;view.innerHTML='';intro.hidden=false;m.querySelectorAll('.mi.on').forEach(x=>x.classList.remove('on'));m.querySelectorAll('.mm-inline').forEach(x=>x.remove())};
const reset=()=>{clearTimeout(timer);clearCat();group=null;box.classList.remove('has-group');list.forEach(g=>{g.pane.hidden=true;g.b.classList.remove('on');g.b.setAttribute('aria-expanded','false')});if(wide.matches)openGroup(list[0])};
const openGroup=g=>{if(group==g)return;clearCat();group=g;box.classList.add('has-group');list.forEach(x=>{const on=x==g;x.pane.hidden=!on;x.b.classList.toggle('on',on);x.b.setAttribute('aria-expanded',on)});if(!wide.matches){g.b.after(mid);return}const first=g.pane.querySelector('.mi');if(first)openCat(first)};
const openCat=a=>{if(cat==a)return;clearCat();cat=a;a.classList.add('on');if(!R[keyOf(a)])return;
if(wide.matches){view.innerHTML=products(a);view.hidden=false;intro.hidden=true}else{const d=document.createElement('div');d.className='mm-inline';d.innerHTML=products(a);a.after(d)}};
// a short wait, so crossing another row on the way to the next column changes nothing
const later=(e,fn)=>{if(e.pointerType!='mouse'||!wide.matches)return;clearTimeout(timer);timer=setTimeout(fn,120)};
list.forEach(g=>{g.b.addEventListener('pointerenter',e=>later(e,()=>openGroup(g)));g.b.addEventListener('pointerleave',()=>clearTimeout(timer));
g.b.addEventListener('click',e=>{e.stopPropagation();clearTimeout(timer);openGroup(g)});
g.pane.querySelectorAll('.mi').forEach(a=>{a.addEventListener('pointerenter',e=>later(e,()=>openCat(a)));a.addEventListener('pointerleave',()=>clearTimeout(timer));
a.addEventListener('click',e=>{if(cat!=a){e.preventDefault();e.stopPropagation();clearTimeout(timer);openCat(a)}})})});
right.addEventListener('pointerenter',()=>clearTimeout(timer));
reset();
menus.push({m,li:m.parentElement,reset});
m.parentElement.addEventListener('hidden.bs.dropdown',reset);
wide.addEventListener('change',()=>{reset();box.insertBefore(mid,right)})})
// Top menu hover: waits a moment before switching or closing, so a diagonal move to the left column keeps the menu open
let openMenu=null,menuTimer;
const openOnly=x=>{if(openMenu==x)return;menus.forEach(o=>{if(o==x)return;o.m.classList.remove('open');o.reset();const d=window.bootstrap&&bootstrap.Dropdown.getInstance(o.li.querySelector('.nav-link'));if(d)d.hide()});openMenu=x;if(x)x.m.classList.add('open')};
menus.forEach(x=>{const later=(e,to,ms)=>{if(e.pointerType!='mouse'||!wide.matches)return;clearTimeout(menuTimer);menuTimer=setTimeout(()=>openOnly(to),ms)};
x.li.addEventListener('pointerenter',e=>later(e,x,openMenu&&openMenu!=x?180:0));x.li.addEventListener('pointerleave',e=>later(e,null,400))});
wide.addEventListener('change',()=>openOnly(null));
if(menus.length)document.querySelector('.navbar').classList.add('js-menu')})();

// Services: the panel you point at opens
$$('.svc').forEach(c=>{const open=()=>$$('.svc').forEach(x=>{x.classList.toggle('on',x==c);x.querySelector('.svc-h').setAttribute('aria-expanded',x==c)});
c.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse')open()});c.addEventListener('click',open);c.addEventListener('focusin',open)});

// Why Deesh Aqua: the picture follows the chapter being read
;(()=>{const ch=[...$$('.st-ch')],fig=$$('.st-fig');if(!ch.length)return;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const k=ch.indexOf(e.target);ch.forEach((c,i)=>{c.classList.toggle('on',i==k);c.classList.toggle('done',i<k)});fig.forEach((f,i)=>f.classList.toggle('on',i==k))}),{rootMargin:'-48% 0px -48% 0px'});ch.forEach(c=>io.observe(c))})();

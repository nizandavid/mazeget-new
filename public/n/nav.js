// Mazeget top menu. Needs data-cats.js (ORDER, CATS). Set window.MZ_CUR before loading: 'home' or a category slug.
(function(){
  const nav=document.getElementById('mznav');if(!nav)return;
  const cur=window.MZ_CUR||'home',events=ORDER.filter(k=>k!=='ai');
  const firstImg=k=>(CATS[k].items.find(x=>x.img)||{}).img||'';
  nav.innerHTML=`
   <div class="it drop-it${events.includes(cur)?' cur':''}"><a href="/מצגות/bar_mitzva">מצגות לאירועים <i>▾</i></a>
     <div class="drop">${events.map((k,i)=>`<a class="cat${k===cur?' cur':''}" data-k="${k}" href="${MZURL[k]}" style="transition-delay:${i*35}ms"><span class="th" style="background-image:url('${firstImg(k)}')"></span><span><b>${CATS[k].label}</b><small>${CATS[k].items.length} מצגות</small></span></a>`).join('')}</div></div>
   <div class="it${cur==='ai'?' cur':''}"><a href="/שדרוגי-ai">סרטוני AI</a></div>
   <div class="it"><a href="/מחירון">מחירון</a></div>
   <div class="it"><a href="/שאלות-ותשובות">שאלות ותשובות</a></div>
   <div class="it"><a href="/העלאת-קבצים">העלאת קבצים</a></div>
   <div class="it"><a href="/אודותינו">אודותינו</a></div>
   <span class="dots"><b></b><b></b><b></b></span>`;
  const dots=nav.querySelector('.dots'),items=[...nav.querySelectorAll(':scope>.it')],home=nav.querySelector('.it.cur');
  function moveTo(it){if(!it){dots.classList.remove('on');return}
    const r=it.firstElementChild.getBoundingClientRect(),n=nav.getBoundingClientRect(),x=r.left-n.left+r.width/2;
    dots.querySelectorAll('b').forEach(b=>b.style.setProperty('--x',x+'px'));dots.classList.add('on')}
  items.forEach(it=>it.addEventListener('mouseenter',()=>moveTo(it)));
  nav.addEventListener('mouseleave',()=>moveTo(home));
  addEventListener('resize',()=>moveTo(home));requestAnimationFrame(()=>moveTo(home));
  // dropdown open / close with a little grace time
  const dd=nav.querySelector('.drop-it');let t;
  let pre=false;dd.addEventListener('mouseenter',()=>{clearTimeout(t);dd.classList.add('open');
    if(!pre){pre=true;events.forEach(k=>CATS[k].items.slice(0,8).forEach(x=>{if(x.img){const im=new Image();im.src=x.img}}))}});
  dd.addEventListener('mouseleave',()=>{t=setTimeout(()=>dd.classList.remove('open'),180)});
  // hovering a category flips its thumbnail through that category's presentations
  nav.querySelectorAll('.cat').forEach(a=>{const imgs=CATS[a.dataset.k].items.map(x=>x.img).filter(Boolean),th=a.querySelector('.th');let iv,i=0;
    a.addEventListener('mouseenter',()=>{iv=setInterval(()=>{i=(i+1)%Math.min(imgs.length,8);th.style.backgroundImage=`url('${imgs[i]}')`},650)});
    a.addEventListener('mouseleave',()=>{clearInterval(iv);i=0;th.style.backgroundImage=`url('${imgs[0]}')`})});
})();

// ── phone hamburger menu (2026-12-02): one ☰ button + a drawer, the same on every page ──
(function(){
  const cur=window.MZ_CUR||'home',col=k=>((window.MZCOL||{})[k]||['#222','#F6F4F2'])[1];
  const firstImg=k=>(CATS[k].items.find(x=>x.img)||{}).img||'';
  const b=document.createElement('button');b.id='mzburger';b.setAttribute('aria-label','תפריט');b.setAttribute('aria-expanded','false');
  b.innerHTML='<i></i><i></i><i></i>';
  const d=document.createElement('div');d.id='mzdrawer';
  const row=(href,lab,k,img,on,i)=>`<a class="r${on?' cur':''}" href="${href}" style="--c:${col(k)};--d:${i*40}ms">${img?`<span class="th" style="background-image:url('${img}')"></span>`:'<span class="dot"></span>'}<b>${lab}</b></a>`;
  let i=0;
  d.innerHTML=`<div class="pan">
    <a class="r home${cur==='home'?' cur':''}" href="/" style="--d:0ms"><span class="dot"></span><b>דף הבית</b></a>
    <small style="--d:40ms">מצגות לאירועים</small>
    <div class="cats">${ORDER.filter(k=>k!=='ai').map(k=>row(MZURL[k],CATS[k].label,k,firstImg(k),k===cur,++i+1)).join('')}</div>
    <a class="ai${cur==='ai'?' cur':''}" href="/שדרוגי-ai" style="--d:${(++i+1)*40}ms;--c:${col('ai')}">
      <span class="th" style="background-image:url('${firstImg('ai')}')"></span>
      <span class="tx"><b>סרטוני AI</b><small>תמונה ישנה שקמה לחיים, פתיחים וסרטים בתסריט אישי</small></span></a>
    <div class="more" style="--d:${(++i+1)*40}ms">
      <a href="/מחירון">מחירון</a><a href="/שאלות-ותשובות">שאלות ותשובות</a>
      <a href="/העלאת-קבצים">העלאת קבצים</a><a href="/אודותינו">אודותינו</a><a href="/מאמרים">מאמרים</a></div>
    <a class="go" href="https://wa.me/972526780531" style="--d:${(++i+1)*40}ms">צרו קשר</a>
  </div>`;
  document.body.append(d,b);
  const set=on=>{document.documentElement.classList.toggle('mzopen',on);b.setAttribute('aria-expanded',on);
    if(typeof menuOn!=='undefined')menuOn=on};   // the spiral home stops its scroll/drag while the menu is open
  b.onclick=()=>set(!document.documentElement.classList.contains('mzopen'));
  d.onclick=e=>{if(e.target===d)set(false)};
  addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
})();

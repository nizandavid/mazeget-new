// Mazeget motion — shared by every page. Loaded last.
// 1. Headlines build themselves word by word: each word rises from behind a mask, and the coloured word
//    (the <em>) arrives last and is "painted" from right to left.
// Works by scroll position only (no hover), so it is the same on phone and desktop.
// People who asked their device for less motion get the plain page.
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const SEL='.hero h1,.sec h2,.ph h2,.sec-h,.mzc h2,#h1,.ah h1,.fg h2,.faq h2,.rel h2';
  const ON=['.mwh.mwon','section.sec.seen .mwh','body.in #hero .mwh'];
  const css=`
.mwh .mw{display:inline-block;overflow:hidden;vertical-align:bottom;padding:.12em 0 .2em;margin:-.12em 0 -.2em}
.mwh .mw>*{display:inline-block;font-style:normal;transform:translateY(115%);transition:transform .95s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--i,0) * 75ms + var(--d,0ms))}
.mwh em.mwp{background-repeat:no-repeat;background-position:left center;background-size:100% 100%,100% 100%;
  transition:transform .95s cubic-bezier(.2,.8,.2,1),background-size 1.1s cubic-bezier(.6,0,.2,1);
  transition-delay:calc(var(--i,0) * 75ms + var(--d,0ms)),calc(var(--i,0) * 75ms + var(--d,0ms) + 450ms)}
${ON.map(s=>s+' .mw>*').join(',')}{transform:none}
${ON.map(s=>s+' em.mwp').join(',')}{background-size:0% 100%,100% 100%}`;
  const st=document.createElement('style');st.textContent=css;document.head.append(st);

  const word=(node,i)=>{const m=document.createElement('span');m.className='mw';m.style.setProperty('--i',i);m.append(node);return m};
  function split(h){
    if(h.classList.contains('mwh')||h.closest('.copy'))return false;      // the category title has its own entrance
    let i=0;const out=[];
    [...h.childNodes].forEach(n=>{
      if(n.nodeType===3){n.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;
        if(/^\s+$/.test(t))out.push(document.createTextNode(' '));
        else{const s=document.createElement('i');s.textContent=t;out.push(word(s,i++))}})}
      else if(n.tagName==='BR')out.push(n);
      else if(n.tagName==='EM'){const cs=getComputedStyle(n);
        if(cs.backgroundImage&&cs.backgroundImage!=='none'){const c=getComputedStyle(h).color;
          n.style.backgroundImage=`linear-gradient(${c},${c}),${cs.backgroundImage}`;n.classList.add('mwp')}
        out.push(word(n,i++))}
      else out.push(word(n,i++))});
    h.replaceChildren(...out);h.classList.add('mwh');return true}

  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('mwon');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
  function scan(root){root.querySelectorAll(SEL).forEach(h=>{if(!split(h))return;
    // the home hero and the home category bands already have their own "arrived" signal; the rest are watched here
    if(h.closest('section.sec[data-k]')||(h.closest('#hero')&&document.getElementById('gate')))return;
    if(h.closest('.reveal'))h.style.setProperty('--d','200ms');
    io.observe(h)})}
  scan(document);
  window.mzMotionScan=scan;   // for headings a page adds later
})();

// 2. Page transition: the picture that was pressed is the one that grows into the player on the next page.
//    (The CSS half lives in each page's <head>, in <style id="mzvt">.)
(function(){
  let last=null;
  document.addEventListener('click',e=>{
    const t=e.target.closest('.st,.mcard .tile,.ac .tile,.tile,#helix .card');if(!t||t.classList.contains('w'))return;
    const pic=t.matches('.st')?(t.querySelector(':scope>img,:scope>video')||t):t;
    if(last&&last!==pic)last.style.viewTransitionName='';
    pic.style.viewTransitionName='mzhero';last=pic},true);
})();

// 3. The three logo diamonds as a motif: a scroll-progress line with the diamonds riding its tip,
//    a "loading" hop on the player, and a small burst (window.mzBurst) the calculator uses for gifts.
(function(){
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const st=document.createElement('style');st.textContent=`
#mzprog{position:fixed;top:0;right:0;height:3px;width:0;z-index:60;pointer-events:none;opacity:0;transition:opacity .4s;
  background:linear-gradient(270deg,#22C7C3,#E8008A)}
#mzprog.on{opacity:1}
#mzprog i{position:absolute;left:-5px;top:4px;width:7px;height:7px;transform:rotate(45deg);background:#E8008A;box-shadow:0 0 10px #e8008a99}
#mzprog i:nth-child(2){left:-14px;top:9px;background:#22C7C3;box-shadow:0 0 10px #22c7c399}
#mzprog i:nth-child(3){left:-23px;top:4px}
.mzload{position:absolute;z-index:3;left:50%;top:50%;display:flex;gap:9px;transform:translate(-50%,-50%);padding:14px 18px;border-radius:999px;background:#0B0A0Eb3;backdrop-filter:blur(6px);pointer-events:none}
.mzload i{width:11px;height:11px;transform:rotate(45deg);background:#E8008A;animation:mzhopl 1s ease-in-out infinite}
.mzload i:nth-child(2){background:#22C7C3;animation-delay:.15s}.mzload i:nth-child(3){animation-delay:.3s}
@keyframes mzhopl{0%,60%,100%{translate:0 0}30%{translate:0 -9px}}
.mzbit{position:fixed;z-index:9999;width:9px;height:9px;pointer-events:none;transform:rotate(45deg);animation:mzbit .9s cubic-bezier(.2,.8,.3,1) forwards}
@keyframes mzbit{to{translate:var(--x) var(--y);opacity:0;scale:.3}}`;
  document.head.append(st);

  // scroll progress (only on pages that really scroll)
  const bar=document.createElement('div');bar.id='mzprog';bar.innerHTML='<i></i><i></i><i></i>';document.body.append(bar);
  let tick=false;const upd=()=>{tick=false;const max=document.documentElement.scrollHeight-innerHeight;
    if(max<500){bar.classList.remove('on');return}
    const p=Math.max(0,Math.min(1,scrollY/max));bar.style.width=(p*100)+'%';bar.classList.toggle('on',p>.015)};
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd();

  // the player's picture while the video loads
  const po=document.querySelector('.mzposter');
  if(po&&!calm){const l=document.createElement('div');l.className='mzload';l.innerHTML='<i></i><i></i><i></i>';po.parentNode.append(l);
    new MutationObserver(()=>{if(!po.isConnected)l.remove()}).observe(po.parentNode,{childList:true})}

  // a little burst of diamonds from an element
  window.mzBurst=function(el,n=8){if(calm||!el)return;const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
    for(let i=0;i<n;i++){const b=document.createElement('i');b.className='mzbit';const a=(i/n)*Math.PI*2+Math.random()*.5,d=46+Math.random()*44;
      b.style.cssText=`left:${cx-4}px;top:${cy-4}px;background:${i%2?'#22C7C3':'#E8008A'};--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d-14}px;animation-delay:${i*18}ms`;
      document.body.append(b);setTimeout(()=>b.remove(),1100)}};
})();

// 4. Lines that draw themselves: any element with [data-mzline] gets --p (0 → 1) as it travels up the screen,
//    and its children with [data-at] get the class "lit" once the line has reached them.
// 5. Depth in the phone feed: each card grows a touch as it reaches the middle of the screen.
(function(){
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const lines=[...document.querySelectorAll('[data-mzline]')];
  if(calm){lines.forEach(el=>{el.style.setProperty('--p',1);el.querySelectorAll('[data-at]').forEach(c=>c.classList.add('lit'))});return}
  let tick=false;
  function upd(){tick=false;const H=innerHeight;
    lines.forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom<-200||r.top>H+200)return;
      const a=H*.8,b=H*.42,p=Math.max(0,Math.min(1,(a-r.top)/(r.height+a-b)));
      el.style.setProperty('--p',p.toFixed(4));
      el.querySelectorAll('[data-at]').forEach(c=>c.classList.toggle('lit',p>=+c.dataset.at))});
    // many pictures carry a title edge to edge, so nothing is cropped: the whole card grows a touch as it nears the middle
    document.querySelectorAll('.mcard .tile').forEach(t=>{const r=t.getBoundingClientRect();if(r.bottom<-50||r.top>H+50)return;
      const far=Math.min(1,Math.abs((r.top+r.height/2)/H-.5)*2);t.style.transform=`scale(${(1-far*far*.07).toFixed(4)})`})}
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);
  upd();setTimeout(upd,600);
})();

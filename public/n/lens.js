/* phone "lens": a fixed diagonal band across the middle of the screen. Whatever part of a picture passes under it shows in colour.
   Each picture stays grey; a colour copy of it sits on top and is only visible inside the band.
   Same band as the category cards on the home page. Usage: mzLens('.tile')  (works for tiles added later, and for tiles that move on their own) */
(function(){
  const css=`.mzl{display:none}
.mzmob .mzl{display:block;position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden;border-radius:inherit;
  --band:linear-gradient(162deg,transparent 34%,#000 41%,#000 55%,transparent 62%);
  -webkit-mask-image:var(--band);mask-image:var(--band);-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;
  -webkit-mask-size:100vw 100vh;mask-size:100vw 100vh;
  -webkit-mask-position:var(--mx,0) var(--my,0);mask-position:var(--mx,0) var(--my,0)}
.mzmob .mzpv>video{opacity:1!important;filter:none!important}
.mzmob .mzpv>.mzl{display:none}
.mzmob .mzl img,.mzmob .mzl video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:none!important;transform:none!important;opacity:1!important}`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  window.mzLens=function(sel){
    const mq=matchMedia('(hover:none),(max-width:600px)');let raf=0;let cur=null;
    function prep(t){t.dataset.l=1;const m=t.querySelector(':scope>img')||t.querySelector(':scope>video');if(!m)return;
      const l=document.createElement('i');l.className='mzl';const c=m.cloneNode();
      if(c.tagName==='VIDEO'){c.muted=true;c.autoplay=false;c.playsInline=true;c.preload="metadata"}
      l.appendChild(c);m.after(l)}
    function frame(){raf=0;if(!document.body.classList.contains('mzmob'))return;
      document.querySelectorAll(sel+':not([data-l])').forEach(prep);
      const H=innerHeight;let best=null,bd=1e9;
      document.querySelectorAll(sel).forEach(t=>{const r=t.getBoundingClientRect();if(r.bottom<0||r.top>H||!r.width)return;
        t.style.setProperty('--mx',(-r.left)+'px');t.style.setProperty('--my',(-r.top)+'px');
      // preview: the tile with a video nearest the middle of the band plays it, in full colour
      if(t.querySelector(':scope>video')){const d=Math.abs(r.top+r.height/2-H*.48)+Math.abs(r.left+r.width/2-innerWidth/2)*.3;if(d<bd&&d<r.height){bd=d;best=t}}});
      if(best!==cur){if(cur){cur.classList.remove('mzpv');cur.querySelector(':scope>video')?.pause()}
        cur=best;if(cur){cur.classList.add('mzpv');cur.querySelector(':scope>video').play().catch(()=>{})}}
      raf=requestAnimationFrame(frame)}   // every frame: some tiles move on their own (the drifting columns)
    function mode(){document.body.classList.toggle('mzmob',mq.matches);if(mq.matches&&!raf)frame()}
    mq.addEventListener('change',mode);mode()};
})();

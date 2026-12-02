// Mazeget contact form — one copy for every page (home + categories). Same fields and endpoint as the live
// mazeget.com form. It only really sends from mazeget.com: the robot check (Turnstile) is approved for that
// domain only, and the demo must not send real leads. Needs data-cats.js (ORDER, CATS).
// Use: <section class="contact mzc" id="contact"></section> then mzContact(el, {type:'בר מצווה', footer:true})
(function(){
  const CSS=`
.mzc{scroll-margin-top:40px;text-align:center;color:#F6F4F2;font-family:Heebo,sans-serif}
.mzc .kick{display:block;text-align:center;font-size:13px;letter-spacing:.12em;color:var(--acc,#22C7C3);margin-bottom:14px}
.mzc h2{font-weight:800;font-size:clamp(28px,3.6vw,52px);line-height:1.1;margin-bottom:28px}
.mzc h2 em{font-style:normal;background:linear-gradient(90deg,#22C7C3,#E8008A);-webkit-background-clip:text;background-clip:text;color:transparent}
.mzc .cgrid{display:grid;grid-template-columns:1.4fr 1fr;gap:28px;max-width:860px;margin:0 auto;text-align:right;align-items:start}
.mzc form,.mzc .cok{background:#ffffff0a;border:1px solid #ffffff1f;border-radius:22px;padding:24px;display:flex;flex-direction:column;gap:14px}
.mzc form .two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.mzc form label{display:flex;flex-direction:column;gap:6px;font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--acc,#22C7C3)}
.mzc input,.mzc select,.mzc textarea{font:inherit;font-size:15px;font-weight:400;letter-spacing:0;color:#F6F4F2;background:#0B0A0E;border:1px solid #ffffff26;border-radius:12px;padding:11px 13px;outline:none;transition:border-color .2s,box-shadow .2s;width:100%;box-sizing:border-box}
.mzc input:focus,.mzc select:focus,.mzc textarea:focus{border-color:#E8008A;box-shadow:0 0 0 3px #e8008a33}
.mzc input::placeholder,.mzc textarea::placeholder{color:#6f6b76}
.mzc textarea{resize:vertical}
.mzc .bad{border-color:#ff6b6b}
.mzc .hp{display:none}
.mzc .pill{display:inline-flex;align-items:center;justify-content:center;border-radius:999px;font-weight:700;text-decoration:none;border:0;cursor:pointer;font-family:inherit}
.mzc .send{background:#F6F4F2;color:#09090C;padding:14px;font-size:16px;font-weight:800}
.mzc .send:disabled{opacity:.6}
.mzc .cok{display:none;text-align:center;padding:40px 24px}.mzc .cok b{font-size:22px;color:var(--acc,#22C7C3)}.mzc .cok p{color:#c9c9d2;margin-top:8px}
.mzc.sent form{display:none}.mzc.sent .cok{display:flex}
.mzc .cside{display:flex;flex-direction:column;gap:10px;align-items:stretch;padding-top:8px}
.mzc .cside p{color:#c9c9d2;font-size:16px;margin:0 0 4px}
.mzc .cside .pill{padding:12px 18px;font-size:15px}
.mzc .cside .wa{background:#25D366;color:#fff}
.mzc .cside .ghost{background:transparent;color:#F6F4F2;border:1px solid #ffffff33}
.mzfoot{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;padding:26px 24px 34px;max-width:1280px;margin:60px auto 0;border-top:1px solid #ffffff1f;color:#8E8A94;font-size:14px;text-align:right}
.mzfoot div{display:flex;gap:18px;flex-wrap:wrap}.mzfoot a{color:inherit;text-decoration:none}.mzfoot a:hover{color:#F6F4F2}
@media (max-width:760px){.mzc .cgrid{grid-template-columns:1fr}.mzc form .two{grid-template-columns:1fr}.mzc{padding-inline:20px}}`;
  const FOOT=`<footer class="mzfoot"><div><a href="/מצגות/bar_mitzva">מצגות לאירועים</a><a href="/שדרוגי-ai">סרטוני AI</a><a href="/מחירון">מחירון</a><a href="/שאלות-ותשובות">שאלות ותשובות</a><a href="/העלאת-קבצים">העלאת קבצים</a><a href="/אודותינו">אודותינו</a><a href="/מאמרים">מאמרים</a></div><small>© Mazeget</small></footer>`;
  let tsLoaded=false;
  window.mzContact=function(sec,o={}){
    if(!document.getElementById('mzc-css')){const st=document.createElement('style');st.id='mzc-css';st.textContent=CSS;document.head.append(st)}
    sec.classList.add('mzc');
    sec.innerHTML=`<div class="kick">ליווי אישי מאז 2010</div>
    <h2>ספרו לנו על <em>האירוע</em>,<br>ואנחנו נמליץ לכם מה מתאים.</h2>
    <div class="cgrid">
      <form novalidate>
        <div class="two"><label>שם<input name="name" type="text" placeholder="השם שלכם" required></label>
        <label>טלפון<input name="phone" type="tel" placeholder="050-000-0000" required></label></div>
        <label>אימייל<input name="email" type="email" placeholder="your@email.com"></label>
        <label>סוג האירוע<select name="eventType"><option value="">בחרו...</option>${ORDER.map(k=>`<option${CATS[k].label===o.type?' selected':''}>${CATS[k].label}</option>`).join('')}</select></label>
        <label>הערות<textarea name="notes" rows="3" placeholder="מי החוגג/ת, מתי האירוע..."></textarea></label>
        <input class="hp" name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="cf-turnstile" data-sitekey="0x4AAAAAAGE6BhWgIy1NhKqF" data-language="he" data-theme="dark"></div>
        <button class="pill send" type="submit">שליחה ←</button>
      </form>
      <div class="cok"><b>תודה שפניתם!</b><p>קיבלנו את הפנייה ונחזור אליכם בהקדם עם הצעה מותאמת אישית.</p></div>
      <div class="cside">
        <p>מעדיפים לדבר?</p>
        <a class="pill wa" href="https://wa.me/972526780531">דברו איתנו בוואטסאפ</a>
        <a class="pill ghost" href="tel:0526780531">052-6780531</a>
      </div>
    </div>${o.footer?FOOT:''}`;
    const f=sec.querySelector('form'),btn=f.querySelector('.send');
    const live=/(^|\.)mazeget\.com$/.test(location.hostname);
    if(live&&!tsLoaded){tsLoaded=true;const sc=document.createElement('script');sc.src='https://challenges.cloudflare.com/turnstile/v0/api.js';sc.async=true;document.head.append(sc)}
    if(!live)f.querySelector('.cf-turnstile').remove();
    f.addEventListener('submit',async e=>{e.preventDefault();
      let ok=true;f.querySelectorAll('[required]').forEach(i=>{const b=!i.value.trim();i.classList.toggle('bad',b);if(b)ok=false});
      if(!ok){f.querySelector('.bad').focus();return}
      const data=Object.fromEntries(new FormData(f));
      if(data.website||!live){sec.classList.add('sent');return}
      btn.disabled=true;btn.textContent='שולח...';
      try{const r=await fetch('https://mazegetapi-production.up.railway.app/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
        if(r.status===403){alert('לא הצלחנו לאמת שאתם לא רובוט. נסו שוב, או כתבו לנו בוואטסאפ.');btn.disabled=false;btn.textContent='שליחה ←';window.turnstile&&turnstile.reset();return}
      }catch(_){}
      sec.classList.add('sent')});
  };

  // every "צרו קשר" button (top bar, phone menu) opens the form — it already holds the phone and WhatsApp too.
  // A page that has the form at its bottom scrolls there; otherwise the form opens in a window.
  const MCSS=`#mzcm{position:fixed;inset:0;z-index:9500;background:#0B0A0Ed9;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:grid;place-items:center;padding:24px;overflow-y:auto;opacity:0;visibility:hidden;transition:opacity .35s,visibility .35s}
#mzcm.on{opacity:1;visibility:visible}
#mzcm .box{position:relative;width:min(920px,100%);background:#141318;border:1px solid #ffffff1f;border-radius:28px;padding:44px 32px 34px;box-shadow:0 40px 120px #000c;transform:translateY(30px) scale(.97);transition:transform .5s cubic-bezier(.2,.9,.2,1);margin:auto}
#mzcm.on .box{transform:none}
#mzcm .x{position:absolute;top:16px;left:16px;width:40px;height:40px;border-radius:50%;border:1px solid #ffffff26;background:none;color:#F6F4F2;font-size:18px;cursor:pointer}
#mzcm .mzc h2{font-size:clamp(26px,3vw,40px)}
html.mzcm-open,html.mzcm-open body{overflow:hidden}
@media (max-width:760px){#mzcm{padding:10px}#mzcm .box{padding:48px 12px 16px;border-radius:22px}#mzcm .mzc{padding-inline:0}#mzcm .mzc form{padding:18px 14px}#mzcm .x{top:10px;left:10px}}`;
  window.mzContactOpen=function(){
    document.documentElement.classList.remove('mzopen');if(typeof menuOn!=='undefined')menuOn=false;   // close the phone menu
    const own=document.getElementById('contact');
    if(own&&getComputedStyle(own).display!=='none'){own.scrollIntoView({behavior:'smooth'});return}
    let m=document.getElementById('mzcm');
    if(!m){const st=document.createElement('style');st.textContent=MCSS;document.head.append(st);
      m=document.createElement('div');m.id='mzcm';m.innerHTML='<div class="box" role="dialog" aria-modal="true"><button class="x" aria-label="סגירה">✕</button><section></section></div>';
      document.body.append(m);
      const cur=window.MZ_CUR&&typeof CATS!=='undefined'&&CATS[window.MZ_CUR];
      mzContact(m.querySelector('section'),{type:cur&&window.MZ_CUR!=='ai'?cur.label:''});
      const close=()=>{m.classList.remove('on');document.documentElement.classList.remove('mzcm-open');if(typeof menuOn!=='undefined')menuOn=false};
      m.querySelector('.x').onclick=close;m.addEventListener('click',e=>{if(e.target===m)close()});
      addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('on'))close()})}
    requestAnimationFrame(()=>{m.classList.add('on');document.documentElement.classList.add('mzcm-open');if(typeof menuOn!=='undefined')menuOn=true;
      setTimeout(()=>{const i=m.querySelector('input[name=name]');i&&i.focus({preventScroll:true})},400)});
  };
  document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||a.closest('.mzc'))return;
    if(a.textContent.trim()==='צרו קשר'){e.preventDefault();mzContactOpen()}},true);
})();

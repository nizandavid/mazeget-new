/* WhatsApp bot widget — same bot and same behaviour as the live site (components/WhatsAppWidget.astro):
   number 055-9618858, a "typing…" bubble then a greeting, a green WhatsApp button, auto-opens once after 25% of the page is scrolled.
   Restyled for the new dark design. Pages may set window.MZ_BOT_LABEL (e.g. "בר מצווה") for a tailored message. */
(function(){
  const PHONE='972559618858',L=window.MZ_BOT_LABEL||'';
  const text=L?`שלום, ראיתי את האתר שלכם ואשמח לשמוע על מצגת ל${L} 🙂`:'שלום, ראיתי את האתר שלכם ואשמח לשמוע על מצגת לאירוע שלי 🙂';
  const link=`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
  const WA='<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.2-.8-2.7-1.1-4.4-3.9-4.5-4.1-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2z"/></svg>';
  const css=`#mzbot{position:fixed;right:22px;bottom:22px;z-index:70;pointer-events:none;display:flex;flex-direction:column;align-items:flex-end;gap:12px;font-family:Heebo,sans-serif;direction:ltr}
#mzbot .win{direction:rtl}
#mzbot.up{bottom:84px}
#mzbot .win{width:300px;background:#141319f7;border:1px solid #ffffff1f;border-radius:20px;overflow:hidden;box-shadow:0 30px 80px #000c;
  transform-origin:100% 100%;opacity:0;transform:translateY(10px) scale(.96);pointer-events:none;transition:opacity .3s,transform .35s cubic-bezier(.2,.9,.3,1.2)}
#mzbot.open .win{opacity:1;transform:none;pointer-events:auto}
#mzbot .fab{pointer-events:auto}
@media (max-width:600px){#mzbot{right:12px;bottom:12px}#mzbot button.fab{width:48px;height:48px}#mzbot button.fab svg{width:24px;height:24px}}
#mzbot .hd{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid #ffffff14;position:relative}
#mzbot .hd::after{content:"";position:absolute;inset:0;background:radial-gradient(80% 140% at 100% 0%,color-mix(in srgb,var(--acc,#22C7C3) 22%,transparent),transparent 70%);pointer-events:none}
#mzbot .av{width:38px;height:38px;border-radius:50%;background:#F6F4F2;display:grid;place-items:center;position:relative}
#mzbot .av img{width:24px;height:24px}
#mzbot .av i{position:absolute;bottom:0;left:0;width:10px;height:10px;border-radius:50%;background:#25D366;border:2px solid #141319}
#mzbot .hd b{display:block;font-size:15px;color:#F6F4F2}#mzbot .hd small{font-size:12px;color:#8E8A94}
#mzbot .x{margin-inline-start:auto;color:#8E8A94;font-size:18px;background:none;border:0;cursor:pointer;position:relative;z-index:1}#mzbot .x:hover{color:#F6F4F2}
#mzbot .bd{padding:16px;min-height:96px}
#mzbot .ty{display:inline-flex;gap:5px;background:#1F1D27;border-radius:16px 4px 16px 16px;padding:12px 14px}
#mzbot .ty span{width:7px;height:7px;border-radius:50%;background:var(--acc,#22C7C3);animation:mzb .9s infinite}
#mzbot .ty span:nth-child(2){animation-delay:.2s}#mzbot .ty span:nth-child(3){animation-delay:.4s}
@keyframes mzb{0%,60%,100%{transform:none}30%{transform:translateY(-5px)}}
#mzbot .msg{display:none;background:#1F1D27;color:#E9E6EC;border-radius:16px 4px 16px 16px;padding:12px 14px;font-size:14px;line-height:1.65;max-width:92%}
#mzbot .msg em{font-style:normal;font-weight:700;color:var(--acc,#22C7C3)}
#mzbot .t{display:none;font-size:11px;color:#6f6a76;margin-top:5px}
#mzbot.said .ty{display:none}#mzbot.said .msg,#mzbot.said .t{display:block;animation:mzin .4s ease}
@keyframes mzin{from{opacity:0;transform:translateY(4px)}}
#mzbot .go{display:flex;align-items:center;justify-content:center;gap:8px;margin:0 16px 16px;background:#25D366;color:#fff;font-weight:800;font-size:14.5px;padding:12px;border-radius:999px;text-decoration:none;transition:transform .15s}
#mzbot .go:hover{transform:translateY(-1px)}#mzbot .go svg{width:18px;height:18px}
#mzbot .fab{width:58px;height:58px;border-radius:50%;background:#25D366;border:0;cursor:pointer;display:grid;place-items:center;position:relative;box-shadow:0 10px 30px #25D36655;transition:transform .2s}
#mzbot .fab:hover{transform:scale(1.07)}#mzbot .fab svg{width:30px;height:30px;position:relative}
#mzbot .fab::before{content:"";position:absolute;inset:0;border-radius:50%;background:#25D366;animation:mzr 2.5s ease-out infinite}
#mzbot.open .fab::before{animation:none}
@keyframes mzr{0%{transform:scale(1);opacity:.55}100%{transform:scale(1.7);opacity:0}}
@media (max-width:600px){#mzbot{right:14px;bottom:14px}#mzbot.up{bottom:74px}#mzbot .win{width:min(300px,calc(100vw - 28px))}}`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const el=document.createElement('div');el.id='mzbot';if(window.MZ_BOT_UP)el.classList.add('up');
  el.innerHTML=`<div class="win" role="dialog" aria-label="שיחה בוואטסאפ">
    <div class="hd"><span class="av"><img src="favicon.svg" alt=""><i></i></span><div><b>מצגת</b><small>שיחה בוואטסאפ</small></div><button class="x" aria-label="סגירה">✕</button></div>
    <div class="bd"><div class="ty"><span></span><span></span><span></span></div>
      <div class="msg">${L?`שלום! 👋<br><em>נשמח לעזור עם מצגת ל${L}!</em><br>לחצו לשיחה מהירה`:`שלום! 👋<br>נשמח לעזור עם מצגת וידאו מרגשת לאירוע שלכם.<br><em>איזה אירוע אתם חוגגים?</em>`}</div><div class="t">עכשיו</div></div>
    <a class="go" href="${link}" target="_blank" rel="noopener">${WA} ענו בוואטסאפ</a></div>
  <button class="fab" aria-label="פתח שיחה בוואטסאפ">${WA}</button>`;
  document.body.appendChild(el);
  let opened=false,said=false;
  function open(){el.classList.add('open');opened=true;if(!said)setTimeout(()=>{el.classList.add('said');said=true},1400)}
  function close(){el.classList.remove('open');opened=false}
  el.querySelector('.fab').onclick=()=>opened?close():open();el.querySelector('.x').onclick=close;
  // auto-open once, after a quarter of the page has been scrolled (like the live site)
  // 2026-12-02: David — the bot opens only when the button is pressed, never by itself
  if(false){const on=()=>{const h=document.documentElement.scrollHeight-innerHeight;if(h>0&&scrollY/h>=.25){open();removeEventListener('scroll',on)}};addEventListener('scroll',on,{passive:true})}
})();

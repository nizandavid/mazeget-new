/* one place that decides where a click on any video goes: always to its full page (project.html) */
(function(){
  const aiSlug=h=>decodeURIComponent((h||'').split('/').pop());
  function find(d){
    if(d.k&&CATS[d.k]&&d.vimeo)return {k:d.k,it:CATS[d.k].items.find(x=>x.vimeo===d.vimeo)||d};
    for(const k of ORDER){const C=CATS[k];if(!C)continue;
      const it=C.items.find(x=>(d.vimeo&&x.vimeo===d.vimeo)||(d.img&&x.img===d.img)||(d.vid&&x.vid===d.vid)||(d.prev&&x.prev===d.prev)||(k==='ai'&&d.href&&x.href&&aiSlug(x.href)===aiSlug(d.href))||x.t===d.t);
      if(it)return {k,it}}
    return null}
  window.mzLink=function(d,k){
    const f=find(k?{...d,k}:d);if(!f)return 'category.html?c='+(k||'bar');
    return f.it.vimeo?`project.html?v=${f.it.vimeo}&c=${f.k}`:`project.html?a=${encodeURIComponent(aiSlug(f.it.href)||f.it.t)}&c=${f.k}`};
  /* the same shade per category as the cards on the home page */
  window.MZCOL={bar:['#0D2427','#22C7C3'],bat:['#26101F','#E8008A'],birthday:['#2A1812','#FF7A59'],wedding:['#27141C','#F07AA6'],
    trip:['#0E1B2E','#4EA8FF'],ai:['#18122E','#9B7BFF'],other:['#221E15','#E3B65A']};
  window.mzColor=function(k){const c=MZCOL[k]||MZCOL.bar,r=document.documentElement.style;r.setProperty('--card',c[0]);r.setProperty('--acc',c[1])};
})();

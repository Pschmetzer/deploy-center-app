const DE=document.documentElement.lang==='de';
// The theme switch and the copy fallback are in site.js, which the home page loads first.
// copy buttons, with a fallback and a message for screen readers
(function(){
  const live=document.getElementById('copied');
  // the shortcut of this system: Cmd-C on a Mac or an iPhone, Ctrl-C elsewhere
  const plat=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||'';
  const copyKey=/mac|iphone|ipad|ipod/i.test(plat)?'Cmd-C':'Ctrl-C';
  document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
    const text=b.dataset.copy; let ok=false;
    try{await navigator.clipboard.writeText(text);ok=true}catch(e){ok=window.dcCopyFallback(text)}
    if(!ok){const pre=b.parentElement.querySelector('pre');if(pre){const r=document.createRange();r.selectNodeContents(pre);const sel=getSelection();sel.removeAllRanges();sel.addRange(r)}}
    b.textContent=ok?(DE?'Kopiert':'Copied'):(DE?'Markiert: ':'Selected: press ')+(DE?copyKey.replace('Ctrl','Strg'):copyKey);
    // Cleared first and set in the next tick: a second copy has the same text, and a live region says nothing for an unchanged one.
    if(live){live.textContent='';setTimeout(()=>{live.textContent=ok?(DE?'In die Zwischenablage kopiert':'Copied to the clipboard'):(DE?'Kopieren fehlgeschlagen; der Befehl ist markiert, drücke ':'Copying failed; the command is selected, press ')+(DE?copyKey.replace('Ctrl','Strg'):copyKey)},60)}
    clearTimeout(b._t); b._t=setTimeout(()=>{b.textContent=DE?'Kopieren':'Copy'},1600);
  }));
})();
// mobile menu: close after a link is chosen
document.querySelectorAll('.menu .panel a').forEach(a=>a.addEventListener('click',()=>a.closest('details').removeAttribute('open')));
// and Escape or a click outside it
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;document.querySelectorAll('details.menu[open]').forEach(d=>{d.removeAttribute('open');d.querySelector('summary').focus()})});
document.addEventListener('click',e=>{document.querySelectorAll('details.menu[open]').forEach(d=>{if(!d.contains(e.target))d.removeAttribute('open')})});
// sticky download on phones, once the hero button is out of view and before the final call to action
(function(){
  const s=document.getElementById('sticky'), dl=document.getElementById('dl'), fin=document.querySelector('.final'), foot=document.querySelector('footer');
  if(!s||!dl||!fin||!('IntersectionObserver' in window)) return;
  // Hidden (not only moved away) while it is not shown: out of the tab order and invisible to screen readers.
  s.inert=true;
  let heroOut=false, finalIn=false, footIn=false;
  const upd=()=>{const on=heroOut&&!finalIn&&!footIn;s.classList.toggle('show',on);s.inert=!on};
  new IntersectionObserver(es=>{heroOut=!es[0].isIntersecting&&es[0].boundingClientRect.top<0;upd()}).observe(dl);
  new IntersectionObserver(es=>{finalIn=es[0].isIntersecting;upd()}).observe(fin);
  // in the footer the bar would cover its links
  if(foot) new IntersectionObserver(es=>{footIn=es[0].isIntersecting;upd()}).observe(foot);
})();

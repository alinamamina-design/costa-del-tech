/* EN / ES switch for every page.
   The pages are written in English; Spanish comes from the dictionary in assets/lang-es.js
   (English text → Spanish text, one pair per line, easy to correct by hand).
   Choice: ?lang=es / ?lang=en in the URL → saved choice → browser language (Spanish browsers get ES).
   Fires a "cdt-lang" event so scripts with their own strings (digest.js) can re-render. */
(function(){
  const ES = window.CDT_ES || {};
  const ATTRS = ['alt','aria-label','placeholder','title'];
  const SKIP = new Set(['SCRIPT','STYLE','NOSCRIPT','svg','SVG','CODE','TEXTAREA']);
  const orig = new WeakMap();          // node → original English text
  const origAttr = new WeakMap();      // element → {attr: English}
  const norm = s => s.replace(/\s+/g,' ').trim();

  function pick(){
    const q = new URLSearchParams(location.search).get('lang');
    if (q==='es'||q==='en'){ try{localStorage.setItem('cdt-lang',q)}catch(e){} return q }
    try{ const s=localStorage.getItem('cdt-lang'); if (s) return s }catch(e){}
    return (navigator.language||'').toLowerCase().startsWith('es') ? 'es' : 'en';
  }

  function walk(root, lang){
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT, {
      acceptNode(n){
        if (n.nodeType===1) return (SKIP.has(n.nodeName)||n.hasAttribute('data-no-tr')) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }});
    let n; while ((n = tw.nextNode())){
      if (!orig.has(n)) orig.set(n, n.nodeValue);
      const en = orig.get(n), key = norm(en);
      const own = n.parentNode && n.parentNode.getAttribute && n.parentNode.getAttribute('data-es');   // per-element override (same English word, different Spanish)
      if (lang==='es' && own){ n.nodeValue = en.replace(key, own) }
      else if (lang==='es' && ES[key]!=null){
        const lead = en.match(/^\s*/)[0], trail = en.match(/\s*$/)[0];
        n.nodeValue = lead + ES[key] + trail;
      } else n.nodeValue = en;
    }
    root.querySelectorAll('['+ATTRS.join('],[')+']').forEach(el=>{
      let o = origAttr.get(el); if (!o){ o={}; ATTRS.forEach(a=>{ if (el.hasAttribute(a)) o[a]=el.getAttribute(a) }); origAttr.set(el,o) }
      for (const a in o){ const k=norm(o[a]); el.setAttribute(a, lang==='es'&&ES[k]!=null ? ES[k] : o[a]) }
    });
  }

  const meta = {};
  function head(lang){
    const d = document.querySelector('meta[name="description"]');
    if (!meta.title){ meta.title=document.title; meta.desc=d&&d.content }
    document.title = lang==='es' && ES[norm(meta.title)] ? ES[norm(meta.title)] : meta.title;
    if (d) d.content = lang==='es' && ES[norm(meta.desc)] ? ES[norm(meta.desc)] : meta.desc;
  }

  function set(lang, save){
    document.documentElement.lang = lang;
    head(lang); walk(document.body, lang);
    document.querySelectorAll('[data-lang-switch] button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.l===lang));
    if (save){ try{localStorage.setItem('cdt-lang',lang)}catch(e){} }
    dispatchEvent(new CustomEvent('cdt-lang',{detail:lang}));
  }

  document.querySelectorAll('[data-lang-switch]').forEach(box=>{
    box.setAttribute('data-no-tr','');
    box.setAttribute('role','group'); box.setAttribute('aria-label','Language / Idioma');
    box.innerHTML = '<button type="button" data-l="en" lang="en" aria-label="English">EN</button><i aria-hidden="true">/</i><button type="button" data-l="es" lang="es" aria-label="Español">ES</button>';
    box.addEventListener('click',e=>{ const b=e.target.closest('button'); if (b) set(b.dataset.l, true) });
  });

  // content rendered later by scripts (e.g. the digest list) gets the current language too
  new MutationObserver(ms=>{ if (document.documentElement.lang!=='es') return;
    ms.forEach(m=>m.addedNodes.forEach(n=>{ if (n.nodeType===1 && !n.closest('[data-no-tr]')) walk(n,'es') })) })
    .observe(document.body,{childList:true,subtree:true});

  set(pick(), false);
})();

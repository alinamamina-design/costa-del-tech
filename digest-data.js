/* Events Digest — shared data + helpers for every digest layout (digest.html, digest-calendar.html, …).

   HOW TO UPDATE (pick one):
   A) Edit digest-events.json in the repo (one line per event) and push.
   B) Google Sheet, no code at all:
      1. Make a sheet with these column headers in row 1:
         section | dates | time | title | organiser | type | desc | venue | address | city | link
         (section = hub or digest; dates = 2026-12-14, or several separated by commas)
      2. File → Share → Publish to web → the sheet → "Comma-separated values (.csv)" → Publish.
      3. Paste that link below. From then on, a new row in the sheet shows up on the site
         within a few minutes (Google caches the CSV for ~5 min).                         */
const SHEET_CSV_URL = '';

window.Digest = (function(){
  const T = {
    en:{all:'All', tba:'Date TBA', none:'No events here yet.', know:'Know one?', submit:'Submit your event',
        n:c=>c===1?'1 event':c+' events', fail:'Could not load the events.', past:'Past', upcoming:'Upcoming',
        today:'Today', noDay:'Day to be confirmed', more:'Details', when:'When', where:'Where', tbc:'To be confirmed'},
    es:{all:'Todos', tba:'Fecha por confirmar', none:'Todavía no hay eventos aquí.', know:'¿Conoces alguno?', submit:'Envía tu evento',
        n:c=>c===1?'1 evento':c+' eventos', fail:'No se han podido cargar los eventos.', past:'Pasados', upcoming:'Próximos',
        today:'Hoy', noDay:'Día por confirmar', more:'Detalles', when:'Cuándo', where:'Dónde', tbc:'Por confirmar'}
  };
  const CATS = {AI:{es:'IA'}, Startups:{es:'Startups'}, Engineering:{es:'Ingeniería'}, Product:{es:'Producto'}, Community:{es:'Comunidad'}};
  const SUBMIT = 'mailto:press@thefjx.com?subject=Event%20for%20the%20Costa%20del%20Tech%20Events%20Digest';

  const lang = () => document.documentElement.lang === 'es' ? 'es' : 'en';
  const loc = () => lang()==='es' ? 'es-ES' : 'en-GB';
  const t = () => T[lang()];
  const esc = s => String(s||'').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
  const catName = c => lang()==='es' && CATS[c] ? CATS[c].es : c;
  const today = new Date().toISOString().slice(0,10);
  const mkey = e => (e.date||'').slice(0,7);
  const hasDay = e => e.date.length===10;
  const sk = e => (hasDay(e)?e.date:e.date+'-99')+(e.time||'');          // events without a day go last
  const isPast = e => hasDay(e) ? e.date < today : mkey(e) < today.slice(0,7);
  const dateOf = e => new Date(e.date+'T12:00');
  const mname = (k, long) => new Date(k+'-01T12:00').toLocaleDateString(loc(), long?{month:'long',year:'numeric'}:{month:'short'});
  const where = e => [e.venue,e.city].filter(Boolean).join(', ');

  // tiny CSV parser (quoted fields, commas and newlines inside quotes)
  function csv(text){
    const rows=[]; let row=[], f='', q=false;
    for (let i=0;i<text.length;i++){ const c=text[i];
      if (q){ if (c==='"'){ if (text[i+1]==='"'){f+='"';i++} else q=false } else f+=c }
      else if (c==='"') q=true; else if (c===','){row.push(f);f=''}
      else if (c==='\n'||c==='\r'){ if (c==='\r'&&text[i+1]==='\n') i++; row.push(f); rows.push(row); row=[]; f='' }
      else f+=c }
    if (f||row.length){row.push(f);rows.push(row)}
    const head=rows.shift().map(h=>h.trim().toLowerCase());
    return rows.filter(r=>r.some(x=>x.trim())).map(r=>Object.fromEntries(head.map((h,i)=>[h,(r[i]||'').trim()])));
  }

  // digest-events.json: { hub:[…], digest:[…] }, each event has dates:[YYYY-MM-DD,…]
  async function loadAll(){
    if (SHEET_CSV_URL){   // sheet columns: section (hub|digest) | dates (comma-separated) | time | title | organiser | type | desc | venue | address | city | link
      const r=await fetch(SHEET_CSV_URL), rows=csv(await r.text());
      const ev=rows.map(x=>Object.assign({},x,{dates:(x.dates||x.date||'').split(/[,;]\s*/).filter(Boolean)}));
      return {hub:ev.filter(e=>e.section==='hub'), digest:ev.filter(e=>e.section!=='hub')};
    }
    const r=await fetch('digest-events.json?v='+Date.now()); const d=await r.json();
    return {hub:d.hub||[], digest:d.digest||d.events||[]};
  }
  // next date that has not passed yet ('' when all are past)
  const nextDate = e => (e.dates||[e.date]).filter(Boolean).sort().find(x=>x>=today) || '';
  // flat list (one row per date) for the alternative layouts
  async function load(){
    const {hub,digest}=await loadAll();
    return hub.concat(digest).flatMap(e=>(e.dates||[e.date]).map(dt=>Object.assign({},e,{date:dt,city:e.city||''})))
      .filter(e=>e.date&&e.title).sort((a,b)=>sk(a).localeCompare(sk(b)));
  }
  const months = ev => [...new Set(ev.map(mkey))].sort();
  const startMonth = ev => { const m=months(ev), now=today.slice(0,7); return m.find(k=>k>=now)||m[m.length-1] };

  return {T,CATS,SUBMIT,lang,loc,t,esc,cap,catName,today,mkey,hasDay,sk,isPast,dateOf,mname,where,load,loadAll,nextDate,months,startMonth};
})();

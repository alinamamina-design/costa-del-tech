/* Events Digest · layout A (list). Data + helpers: digest-data.js */
(function(){
  const D=window.Digest, {CATS,SUBMIT,lang,t,esc,cap,catName,mkey,sk,isPast,mname}=D;
  const $ = id => document.getElementById(id);
  const today = D.today;
  let events = [], month = null;

  function tabs(){
    const months=[...new Set(events.map(mkey))].sort();
    $('months').innerHTML = months.map(k=>`<button type="button" data-m="${k}" aria-pressed="${k===month}">${esc(cap(mname(k)))} ${k.slice(2,4)}</button>`).join('');
  }

  function row(e){
    const full=e.date.length===10, d=full?new Date(e.date+'T12:00'):null, L=lang()==='es'?'es-ES':'en-GB';
    const day = full ? `<b>${d.getDate()}</b><span class="lab">${esc(d.toLocaleDateString(L,{weekday:'short'}))}${e.time?' · '+esc(e.time):''}</span>`
                     : `<b>${esc(t().tba)}</b>`;
    const where=[e.venue,e.city].filter(Boolean).join(', ');
    return `<a class="dg-row${isPast(e)?' past':''}" href="${esc(e.link||'#')}" target="_blank" rel="noopener">
      <div class="dg-d${full?'':' tba'}">${day}</div>
      <div class="dg-ti"><b>${esc(e.title)}</b>${e.organiser?`<small>${esc(e.organiser)}</small>`:''}</div>
      <div class="dg-wh">${esc(where)}</div>
      <div class="dg-tag">${esc(catName(e.category||''))}</div>
      <div class="dg-go" aria-hidden="true">↗</div></a>`;
  }

  function render(){
    tabs();
    const list=events.filter(e=>mkey(e)===month)
      .sort((a,b)=>sk(a).localeCompare(sk(b)));   // events without a day go last
    $('mtitle').textContent=cap(mname(month,true));
    $('mcount').textContent=t().n(list.length);
    $('list').innerHTML=list.length?list.map(row).join('')
      :`<div class="dg-empty">${t().none} ${t().know} <a href="${SUBMIT}">${t().submit}</a></div>`;
  }

  document.addEventListener('click',e=>{
    const m=e.target.closest('[data-m]');
    if (m){month=m.dataset.m;render()}
  });
  addEventListener('cdt-lang',()=>events.length&&render());

  D.load().then(list=>{
    events=list;
    const months=[...new Set(events.map(mkey))].sort();
    const now=today.slice(0,7);
    month=months.find(k=>k>=now)||months[months.length-1];   // this month, else the next one with events, else the latest
    render();
  }).catch(()=>{$('list').innerHTML=`<div class="dg-empty">${t().fail}</div>`});
})();

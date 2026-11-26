const $ = s => document.querySelector(s);
const icons = name => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tr = (key, values) => window.VazhiI18n.t(key, values);
const h = (key, values) => esc(tr(key, values));
const place = name => esc(window.VazhiI18n.place(name));
const locale = () => window.VazhiI18n.locale;
const account=window.VAZHI.account;
let trips=window.VAZHI.trips, driver=window.VAZHI.driver, page='discover', filter='All', search={from:'Colombo',to:'Kandy'}, detailId=null, mapTripId=null;
let saved=[];
try { const stored=JSON.parse(localStorage.getItem('vazhi-saved')||'[]'); saved=Array.isArray(stored)?stored.filter(Number.isInteger):[]; } catch {}
const dateValue=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Colombo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
$('#travel-date').value=dateValue;
$('#travel-date').min=dateValue;
function updateDateLabel(){
    $('#today-label').textContent=new Intl.DateTimeFormat(locale(),{timeZone:'Asia/Colombo',weekday:'short',day:'numeric',month:'short',year:'numeric'}).format(new Date());
}
const time=t=>{
    const [hour,minute]=t.split(':').map(Number);
    return `${hour%12||12}:${String(minute).padStart(2,'0')}<small>${h(hour>=12?'PM':'AM')}</small>`;
};
const plainTime=t=>{
    const [hour,minute]=t.split(':').map(Number);
    return `${hour%12||12}:${String(minute).padStart(2,'0')} ${tr(hour>=12?'PM':'AM')}`;
};
const duration=minutes=>tr(minutes%60?'{hours}h {minutes}m':'{hours}h',{hours:Math.floor(minutes/60),minutes:minutes%60});
const fare=value=>`${tr('Rs.')} ${value.toLocaleString(locale())}`;
let toastTimer;
function toast(message){
    $('#toast').textContent=tr(message);
    $('#toast').classList.add('show');
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3500);
}
function updateSavedCount(){$('#saved-count').textContent=saved.length;}
function badge(t){
    return `<span class="badge ${t.status==='Cancelled'?'cancelled':t.delay_minutes?'delayed':''}">${t.status==='Cancelled'?h('Cancelled'):t.delay_minutes?h('{count} min delay',{count:t.delay_minutes}):h(t.status)}</span>`;
}
function card(t){
    const saveLabel=saved.includes(t.id)?'Unsave {operator} {time} service':'Save {operator} {time} service';
    return `<article class="bus-card ${t.id===mapTripId?'map-selected':''}">
        <div class="bus-top"><div class="operator"><span class="bus-icon ${t.type==='Private'?'private':''}">${icons('bus')}</span><div><strong>${esc(t.operator)}</strong><small>${h(t.type)} · ${h('Route {number}',{number:t.route_number})} · ${esc(t.registration)}</small></div></div>
        <div class="bus-top-right">${badge(t)}<button class="heart ${saved.includes(t.id)?'saved':''}" data-save="${t.id}" aria-label="${h(saveLabel,{operator:t.operator,time:plainTime(t.departure)})}" aria-pressed="${saved.includes(t.id)}">${icons('heart')}</button></div></div>
        <div class="bus-middle"><div class="time-block"><strong>${time(t.departure)}</strong><small>${place(t.origin==='Colombo'?'Colombo Fort':t.origin+' Bus Stand')}</small></div>
        <div class="journey-line">${esc(duration(t.duration))}<div class="line"></div>${h('{count} stops · Direct',{count:t.stops.length-2})}</div>
        <div class="time-block"><strong>${time(t.arrival)}</strong><small>${place(t.destination+' Bus Stand')}</small></div>
        <div class="fare"><small>${h('FROM')}</small><strong><span>${h('Rs.')}</span> ${t.fare.toLocaleString(locale())}</strong></div></div>
        <div class="bus-bottom"><div class="service-tags"><span>${h(t.service)}</span><span>${h(t.status==='On route'?'Driver update':'Daily service')}</span></div><div class="bus-card-actions"><button type="button" class="preview-map-button" data-map-trip="${t.id}" aria-label="${h('Map preview for {operator}',{operator:t.operator})}" aria-pressed="${t.id===mapTripId}">${icons('pin')} ${h('Map')}</button><button class="details-button" data-detail="${t.id}">${h('View journey')} ${icons('chevron')}</button></div></div>
    </article>`;
}
function selectedTrips(){
    return trips.filter(t=>(page==='saved'?saved.includes(t.id):t.origin===search.from&&t.destination===search.to)&&(filter==='All'||t.type===filter)&&(!$('#ac-only').checked||t.service==='Air conditioned'))
        .sort((a,b)=>$('#sort').value==='departure'?a.departure.localeCompare(b.departure):a[$('#sort').value]-b[$('#sort').value]);
}
function render(){
    updateSavedCount();
    const result=selectedTrips();
    const preview=result.find(trip=>trip.id===mapTripId)||result[0];
    mapTripId=preview?.id??null;
    $('#results-title').innerHTML=page==='saved'?h('Your saved journeys'):`${place(search.from)} <span>→</span> ${place(search.to)}`;
    const date=new Date($('#travel-date').value+'T12:00:00');
    $('#results-meta').textContent=`${tr(result.length===1?'{count} bus available':'{count} buses available',{count:result.length})} · ${date.toLocaleDateString(locale(),{weekday:'short',day:'numeric',month:'short'})} · ${tr('Daily sample services')}`;
    $('#bus-list').innerHTML=result.length?result.map(card).join(''):`<div class="empty-state">${icons(page==='saved'?'heart':'bus')}<h3>${h(page==='saved'?'Your favourite journeys belong here.':'No buses found for this journey.')}</h3><p>${h(page==='saved'?'Tap the heart on a service to keep it close.':'Try another destination or change your filters.')}</p><button class="primary" data-reset>${h('Explore all buses')}</button></div>`;
    $('.journey-aside').hidden=page!=='discover'||!result.length;
    if(result.length){
        const t=preview;
        $('#summary-from').textContent=window.VazhiI18n.place(t.stops[0].name);
        $('#summary-to').textContent=window.VazhiI18n.place(t.stops.at(-1).name);
        $('#route-number').textContent=tr('Route {number}',{number:t.route_number});
        $('#route-duration').textContent=duration(t.duration);
        if(page==='discover')window.VazhiMap.update(t);
    }
}
function setPage(next){
    page=next;
    document.querySelectorAll('[data-page]').forEach(button=>button.classList.toggle('active',button.dataset.page===page));
    $('#passenger-view').hidden=page==='driver';
    $('#driver-view').hidden=page!=='driver';
    const titles={
        discover:['Find a bus','Your next journey starts here.','The right bus. The right time. A little more peace of mind.'],
        routes:['Explore routes','A new route. A new possibility.','Discover the daily services connecting your favourite places.'],
        saved:['Saved journeys','Keep your favourite journeys close.','Your saved services, ready whenever you need them.'],
        timetable:['Timetables','A little planning goes a long way.','Compare scheduled departures across all sample routes.'],
        driver:['Driver workspace','Good journeys start with you.','Keep passengers informed, one stop at a time.']
    };
    const title=titles[page];
    $('#breadcrumb').textContent=tr(title[0]);
    $('#page-title').textContent=tr(title[1]);
    $('#page-subtitle').textContent=tr(title[2]);
    $('.search-card').hidden=['saved','routes','timetable'].includes(page);
    $('.filter-row').hidden=['routes','timetable'].includes(page);
    $('.section-heading').hidden=['routes','timetable'].includes(page);
    $('.journey-aside').hidden=page!=='discover';
    if(page==='driver')return renderDriver();
    render();
    if(page==='routes'){
        const routes=[...new Map(trips.map(t=>[t.origin+'-'+t.destination,t])).values()];
        $('#bus-list').innerHTML=routes.map(t=>{
            const services=trips.filter(x=>x.origin===t.origin&&x.destination===t.destination);
            return `<button class="route-tile" data-from="${esc(t.origin)}" data-to="${esc(t.destination)}"><div><h3>${place(t.origin)} → ${place(t.destination)}</h3><p>${h('Route {number}',{number:t.route_number})} · ${h('{count} daily services',{count:services.length})} · ${h('From Rs. {fare}',{fare:Math.min(...services.map(x=>x.fare)).toLocaleString(locale())})}</p></div>${icons('arrow')}</button>`;
        }).join('');
    }
    if(page==='timetable'){
        $('#bus-list').innerHTML=`<div class="table-wrap"><table class="timetable-table"><thead><tr>${['Journey','Operator','Departure','Arrival','Fare'].map(key=>`<th>${h(key)}</th>`).join('')}</tr></thead><tbody>${trips.map(t=>`<tr><td><button data-detail="${t.id}">${place(t.origin)} → ${place(t.destination)}</button></td><td>${esc(t.operator)}</td><td>${esc(plainTime(t.departure))}</td><td>${esc(plainTime(t.arrival))}</td><td>${esc(fare(t.fare))}</td></tr>`).join('')}</tbody></table></div>`;
    }
}
function searchRoute(from,to){
    if(from===to)return toast('Choose different departure and destination cities.');
    search={from,to};$('#origin').value=from;$('#destination').value=to;filter='All';
    $('.segmented .selected')?.classList.remove('selected');$('[data-filter="All"]').classList.add('selected');$('#ac-only').checked=false;setPage('discover');
}
$('#search-form').addEventListener('submit',event=>{event.preventDefault();searchRoute($('#origin').value,$('#destination').value);});
$('#swap').onclick=()=>{const from=$('#origin').value;$('#origin').value=$('#destination').value;$('#destination').value=from;};
document.querySelectorAll('[data-page]').forEach(button=>button.onclick=()=>setPage(button.dataset.page));
document.querySelectorAll('[data-filter]').forEach(button=>button.onclick=()=>{filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('selected',x===button));render();});
$('#sort').onchange=render;$('#ac-only').onchange=render;
document.addEventListener('click',event=>{
    const route=event.target.closest('[data-from]');if(route)searchRoute(route.dataset.from,route.dataset.to);
    const mapButton=event.target.closest('[data-map-trip]');
    if(mapButton){
        mapTripId=Number(mapButton.dataset.mapTrip);render();
        const panel=document.getElementById('route-preview');
        if(window.matchMedia('(max-width:1100px)').matches)panel.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});
    }
    const save=event.target.closest('[data-save]');
    if(save){
        const id=Number(save.dataset.save), existed=saved.includes(id);
        saved=existed?saved.filter(x=>x!==id):[...saved,id];
        let stored=true;try{localStorage.setItem('vazhi-saved',JSON.stringify(saved));}catch{stored=false;}
        render();
        if($('#detail-dialog').open&&detailId!==null){showDetail(detailId);$('#detail-body [data-save]')?.focus({preventScroll:true});}
        toast(stored?(existed?'Journey removed from saved.':'Journey saved. Find it in Saved journeys.'):'Device storage is unavailable. Saved for this session.');
    }
    const detail=event.target.closest('[data-detail]');if(detail)showDetail(Number(detail.dataset.detail));
    if(event.target.closest('[data-reset]'))searchRoute('Colombo','Kandy');
    if(event.target.closest('.close'))event.target.closest('dialog').close();
});
function showDetail(id){
    const t=trips.find(trip=>trip.id===id);if(!t)return;
    detailId=id;
    const isSaved=saved.includes(t.id);
    const reportedIndex=['On route','At stop'].includes(t.status)?t.stops.findIndex(stop=>stop.name===t.current_stop):-1;
    const date=new Date($('#travel-date').value+'T12:00:00').toLocaleDateString(locale(),{weekday:'short',day:'numeric',month:'short'});
    const directions=window.VazhiMap.buildUrls(t,window.VazhiI18n.language).directions;
    $('#detail-body').innerHTML=`
    <section class="journey-hero">
        <div class="journey-topline"><span class="journey-heading-icon">${icons('route')}</span><span>${h('Your journey')}</span><button type="button" class="close" aria-label="${h('Close dialog')}">×</button></div>
        <div class="journey-service"><span class="journey-route-pill">${h('Route {number}',{number:t.route_number})}</span><span>${esc(t.operator)}</span>${badge(t)}</div>
        <h2 id="journey-title"><span>${place(t.origin)}</span><span class="journey-city-arrow">${icons('arrow')}</span><span>${place(t.destination)}</span></h2>
        <div class="journey-date">${icons('clock')}<span>${esc(date)} · ${h('Daily service')}</span></div>
        <div class="journey-times"><div class="journey-endpoint"><span>${h('Departure')}</span><strong>${time(t.departure)}</strong><small>${place(t.stops[0].name)}</small></div>
        <div class="journey-connection"><span>${esc(duration(t.duration))}</span><div><i></i>${icons('bus')}<i></i></div><small>${h('Direct service')}</small></div>
        <div class="journey-endpoint journey-arrival"><span>${h('Arrival')}</span><strong>${time(t.arrival)}</strong><small>${place(t.stops.at(-1).name)}</small></div></div>
    </section>
    <div class="journey-detail-grid">
        <section class="journey-timeline-panel" aria-labelledby="journey-stops-title"><div class="journey-section-title"><div><span class="journey-kicker">${h('YOUR JOURNEY, STOP BY STOP')}</span><h3 id="journey-stops-title">${h('Stop timetable')}</h3></div><span class="journey-stop-total">${h('{count} stops',{count:t.stops.length})}</span></div>
        <p class="journey-schedule-note">${h('Scheduled times shown.')} ${t.delay_minutes?h('Driver reports a {count}-minute delay.',{count:t.delay_minutes}):''}</p>
        <ol class="journey-timeline">${t.stops.map((stop,index)=>`<li class="journey-timeline-stop ${index===reportedIndex?'is-reported':''} ${index===t.stops.length-1?'is-final':''}"><span class="journey-stop-marker" aria-hidden="true">${index===t.stops.length-1?icons('pin'):index+1}</span><div class="journey-stop-copy"><strong>${place(stop.name)}</strong><span>${h(index===reportedIndex?'Last reported stop':index===0?'Boarding stop':index===t.stops.length-1?'Final stop':'Scheduled stop')}</span></div><div class="journey-stop-time"><span>${h('Scheduled time')}</span><strong>${esc(plainTime(stop.time))}</strong></div></li>`).join('')}</ol>
        <div class="journey-report-note">${icons('info')}<span>${h('Last updated {time}.',{time:new Date(t.updated_at).toLocaleString(locale())})}</span></div></section>
        <aside class="journey-info-column"><section class="journey-fare-card"><span class="journey-kicker">${h('Fare estimate')}</span><div class="journey-price"><span>${h('Rs.')}</span>${t.fare.toLocaleString(locale())}</div><p>${h('Per passenger')}</p><div class="journey-service-type">${icons('bus')}<span>${h(t.service)}</span></div><div class="journey-fare-divider"></div><dl class="journey-facts"><div><dt>${h('Operator')}</dt><dd>${esc(t.operator)}</dd></div><div><dt>${h('Registration')}</dt><dd>${esc(t.registration)}</dd></div><div><dt>${h('Travel time')}</dt><dd>${esc(duration(t.duration))}</dd></div><div><dt>${h('Trip status')}</dt><dd>${h(t.status)}</dd></div></dl>
        <button type="button" class="journey-save ${isSaved?'is-saved':''}" data-save="${t.id}" aria-pressed="${isSaved}">${icons('heart')}<span>${h(isSaved?'Saved journey':'Save journey')}</span>${isSaved?icons('check'):''}</button><a class="journey-map-link" href="${esc(directions)}" target="_blank" rel="noopener noreferrer">${icons('route')}<span>${h('Open directions')}</span>${icons('arrow')}</a><p class="journey-fare-note">${h('Sample service; confirm with the operator before travel.')}</p></section></aside>
    </div>
    <div class="journey-detail-footer"><span>${icons('check')}${h('A good journey starts early.')}</span><button type="button" class="journey-back close">${h('Back to results')} ${icons('arrow')}</button></div>`;
    if(!$('#detail-dialog').open)$('#detail-dialog').showModal();
}
document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{
    if(event.target===dialog){const bounds=dialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.close();}
}));
$('#help-open').onclick=()=>$('#help-dialog').showModal();
$('#driver-open').onclick=()=>driver?setPage('driver'):account?$('#account-dialog').showModal():$('#login-dialog').showModal();
$('#profile-open').onclick=()=>{if(account?.role==='admin')location.href='/admin';else if(driver)setPage('driver');else if(account)$('#account-dialog').showModal();else $('#login-dialog').showModal();};
$('#account-logout').onclick=async()=>{try{await post('/logout',{});location.reload();}catch(error){toast(error.message);}};
$('#fill-demo').onclick=()=>{$('#login-form [name=email]').value='driver@vazhi.test';$('#login-form [name=password]').value='VazhiDemo!2026';};
async function post(url,body){
    const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','X-CSRF-TOKEN':$('meta[name=csrf-token]').content},body:JSON.stringify(body)});
    let data;try{data=await response.json();}catch{throw new Error(tr('Your session may have expired. Refresh and try again.'));}
    if(!response.ok)throw new Error(tr(data.message||'Something went wrong. Please try again.'));
    return data;
}
$('#login-form').addEventListener('submit',async event=>{
    event.preventDefault();const button=event.target.querySelector('button[type=submit]');button.disabled=true;$('#login-error').textContent='';
    try{const data=await post('/login',Object.fromEntries(new FormData(event.target)));if(data.role==='driver')sessionStorage.setItem('vazhi-driver-view','1');location.href=data.redirect||'/';}
    catch(error){$('#login-error').textContent=error.message;}
    finally{button.disabled=false;}
});
function renderDriver(){
    const assigned=trips.filter(t=>t.driver_id===driver.id);
    $('#driver-view').innerHTML=`<div class="demo-banner">${h('Demo workspace • Update only while safely parked. All listed services and fares are sample data.')}</div><div class="driver-header"><div><h2>${h('Welcome back, {name}.',{name:driver.name})}</h2><p>${h('{count} assigned services · Your updates help passengers plan ahead.',{count:assigned.length})}</p></div><button class="secondary" id="logout">${h('Sign out')}</button></div><div class="driver-grid">${assigned.map(t=>`<article class="driver-card"><div class="eyebrow">${h('ROUTE {number}',{number:t.route_number})} · ${esc(t.registration)}</div><h3>${place(t.origin)} → ${place(t.destination)}</h3><p>${esc(t.operator)} · ${esc(plainTime(t.departure))} – ${esc(plainTime(t.arrival))}</p><form class="driver-form" data-id="${t.id}"><label>${h('Trip status')}<select name="status">${['Scheduled','On route','At stop','Completed','Cancelled'].map(status=>`<option value="${esc(status)}" ${status===t.status?'selected':''}>${h(status)}</option>`).join('')}</select></label><label>${h('Current stop')}<select name="current_stop">${t.stops.map(stop=>`<option value="${esc(stop.name)}" ${stop.name===t.current_stop?'selected':''}>${place(stop.name)}</option>`).join('')}</select></label><label>${h('Delay in minutes')}<input type="number" name="delay_minutes" min="0" max="180" value="${t.delay_minutes}" required></label><button type="submit" class="primary">${icons('check')} ${h('Publish trip update')}</button></form></article>`).join('')}</div>`;
    $('#logout').onclick=async()=>{try{await post('/logout',{});location.reload();}catch(error){toast(error.message);}};
    document.querySelectorAll('.driver-form').forEach(form=>form.addEventListener('submit',async event=>{
        event.preventDefault();const button=form.querySelector('button');button.disabled=true;
        try{const data=await post('/driver/trips/'+form.dataset.id,Object.fromEntries(new FormData(form)));trips=trips.map(t=>t.id===data.trip.id?data.trip:t);toast(data.message);}
        catch(error){toast(error.message);}
        finally{button.disabled=false;}
    }));
}
window.addEventListener('vazhi:languagechange',()=>{
    // Preserve unsent driver edits while rebuilding translated labels.
    const edits=[...document.querySelectorAll('.driver-form')].map(form=>({id:form.dataset.id,values:Object.fromEntries(new FormData(form))}));
    updateDateLabel();setPage(page);
    if(page==='driver')for(const edit of edits){
        const form=document.querySelector(`.driver-form[data-id="${edit.id}"]`);
        if(form)for(const [name,value]of Object.entries(edit.values))form.elements.namedItem(name).value=value;
    }
    if($('#detail-dialog').open&&detailId!==null)showDetail(detailId);
});
updateDateLabel();setPage('discover');
if(driver&&sessionStorage.getItem('vazhi-driver-view')){sessionStorage.removeItem('vazhi-driver-view');setPage('driver');}
setInterval(async()=>{
    if(page==='driver'||document.hidden||document.querySelector('dialog[open]'))return;
    try{const response=await fetch('/data/trips',{headers:{Accept:'application/json'}});if(response.ok){trips=await response.json();setPage(page);}}catch{}
},30000);
if('serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});

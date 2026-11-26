(() => {
 const $=selector=>document.querySelector(selector),{request,notify,t}=window.VazhiPortal;
 const escape=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
 const h=(key,values)=>escape(t(key,values));
 const place=value=>escape(window.VazhiI18n.place(value));
 const icon=name=>`<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
 let data=window.VAZHI_ADMIN,section='overview',editing=null,lastRefreshed=new Date();
 const roleLabels={admin:'Administrator',driver:'Driver',passenger:'Passenger',pending_driver:'Pending driver'};
 const statuses=['Scheduled','On route','At stop','Completed','Cancelled'];
 const shortDate=date=>new Date(date).toLocaleDateString(window.VazhiI18n.locale,{day:'numeric',month:'short',year:'numeric'});
 const driverFor=trip=>data.users.find(user=>user.id===trip.driver_id)?.name||t('Unassigned');
 function stateBadge(status){return `<span class="admin-status status-${status.toLowerCase().replaceAll(' ','-')}"><i></i>${h(status)}</span>`;}
 function routeCell(trip){return `<div class="admin-route-cell"><span class="admin-route-number">${escape(trip.route_number)}</span><div><strong>${place(trip.origin)} <span>→</span> ${place(trip.destination)}</strong><small data-no-translate>${escape(trip.registration)}</small></div></div>`;}
 function editButton(trip){return `<button type="button" class="admin-edit-button" data-edit-trip="${trip.id}" aria-label="${h('Edit service')} ${escape(trip.registration)}">${icon('edit')}<span>${h('Edit')}</span></button>`;}
 function approveButton(user){return `<button type="button" class="admin-approve-button" data-approve-user="${user.id}">${icon('check')}<span>${h('Approve driver')}</span></button>`;}
 function metrics(){
  const active=data.trips.filter(trip=>['On route','At stop'].includes(trip.status)).length;
  const delayed=data.trips.filter(trip=>trip.delay_minutes>0&&!['Completed','Cancelled'].includes(trip.status)).length;
  const pending=data.users.filter(user=>user.role==='pending_driver').length;
  const cards=[['bus','Total services',data.trips.length,'Across your network','green'],['route','On the road',active,'On route or at a stop','blue'],['clock','Delayed services',delayed,'Driver-reported delays','amber'],['user','Driver requests',pending,'Awaiting your review','purple']];
  $('#admin-metrics').innerHTML=cards.map(([symbol,label,value,detail,color])=>`<article class="admin-metric metric-${color}"><div><span>${h(label)}</span><span class="metric-icon">${icon(symbol)}</span></div><strong>${value.toLocaleString(window.VazhiI18n.locale)}</strong><small>${h(detail)}</small></article>`).join('');
  $('#admin-nav-pending').textContent=pending;$('#admin-nav-pending').hidden=!pending;
 }
 function overview(){
  $('#admin-recent-services').innerHTML=[...data.trips].sort((a,b)=>new Date(b.updated_at)-new Date(a.updated_at)).slice(0,5).map(trip=>`<tr><td>${routeCell(trip)}</td><td>${escape(trip.operator)}</td><td>${stateBadge(trip.status)}</td><td>${editButton(trip)}</td></tr>`).join('')||`<tr><td colspan="4" class="admin-empty">${h('No services found.')}</td></tr>`;
  $('#admin-last-refreshed').textContent=t('Updated {time}',{time:lastRefreshed.toLocaleTimeString(window.VazhiI18n.locale,{hour:'2-digit',minute:'2-digit'})});
  const government=data.trips.filter(trip=>trip.type==='Government').length,privateCount=data.trips.length-government;
  const share=data.trips.length?Math.round(government/data.trips.length*100):0;
  $('#admin-service-mix').innerHTML=`<div class="service-donut" style="--government-share:${share}%"><div><strong>${data.trips.length}</strong><small>${h('Total services')}</small></div></div><div class="mix-legend"><div><span class="mix-dot government"></span><span>${h('Government')}</span><strong>${government}</strong></div><div><span class="mix-dot private"></span><span>${h('Private')}</span><strong>${privateCount}</strong></div></div>`;
  const pending=data.users.filter(user=>user.role==='pending_driver');
  $('#admin-driver-requests').innerHTML=pending.length?pending.slice(0,4).map(user=>`<div class="driver-request"><span class="request-avatar">${escape(user.name.slice(0,1))}</span><div><strong data-no-translate>${escape(user.name)}</strong><small data-no-translate>${escape(user.email)}</small></div>${approveButton(user)}</div>`).join(''):`<div class="requests-empty"><span>${icon('check')}</span><div><strong>${h('All caught up.')}</strong><p>${h('New driver access requests will appear here.')}</p></div></div>`;
 }
 function renderServices(){
  const query=$('#service-search').value.trim().toLocaleLowerCase(),status=$('#service-filter').value;
  const rows=data.trips.filter(trip=>(status==='all'||trip.status===status)&&`${trip.origin} ${trip.destination} ${window.VazhiI18n.place(trip.origin)} ${window.VazhiI18n.place(trip.destination)} ${trip.registration} ${trip.operator} ${trip.route_number}`.toLocaleLowerCase().includes(query));
  $('#service-record-count').textContent=t('{shown} of {total} services',{shown:rows.length,total:data.trips.length});
  $('#admin-service-rows').innerHTML=rows.map(trip=>`<tr><td>${routeCell(trip)}</td><td>${escape(trip.operator)}<small class="table-subtext">${h(trip.type)}</small></td><td>${escape(trip.departure.slice(0,5))}</td><td data-no-translate>${escape(driverFor(trip))}</td><td class="table-fare">${h('Rs.')} ${trip.fare.toLocaleString(window.VazhiI18n.locale)}</td><td>${stateBadge(trip.status)}${trip.delay_minutes?`<small class="table-subtext">${h('{count} min delay',{count:trip.delay_minutes})}</small>`:''}</td><td>${editButton(trip)}</td></tr>`).join('')||`<tr><td colspan="7" class="admin-empty">${h('No services found.')}</td></tr>`;
 }
 function renderAccounts(){
  const query=$('#account-search').value.trim().toLocaleLowerCase(),role=$('#account-filter').value;
  const rows=data.users.filter(user=>(role==='all'||user.role===role)&&`${user.name} ${user.email}`.toLocaleLowerCase().includes(query));
  $('#account-record-count').textContent=t('{shown} of {total} accounts',{shown:rows.length,total:data.users.length});
  $('#admin-account-rows').innerHTML=rows.map(user=>`<tr><td><div class="account-cell"><span class="request-avatar">${escape(user.name.slice(0,1))}</span><div><strong data-no-translate>${escape(user.name)}</strong><small data-no-translate>${escape(user.email)}</small></div></div></td><td><span class="admin-role role-${escape(user.role)}">${h(roleLabels[user.role]||user.role)}</span></td><td>${escape(shortDate(user.created_at))}</td><td>${user.role==='pending_driver'?approveButton(user):`<span class="account-no-action">${icon('check')} ${h('Active')}</span>`}</td></tr>`).join('')||`<tr><td colspan="4" class="admin-empty">${h('No accounts found.')}</td></tr>`;
 }
 function render(){
  metrics();overview();renderServices();renderAccounts();
  $('#admin-date').textContent=shortDate(new Date());
 }
 function setSection(next){
  section=['overview','services','accounts'].includes(next)?next:'overview';
  document.querySelectorAll('.admin-section').forEach(panel=>panel.hidden=panel.id!==`admin-${section}`);
  document.querySelectorAll('.admin-nav-item').forEach(button=>{const selected=button.dataset.adminSection===section;button.classList.toggle('is-active',selected);if(selected)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');});
  const titles={overview:['Overview','Good journeys, well managed.','A clear view of your services, drivers and everyday operations.'],services:['Bus services','Keep every service on track.','Manage fares, driver assignments and service updates.'],accounts:['Accounts','The right access. The right people.','Review driver requests and see who is part of your network.']};
  $('#admin-current-section').textContent=t(titles[section][0]);$('#admin-heading').textContent=t(titles[section][1]);$('#admin-subtitle').textContent=t(titles[section][2]);
 }
 async function refresh(){data=await request('/admin/data');lastRefreshed=new Date();render();}
 function syncEditor(){
  if(!editing)return;
  $('#admin-edit-route').textContent=`${window.VazhiI18n.place(editing.origin)} → ${window.VazhiI18n.place(editing.destination)} · ${editing.registration}`;
  $('#admin-status').querySelectorAll('option').forEach(option=>option.textContent=t(option.value));
  $('#admin-current-stop').querySelectorAll('option').forEach(option=>option.textContent=window.VazhiI18n.place(option.value));
 }
 function editService(id){
  editing=data.trips.find(trip=>trip.id===id);if(!editing)return;
  const form=$('#admin-service-form');form.dataset.tripId=id;$('#admin-service-error').textContent='';
  $('#admin-driver').innerHTML=data.users.filter(user=>user.role==='driver').map(user=>`<option value="${user.id}">${escape(user.name)}</option>`).join('');
  $('#admin-current-stop').innerHTML=editing.stops.map(stop=>`<option value="${escape(stop.name)}">${place(stop.name)}</option>`).join('');
  for(const name of ['status','driver_id','current_stop','fare','delay_minutes'])form.elements.namedItem(name).value=editing[name];
  syncEditor();$('#admin-edit-dialog').showModal();
 }
 document.addEventListener('click',async event=>{
  const sectionButton=event.target.closest('[data-admin-section]');if(sectionButton)setSection(sectionButton.dataset.adminSection);
  const edit=event.target.closest('[data-edit-trip]');if(edit)editService(Number(edit.dataset.editTrip));
  const approve=event.target.closest('[data-approve-user]');
  if(approve){approve.disabled=true;try{const result=await request('/admin/users/'+approve.dataset.approveUser+'/approve',{});await refresh();notify(result.message);}catch(error){notify(error.message);approve.disabled=false;}}
 });
 $('#service-search').addEventListener('input',renderServices);$('#service-filter').addEventListener('change',renderServices);
 $('#account-search').addEventListener('input',renderAccounts);$('#account-filter').addEventListener('change',renderAccounts);
 $('#admin-refresh').addEventListener('click',async event=>{const button=event.currentTarget;button.disabled=true;$('#admin-error').textContent='';try{await refresh();notify('Dashboard refreshed.');}catch(error){$('#admin-error').textContent=error.message;}finally{button.disabled=false;}});
 $('#admin-service-form').addEventListener('submit',async event=>{
  event.preventDefault();const form=event.currentTarget,button=form.querySelector('[type=submit]');button.disabled=true;$('#admin-service-error').textContent='';button.querySelector('span').textContent=t('Saving changes…');
  try{const result=await request('/admin/trips/'+form.dataset.tripId,Object.fromEntries(new FormData(form)));$('#admin-edit-dialog').close();await refresh();notify(result.message);}
  catch(error){const fields=Object.values(error.fields||{}).flat();$('#admin-service-error').textContent=fields.length?fields.map(message=>t(message)).join(' '):error.message;}
  finally{button.disabled=false;button.querySelector('span').textContent=t('Save changes');}
 });
 window.addEventListener('vazhi:languagechange',()=>{render();setSection(section);syncEditor();});
 render();setSection(section);
})();

(() => {
 const $=selector=>document.querySelector(selector);
 const t=(key,values)=>window.VazhiI18n.t(key,values);
 function notify(message){const toast=$('#portal-toast');toast.textContent=t(message);toast.classList.add('show');clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove('show'),4000);}
 async function request(url,body){
  const response=await fetch(url,{method:body===undefined?'GET':'POST',headers:{Accept:'application/json',...(body===undefined?{}:{'Content-Type':'application/json','X-CSRF-TOKEN':$('meta[name=csrf-token]').content})},...(body===undefined?{}:{body:JSON.stringify(body)})});
  let data;try{data=await response.json();}catch{throw Error(t('Your session may have expired. Refresh and try again.'));}
  if(!response.ok){const error=Error(t(data.message||'Something went wrong. Please try again.'));error.fields=data.errors||{};throw error;}
  return data;
 }
 function clearErrors(form){form.querySelectorAll('[data-error]').forEach(node=>node.textContent='');form.querySelectorAll('[aria-invalid]').forEach(node=>node.removeAttribute('aria-invalid'));}
 function showErrors(form,error,target){
  const messages=[];
  for(const [name,errors]of Object.entries(error.fields||{})){
   const holder=form.querySelector(`[data-error="${name}"]`),input=form.elements.namedItem(name);
   if(holder)holder.textContent=t(errors[0]);else messages.push(t(errors[0]));
   if(input?.setAttribute)input.setAttribute('aria-invalid','true');
  }
  target.textContent=messages.length?messages.join(' '):(Object.keys(error.fields||{}).length?'':error.message);
  form.querySelector('[aria-invalid="true"]')?.focus();
 }
 document.querySelectorAll('[data-toggle-password]').forEach(button=>button.addEventListener('click',()=>{
  const input=document.getElementById(button.dataset.togglePassword),show=input.type==='password';
  input.type=show?'text':'password';button.setAttribute('aria-pressed',String(show));button.setAttribute('aria-label',t(show?'Hide password':'Show password'));
 }));
 const registration=$('#registration-form');
 if(registration){
  registration.querySelectorAll('[name=account_type]').forEach(input=>input.addEventListener('change',()=>{$('#driver-approval-note').hidden=registration.elements.namedItem('account_type').value!=='driver';}));
  registration.addEventListener('submit',async event=>{
   event.preventDefault();clearErrors(registration);$('#registration-error').textContent='';
   const button=registration.querySelector('[type=submit]');button.disabled=true;button.querySelector('span').textContent=t('Creating account…');
   try{const result=await request('/register',Object.fromEntries(new FormData(registration)));location.href=result.redirect||'/';}
   catch(error){showErrors(registration,error,$('#registration-error'));}
   finally{button.disabled=false;button.querySelector('span').textContent=t('Create account');}
  });
 }
 const login=$('#portal-login-form');
 if(login){
  login.addEventListener('submit',async event=>{
   event.preventDefault();clearErrors(login);$('#portal-login-error').textContent='';
   const button=login.querySelector('[type=submit]');button.disabled=true;button.querySelector('span').textContent=t('Signing in…');
   try{const result=await request('/login',Object.fromEntries(new FormData(login)));if(result.role==='driver')sessionStorage.setItem('vazhi-driver-view','1');location.href=result.redirect||'/';}
   catch(error){showErrors(login,error,$('#portal-login-error'));}
   finally{button.disabled=false;button.querySelector('span').textContent=t(login.elements.namedItem('workspace').value==='admin'?'Sign in to admin':'Sign in');}
  });
  document.querySelectorAll('[data-fill-login]').forEach(button=>button.addEventListener('click',()=>{
   login.elements.namedItem('email').value=button.dataset.demoEmail;login.elements.namedItem('password').value=button.dataset.demoPassword;
  }));
 }
 document.querySelectorAll('[data-logout-redirect]').forEach(button=>button.addEventListener('click',async()=>{
  button.disabled=true;try{await request('/logout',{});location.href=button.dataset.logoutRedirect;}catch(error){notify(error.message);button.disabled=false;}
 }));
 document.querySelectorAll('[data-close-dialog]').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
 window.addEventListener('vazhi:languagechange',()=>document.querySelectorAll('[data-toggle-password]').forEach(button=>{
  const visible=document.getElementById(button.dataset.togglePassword).type==='text';button.setAttribute('aria-label',t(visible?'Hide password':'Show password'));
 }));
 window.VazhiPortal={request,notify,t};
})();

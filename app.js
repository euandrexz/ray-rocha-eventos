(function(){
  'use strict';
  const menu=document.querySelector('.menu-toggle');
  const nav=document.querySelector('#navigation');
  const closeMenu=()=>{menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');nav.classList.remove('is-open');};
  menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');nav.classList.toggle('is-open',open);});
  nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
  window.matchMedia('(min-width:761px)').addEventListener('change',closeMenu);
  const header=document.querySelector('.header');
  window.addEventListener('scroll',()=>header.classList.toggle('scrolled',window.scrollY>20),{passive:true});
  const form=document.querySelector('#quote-form');
  const preview=document.querySelector('#quote-preview');
  const status=document.querySelector('#form-status');
  const date=document.querySelector('#date');
  date.min=RayQuote.localDate();
  const readForm=()=>Object.fromEntries(new FormData(form));
  function clearError(field){field.removeAttribute('aria-invalid');const error=document.getElementById(field.id+'-error');if(error)error.textContent='';}
  function invalidatePreview(){preview.hidden=true;document.querySelector('#whatsapp-send').removeAttribute('href');document.querySelector('#message-preview').textContent='';document.querySelector('#copy-status').textContent='';}
  form.addEventListener('input',e=>{clearError(e.target);invalidatePreview();status.textContent='';});
  form.addEventListener('change',e=>{clearError(e.target);invalidatePreview();status.textContent='';});
  document.querySelectorAll('[data-event]').forEach(link=>link.addEventListener('click',()=>{document.querySelector('#event').value=link.dataset.event;clearError(document.querySelector('#event'));invalidatePreview();}));
  form.addEventListener('submit',e=>{
    e.preventDefault();
    form.querySelectorAll('input,select,textarea').forEach(clearError);
    const data=readForm();const errors=RayQuote.validate(data);
    if(Object.keys(errors).length){invalidatePreview();status.textContent='Revise os campos destacados para preparar sua mensagem.';for(const [key,message]of Object.entries(errors)){const field=document.getElementById(key);field.setAttribute('aria-invalid','true');document.getElementById(key+'-error').textContent=message;}document.getElementById(Object.keys(errors)[0]).focus();return;}
    status.textContent='';document.querySelector('#message-preview').textContent=RayQuote.message(data);const send=document.querySelector('#whatsapp-send');send.href=RayQuote.whatsappUrl(data);preview.hidden=false;preview.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'nearest'});send.focus({preventScroll:true});
  });
  document.querySelector('#copy-message').addEventListener('click',async()=>{const button=document.querySelector('#copy-message');button.disabled=true;try{await navigator.clipboard.writeText(document.querySelector('#message-preview').textContent);document.querySelector('#copy-status').textContent='Mensagem copiada. Cole na conversa do WhatsApp.';}catch{document.querySelector('#copy-status').textContent='Não foi possível copiar automaticamente. Selecione a mensagem acima para copiar, ou use “Abrir no WhatsApp”.';}finally{button.disabled=false;}});
  const dialog=document.querySelector('#image-dialog');let imageTrigger=null;
  document.querySelectorAll('[data-image]').forEach(button=>button.addEventListener('click',()=>{imageTrigger=button;const image=document.querySelector('#dialog-image');image.src=button.dataset.image;image.alt=button.querySelector('img').alt;document.querySelector('#dialog-title').textContent=button.dataset.title;dialog.showModal();document.body.classList.add('modal-open');}));
  document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog){const bounds=dialog.getBoundingClientRect();if(e.clientX<bounds.left||e.clientX>bounds.right||e.clientY<bounds.top||e.clientY>bounds.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');if(imageTrigger)imageTrigger.focus();});
})();

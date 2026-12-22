const menu=document.querySelector('.menu');
const nav=document.querySelector('#nav');
const form=document.querySelector('#lead-form');
const status=document.querySelector('#form-status');

function closeMenu(){
 if(!menu||!nav)return;
 menu.setAttribute('aria-expanded','false');
 menu.setAttribute('aria-label','Открыть меню');
 nav.classList.remove('open');
}
if(menu&&nav){
 menu.addEventListener('click',()=>{
  const isOpen=menu.getAttribute('aria-expanded')==='true';
  menu.setAttribute('aria-expanded',String(!isOpen));
  menu.setAttribute('aria-label',isOpen?'Открыть меню':'Закрыть меню');
  nav.classList.toggle('open',!isOpen);
 });
 nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
 document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});
 document.addEventListener('click',event=>{
  if(nav.classList.contains('open')&&!nav.contains(event.target)&&!menu.contains(event.target))closeMenu();
 });
}

const year=document.querySelector('#year');
if(year)year.textContent=String(new Date().getFullYear());

if('IntersectionObserver'in window){
 const observer=new IntersectionObserver((entries,instance)=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    entry.target.classList.add('visible');
    instance.unobserve(entry.target);
   }
  });
 },{threshold:.14,rootMargin:'0px 0px -30px 0px'});
 document.querySelectorAll('.reveal').forEach(element=>observer.observe(element));
}else{
 document.querySelectorAll('.reveal').forEach(element=>element.classList.add('visible'));
}

if(form){
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const data=new FormData(form);
  const name=String(data.get('name')||'').trim().slice(0,60);
  const age=String(data.get('age')||'').trim();
  const phone=String(data.get('phone')||'').trim().slice(0,24);
  if(!name||!/^[0-9]{1,2}$/.test(age)||!phone){
   if(status)status.textContent='Проверьте, пожалуйста, заполнение полей.';
   return;
  }
  const message='Здравствуйте! Хочу узнать о занятиях в Academy of Champions.\nИмя: '+name+'\nВозраст: '+age+'\nТелефон: '+phone;
  try{
   await navigator.clipboard.writeText(message);
   if(status)status.textContent='Текст заявки скопирован. Его можно отправить представителю академии удобным способом.';
  }catch{
   if(status)status.textContent='Не удалось автоматически скопировать заявку. Выделите данные формы и свяжитесь с академией напрямую.';
  }
 });
}

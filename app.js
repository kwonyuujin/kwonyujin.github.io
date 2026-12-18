const theme=document.querySelector('#theme'),root=document.documentElement;
function update(){theme.setAttribute('aria-pressed',root.classList.contains('dark'))}
theme.onclick=()=>{root.classList.toggle('dark');update();try{localStorage.theme=root.classList.contains('dark')?'dark':'light'}catch{}}
update()
const modal=document.querySelector('dialog');
document.querySelectorAll('.gallery button').forEach(b=>b.onclick=()=>{modal.firstElementChild.src=b.firstElementChild.src;modal.firstElementChild.alt=b.firstElementChild.alt;modal.showModal()});
modal.onclick=()=>modal.close();
const nav=[...document.querySelectorAll('nav div a[href^="#"]')];
function sync(){if(!nav.length)return;let active=nav.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<140).pop()||nav[0];if(document.querySelector('#about').getBoundingClientRect().top<140&&active.hash==='#projects')active=nav[0];if(innerHeight+scrollY>=root.scrollHeight-5)active=nav.at(-1);nav.forEach(a=>a.classList.toggle('on',a===active))}
addEventListener('scroll',sync);sync()
addEventListener('load',()=>{if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})})

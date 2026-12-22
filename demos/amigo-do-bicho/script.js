const menu=document.querySelector('.menu'),nav=document.getElementById('nav-list');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.addEventListener('click',e=>{if(e.target.matches('a')){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}});

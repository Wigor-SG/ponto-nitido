const button=document.querySelector('.toggle'), nav=document.getElementById('nav-items');
button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.addEventListener('click',e=>{if(e.target.matches('a')){button.setAttribute('aria-expanded','false');nav.classList.remove('open')}});

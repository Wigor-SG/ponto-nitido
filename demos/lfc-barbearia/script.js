const menu = document.querySelector('.menu');
const nav = document.getElementById('navlinks');
menu.addEventListener('click', () => {
 const open = menu.getAttribute('aria-expanded') !== 'true';
 menu.setAttribute('aria-expanded', String(open));
 nav.classList.toggle('open', open);
});
nav.addEventListener('click', e => {
 if(e.target.matches('a')) {menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}
});
const tabs = [...document.querySelectorAll('[role=tab]')];
function activate(tab, focus) {
 tabs.forEach(t => {
 const active = t === tab;
 t.setAttribute('aria-selected', String(active));
 t.tabIndex = active ? 0 : -1;
 document.getElementById(t.getAttribute('aria-controls')).hidden = !active;
 });
 if(focus) tab.focus();
}
tabs.forEach((tab,index) => {
 tab.addEventListener('click', () => activate(tab,false));
 tab.addEventListener('keydown', e => {
 const keys = {ArrowLeft:(index+tabs.length-1)%tabs.length,ArrowRight:(index+1)%tabs.length,Home:0,End:tabs.length-1};
 if(e.key in keys){e.preventDefault();activate(tabs[keys[e.key]],true);}
 });
});

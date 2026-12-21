'use strict';
const email='dragonflangdigital.studio@gmail.com';
const langButtons=[...document.querySelectorAll('[data-lang]')];
const nav=document.getElementById('navigation');
const menu=document.querySelector('.menu');
const status=document.getElementById('copy-status');
let language='en';
function setLanguage(lang){language=lang==='bg'?'bg':'en';document.documentElement.lang=language;document.querySelectorAll('[data-en][data-bg]').forEach(el=>{el.textContent=el.dataset[language]});langButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===language)));document.title=language==='bg'?'Dragonflang Digital Studio — Георги | Уеб и дизайн':'Dragonflang Digital Studio — Georgi | Web & Design';nav.setAttribute('aria-label',language==='bg'?'Основна навигация':'Main navigation');menu.setAttribute('aria-label',menu.getAttribute('aria-expanded')==='true'?(language==='bg'?'Затвори менюто':'Close menu'):(language==='bg'?'Отвори менюто':'Open menu'));status.textContent='';}
langButtons.forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
function toggleMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?(language==='bg'?'Затвори менюто':'Close menu'):(language==='bg'?'Отвори менюто':'Open menu'));}
menu.addEventListener('click',()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false)));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggleMenu(false);menu.focus();}});
document.getElementById('copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(email);status.textContent=language==='bg'?'Имейлът е копиран.':'Email copied.';}catch{status.textContent=language==='bg'?'Маркирайте и копирайте имейла по-горе.':'Select and copy the email address above.';}});
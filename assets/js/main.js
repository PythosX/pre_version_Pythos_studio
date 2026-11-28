const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const setTheme=t=>{document.documentElement.dataset.theme=t;store.set('theme',t);const b=$('#theme');if(b)b.textContent=t==='dark'?'☀':'☾'};
document.documentElement.dataset.theme=store.get('theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
const links=[['articles.html','Articles'],['topics.html','Topics'],['about.html','About'],['articles.html?focus=1#search','Search']];
const pg=document.body.dataset.page;
$('#site-header').innerHTML=`<header class="nav"><div class="in"><a class="logo" href="index.html"><img src="assets/images/logo-icon.svg" alt="" width="36" height="36">Pythos Studio</a>
<nav id="menu" aria-label="Main">${links.map(([h,t])=>`<a href="${h}" class="${h.startsWith(pg==='archive'?'articles':pg)&&t!=='Search'?'on':''}">${t}</a>`).join('')}</nav>
<button class="ib" id="theme" aria-label="Toggle theme"></button><button class="ib" id="burger" aria-label="Menu" aria-expanded="false">☰</button></div></header>`;
$('#site-footer').innerHTML=`<footer><div class="wrap"><div><a class="logo" href="index.html"><img src="assets/images/logo-icon.svg" alt="" width="36" height="36">Pythos Studio</a><p class="mut">Technology, made understandable.<br>Built by curiosity.</p></div>
<div><a href="articles.html">Articles</a><a href="topics.html">Topics</a><a href="about.html">About</a><a href="contact.html">Contact</a></div>
<div><a href="https://github.com/" rel="noopener" target="_blank">GitHub</a><a href="https://x.com/" rel="noopener" target="_blank">X / Twitter</a><a href="https://www.linkedin.com/" rel="noopener" target="_blank">LinkedIn</a></div>
<p class="cr mut">© ${new Date().getFullYear()} Pythos Studio. System developed by Karan.</p></div></footer>`;
setTheme(document.documentElement.dataset.theme);
$('#theme').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
$('#burger').onclick=e=>{const o=$('#menu').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
const top=$('#top');top.onclick=()=>scrollTo({top:0});
addEventListener('scroll',()=>{const h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);$('#progress').style.width=(p*100)+'%';top.style.display=h.scrollTop>600?'block':'none'},{passive:true});

(async()=>{
  const slug=new URLSearchParams(location.search).get('slug');const body=$('#body');
  const fail=m=>{body.innerHTML=`<h1>Article not found</h1><p>${m}</p><a class="btn" href="articles.html">Browse articles</a>`};
  if(!slug||!/^[\w-]+$/.test(slug))return fail('No valid article was specified.');
  const all=await loadBlogs(),i=all.findIndex(a=>a.slug===slug);if(i<0)return fail('This article is not in the index.');
  const a=all[i];let html;try{const r=await fetch(a.base+'content.html');if(!r.ok)throw 0;html=await r.text()}catch(e){return fail('Its content file is missing.')}
  document.title=a.title+' — Pythos Studio';$('meta[name=description]').content=a.description;
  const url=location.origin+location.pathname+'?slug='+a.slug;
  $('#crumbs').innerHTML=`<a href="index.html">Home</a> / <a href="articles.html">Articles</a> / <a href="articles.html?cat=${encodeURIComponent(a.category)}">${esc(a.category)}</a>`;
  $('#head').innerHTML=`<span class="cat">${esc(a.category)}</span><h1>${esc(a.title)}</h1><p class="lead">${esc(a.description)}</p><p class="mut">By ${esc(a.author)} · ${fmt(a.publishedDate)} · ${a.readingTime} min read · ${esc(a.language||'')}</p>`;
  const c=$('#cover');c.src=a.base+a.coverImage;c.alt=a.title;c.hidden=!a.coverImage;
  body.innerHTML=html;
  $$('img',body).forEach(im=>{im.loading='lazy';const s=im.getAttribute('src');if(s&&!/^(https?:|\/|data:)/.test(s))im.src=a.base+s});
  $('#toc').innerHTML='<strong>On this page</strong>'+$$('h2,h3',body).map((h,n)=>{h.id='s'+n;return`<a class="${h.tagName.toLowerCase()==='h3'?'h3':''}" href="#s${n}">${esc(h.textContent)}</a>`}).join('');
  $$('pre',body).forEach(p=>{const b=document.createElement('button');b.className='cp';b.textContent='Copy';b.onclick=async()=>{try{await navigator.clipboard.writeText(p.innerText.replace(/Copy$/,'').trim());b.textContent='Copied!'}catch(e){b.textContent='Press Ctrl+C'}setTimeout(()=>b.textContent='Copy',1500)};p.append(b)});
  const e=encodeURIComponent;
  $('#share').innerHTML=`<span class="mut">Share:</span><button class="btn ghost" id="cl">Copy link</button><a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text=${e(a.title+' '+url)}">WhatsApp</a><a class="btn ghost" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${e(a.title)}&url=${e(url)}">X</a><a class="btn ghost" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=${e(url)}">LinkedIn</a>`;
  $('#cl').onclick=async ev=>{try{await navigator.clipboard.writeText(url);ev.target.textContent='Copied!'}catch(x){prompt('Copy this link',url)}};
  const n=all[i-1],p=all[i+1];
  $('#pn').innerHTML=(p?`<a href="article.html?slug=${p.slug}"><small>← Previous</small><br>${esc(p.title)}</a>`:'<span></span>')+(n?`<a href="article.html?slug=${n.slug}"><small>Next →</small><br>${esc(n.title)}</a>`:'<span></span>');
  const rel=all.filter(x=>x.slug!==slug).map(x=>({x,s:(x.category===a.category)*2+x.tags.filter(t=>a.tags.includes(t)).length})).sort((u,v)=>v.s-u.s).slice(0,3).map(o=>o.x);
  $('#related').innerHTML=rel.map(x=>card(x)).join('')||'<p class="mut">More articles coming soon.</p>';
  const ld=document.createElement('script');ld.type='application/ld+json';
  ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Article',headline:a.title,description:a.description,datePublished:a.publishedDate,author:{'@type':'Organization',name:a.author},image:new URL(a.base+a.coverImage,location.href).href,inLanguage:a.language});
  document.head.append(ld);
  if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();

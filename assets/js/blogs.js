const TOPICS=['AI & Tools','Development','Web & Software','Tech Explained','Tutorials','Digital Culture'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=d=>new Date(d).toLocaleDateString('en-IN',{year:'numeric',month:'short',day:'numeric'});
const inTopic=(a,t)=>a.category.toLowerCase().includes(t.toLowerCase())||t.toLowerCase().includes(a.category.toLowerCase());
let _cache;
async function loadBlogs(){
  if(_cache)return _cache;
  let slugs=[];try{const r=await fetch('blogs/index.json');if(!r.ok)throw 0;slugs=await r.json()}catch(e){console.warn('Could not read blogs/index.json');return _cache=[]}
  const res=await Promise.allSettled([...new Set(slugs)].map(async s=>{const r=await fetch(`blogs/${s}/article.json`);if(!r.ok)throw s;const a=await r.json();
    if(!a.title||!a.publishedDate)throw s;return{description:'',tags:[],category:'Uncategorized',readingTime:1,author:'Pythos Studio',...a,slug:s,base:`blogs/${s}/`}}));
  res.forEach((r,i)=>r.status==='rejected'&&console.warn('Skipped invalid article:',slugs[i]));
  return _cache=res.filter(r=>r.status==='fulfilled').map(r=>r.value).sort((a,b)=>new Date(b.publishedDate)-new Date(a.publishedDate));
}
const card=(a,cls='')=>`<a class="card ${cls}" href="article.html?slug=${encodeURIComponent(a.slug)}"><img loading="lazy" src="${esc(a.base+(a.coverImage||''))}" alt="" width="640" height="360"><div><span class="cat">${esc(a.category)}</span><h3>${esc(a.title)}</h3><p>${esc(a.description)}</p><small>${fmt(a.publishedDate)} · ${a.readingTime} min read</small></div></a>`;
const topicLinks=()=>TOPICS.map(t=>`<a href="articles.html?cat=${encodeURIComponent(t)}">${esc(t)}</a>`).join('');
(async()=>{
  const page=document.body.dataset.page;
  if(page==='topics'||page==='home')$('#topics').innerHTML=topicLinks();
  if(!['home','archive'].includes(page))return;
  const all=await loadBlogs();
  if(page==='home'){
    const f=all.find(a=>a.featured)||all[0];
    $('#featured').innerHTML=f?card(f,'feat'):'<p class="mut">No articles yet.</p>';
    $('#latest').innerHTML=all.slice(0,6).map(a=>card(a)).join('');
    const nf=$('#news');nf.onsubmit=e=>{e.preventDefault();const v=$('#em').value.trim(),m=$('#newsmsg');
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v)){m.className='err';m.textContent='Please enter a valid email address.';return}
      m.className='ok';m.textContent='Email looks valid, but newsletter integration is not set up yet — nothing was saved.'};
  }
  if(page==='archive'){
    const P=new URLSearchParams(location.search);let cat=P.get('cat')||'',per=9;
    const q=$('#q'),sort=$('#sort');q.id='search';q.value=P.get('q')||'';if(P.get('focus'))q.focus();
    const draw=()=>{
      $('#chips').innerHTML=['All',...TOPICS].map(t=>`<button class="${(t==='All'&&!cat)||t===cat?'on':''}" data-t="${esc(t)}">${esc(t)}</button>`).join('');
      const s=q.value.toLowerCase().trim();
      let r=all.filter(a=>(!cat||inTopic(a,cat))&&(!s||[a.title,a.description,a.category,...a.tags].join(' ').toLowerCase().includes(s)));
      if(sort.value==='old')r=[...r].reverse();
      $('#list').innerHTML=r.slice(0,per).map(a=>card(a)).join('');$('#empty').hidden=r.length>0;$('#more').hidden=r.length<=per;
    };
    $('#chips').onclick=e=>{const t=e.target.dataset.t;if(t){cat=t==='All'?'':t;per=9;draw()}};
    q.oninput=()=>{per=9;draw()};sort.onchange=draw;$('#more').onclick=()=>{per+=9;draw()};draw();
  }
})();

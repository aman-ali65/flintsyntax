/* NovaWave – interactions */
document.addEventListener('DOMContentLoaded',()=>{
  const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
  // mobile nav
  const b=$('.burger'),n=$('.nav');
  if(b&&n)b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  // FAQ accordion
  $$('.acc button').forEach(btn=>btn.addEventListener('click',()=>{
    const d=btn.parentElement,open=d.classList.contains('on');
    $$('.acc div').forEach(x=>{x.classList.remove('on');$('button',x).setAttribute('aria-expanded',false)});
    if(!open){d.classList.add('on');btn.setAttribute('aria-expanded',true)}
  }));
  // testimonial slider
  const sl=$$('.slide');
  if(sl.length){let i=0;const c=$('.count');
    const go=k=>{i=(k+sl.length)%sl.length;sl.forEach((s,j)=>s.classList.toggle('on',j===i));if(c)c.textContent='0'+(i+1)+' / 0'+sl.length};
    $$('[data-dir]').forEach(x=>x.addEventListener('click',()=>go(i+ +x.dataset.dir)));go(0)}
  // blog filter + search + pager
  const posts=$$('.post');
  if(posts.length){let cat='all',q='';
    const run=()=>posts.forEach(p=>{const ok=(cat==='all'||p.dataset.cat===cat)&&p.textContent.toLowerCase().includes(q);p.style.display=ok?'':'none'});
    $$('.chip').forEach(c=>c.addEventListener('click',()=>{$$('.chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');cat=c.dataset.cat;run()}));
    const s=$('.search input');if(s)s.addEventListener('input',()=>{q=s.value.trim().toLowerCase();run()});
    $$('.pager button').forEach(p=>p.addEventListener('click',()=>{if(p.dataset.pg){$$('.pager button').forEach(x=>x.classList.remove('on'));p.classList.add('on')}}))}
  // forms (front-end validation only)
  $$('form[data-form]').forEach(f=>f.addEventListener('submit',e=>{
    e.preventDefault();let ok=true;
    $$('[required]',f).forEach(el=>{const bad=!el.value.trim()||(el.type==='email'&&!/^\S+@\S+\.\S+$/.test(el.value));el.classList.toggle('err',bad);if(bad)ok=false});
    const m=$('.fmsg',f)||$('#fmsg');
    if(m){m.style.color=ok?'#16794c':'#e5484d';m.textContent=ok?(f.dataset.form==='contact'?'Thanks! We will get back to you within 24 hours.':'Thanks for subscribing!'):'Please fill in the highlighted fields.'}
    if(ok)f.reset();
  }));
});

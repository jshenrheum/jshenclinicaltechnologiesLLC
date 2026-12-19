(()=>{const bar=document.querySelector('.topbar'),hero=document.querySelector('.hero');
new IntersectionObserver(([e])=>bar.classList.toggle('show',!e.isIntersecting),{rootMargin:'-80px 0px 0px 0px'}).observe(hero);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.approach-grid>div:first-child,.founder-grid>div:first-child,.contact-grid>div').forEach(el=>el.classList.add('reveal'));
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));})();
document.querySelectorAll('.map-toggle').forEach(btn=>btn.addEventListener('click',()=>{
  const node=btn.closest('.map-node');const open=!node.classList.contains('open');
  node.classList.toggle('open',open);btn.setAttribute('aria-expanded',String(open));
}));

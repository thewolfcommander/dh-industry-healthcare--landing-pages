// Mobile Nav
const tog=document.querySelector('.tog'),links=document.querySelector('.links');tog?.addEventListener('click',()=>{links.style.display=links.style.display==='flex'?'none':'flex',tog.setAttribute('aria-expanded',links.style.display==='flex')});

// Counter
const animateNum=e=>{const t=parseInt(e.getAttribute('data-n')),a=2e3,n=t/(a/16);let r=0;const o=()=>{r+=n,r<t?(e.textContent=Math.floor(r),requestAnimationFrame(o)):e.textContent=t};o()};
const numObs=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(animateNum(e.target),numObs.unobserve(e.target))})},{threshold:.5});
document.querySelectorAll('[data-n]').forEach(e=>numObs.observe(e));

// Card Animations
const cObs=new IntersectionObserver(e=>{e.forEach((e,t)=>{e.isIntersecting&&(setTimeout(()=>{e.target.style.opacity='1',e.target.style.transform='translateY(0)'},80*t),cObs.unobserve(e.target))})},{threshold:.1});
document.querySelectorAll('.card,.inst-card,.price-card').forEach(e=>{e.style.opacity='0',e.style.transform='translateY(30px)',e.style.transition='all 0.6s ease',cObs.observe(e)});

// Form Submit
document.querySelector('.form')?.addEventListener('submit',e=>{e.preventDefault();const t=document.createElement('div');t.textContent='✓ Welcome! Check your email to get started.',t.style.cssText='background:white;color:var(--primary);padding:1.5rem;margin-top:1rem;border-radius:50px;font-weight:700;text-align:center',document.querySelector('.cta').appendChild(t),e.target.reset(),setTimeout(()=>t.remove(),4e3)});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(e=>{e.addEventListener('click',function(e){e.preventDefault();const t=document.querySelector(this.getAttribute('href'));t&&window.scrollTo({top:t.offsetTop-80,behavior:'smooth'})})});

// Course Cards
document.querySelectorAll('.card').forEach(e=>{e.addEventListener('click',()=>{const t=e.querySelector('h3').textContent;alert(`Course: ${t}\n\nThis would open detailed course information, curriculum, and enrollment options.`)})});

// Accessibility
document.addEventListener('keydown',e=>{'Tab'===e.key&&document.body.classList.add('keyboard-nav')}),document.addEventListener('mousedown',()=>document.body.classList.remove('keyboard-nav'));
const style=document.createElement('style');style.textContent='body.keyboard-nav *:focus{outline:2px solid var(--primary);outline-offset:3px}',document.head.appendChild(style);

console.log('%c🎓 SkillForge','color:#8B5CF6;font-size:28px;font-weight:bold'),console.log('%cMaster New Skills','color:#EC4899;font-size:14px');

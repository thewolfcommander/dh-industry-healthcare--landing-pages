// Mobile Nav
const menuTog=document.querySelector('.menu-tog'),navUl=document.querySelector('.nav-ul');menuTog?.addEventListener('click',()=>{navUl.style.display=navUl.style.display==='flex'?'none':'flex',menuTog.setAttribute('aria-expanded',navUl.style.display==='flex')});

// Scroll Animations
const obs=new IntersectionObserver(e=>{e.forEach((e,t)=>{e.isIntersecting&&(setTimeout(()=>{e.target.style.opacity='1',e.target.style.transform='translateY(0)'},80*t),obs.unobserve(e.target))})},{threshold:.1});
document.querySelectorAll('.feat,.inv-card,.p-card').forEach(e=>{e.style.opacity='0',e.style.transform='translateY(30px)',e.style.transition='all 0.6s ease',obs.observe(e)});

// Email Form
document.querySelector('.email-form')?.addEventListener('submit',e=>{e.preventDefault();const t=document.createElement('div');t.textContent='✓ Welcome! Download the app to claim your $10 bonus.',t.style.cssText='background:white;color:var(--primary);padding:1.5rem;margin-top:1rem;border-radius:50px;font-weight:700',document.querySelector('.download').appendChild(t),e.target.reset(),setTimeout(()=>t.remove(),4e3)});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(e=>{e.addEventListener('click',function(e){e.preventDefault();const t=document.querySelector(this.getAttribute('href'));t&&window.scrollTo({top:t.offsetTop-80,behavior:'smooth'})})});

// Investment Cards
document.querySelectorAll('.inv-card').forEach(e=>{e.addEventListener('click',()=>{const t=e.querySelector('h3').textContent;alert(`${t}\n\nThis would show detailed investment information, historical performance, and allocation options.`)})});

// Phone Chart Animation
const chart=document.querySelector('.portfolio-chart');if(chart){for(let i=0;i<20;i++){const bar=document.createElement('div');bar.style.cssText=`position:absolute;bottom:10px;left:${i*13+10}px;width:8px;height:${Math.random()*150+30}px;background:rgba(255,255,255,0.3);border-radius:4px;animation:barGrow 1s ease ${i*.05}s forwards;opacity:0`;chart.appendChild(bar)}
const barStyle=document.createElement('style');barStyle.textContent='@keyframes barGrow{to{opacity:1}}';document.head.appendChild(barStyle)}

// Accessibility
document.addEventListener('keydown',e=>{'Tab'===e.key&&document.body.classList.add('keyboard-nav')}),document.addEventListener('mousedown',()=>document.body.classList.remove('keyboard-nav'));
const style=document.createElement('style');style.textContent='body.keyboard-nav *:focus{outline:2px solid var(--primary);outline-offset:3px}',document.head.appendChild(style);

console.log('%c💰 WealthWise','color:#10B981;font-size:28px;font-weight:bold'),console.log('%cSmart Investing Made Simple','color:#3B82F6;font-size:14px');

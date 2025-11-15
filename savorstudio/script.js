// Mobile Navigation
const navToggle=document.querySelector('.nav-toggle'),navList=document.querySelector('.nav-list');navToggle?.addEventListener('click',()=>{const e=navToggle.getAttribute('aria-expanded')==='true';navToggle.setAttribute('aria-expanded',!e),navList.style.display=navList.style.display==='flex'?'none':'flex'});

// Dish Card Animations
const dishObserver=new IntersectionObserver(e=>{e.forEach((e,t)=>{e.isIntersecting&&(setTimeout(()=>{e.target.style.opacity='1',e.target.style.transform='translateY(0)'},100*t),dishObserver.unobserve(e.target))})},{threshold:.1});
document.querySelectorAll('.dish-card').forEach(e=>{e.style.opacity='0',e.style.transform='translateY(30px)',e.style.transition='all 0.6s ease',dishObserver.observe(e)});

// Dish Card Keyboard
document.querySelectorAll('.dish-card').forEach(e=>{e.addEventListener('keypress',t=>{'Enter'===t.key&&alert(`${e.querySelector('h3').textContent}\n\n${e.querySelector('p').textContent}\n\nPrice: ${e.querySelector('.price').textContent}`)})});

// Reservation Form
document.querySelector('.res-form')?.addEventListener('submit',e=>{e.preventDefault();const t=document.createElement('div');t.textContent='✓ Reservation confirmed! Check your email for details.',t.style.cssText='background:#27ae60;color:white;padding:1.5rem;margin-top:1rem;text-align:center;font-weight:700;animation:slideIn 0.5s',document.querySelector('.res-form').appendChild(t),e.target.reset(),setTimeout(()=>t.remove(),4e3)});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(e=>{e.addEventListener('click',function(e){e.preventDefault();const t=document.querySelector(this.getAttribute('href'));t&&window.scrollTo({top:t.offsetTop-80,behavior:'smooth'})})});

// Parallax Hero
window.addEventListener('scroll',()=>{const e=window.pageYOffset;document.querySelector('.hero')&&(document.querySelector('.hero').style.backgroundPositionY=`${.5*e}px`)});

// Visual Box Animations
const visualObserver=new IntersectionObserver(e=>{e.forEach((e,t)=>{e.isIntersecting&&(setTimeout(()=>{e.target.style.opacity='1',e.target.style.transform='scale(1)'},150*t),visualObserver.unobserve(e.target))})},{threshold:.2});
document.querySelectorAll('.visual-box').forEach(e=>{e.style.opacity='0',e.style.transform='scale(0.8)',e.style.transition='all 0.8s ease',visualObserver.observe(e)});

// Chef Card Animations
const chefObserver=new IntersectionObserver(e=>{e.forEach((e,t)=>{e.isIntersecting&&(setTimeout(()=>{e.target.style.opacity='1',e.target.style.transform='translateY(0)'},150*t),chefObserver.unobserve(e.target))})},{threshold:.1});
document.querySelectorAll('.chef-card').forEach(e=>{e.style.opacity='0',e.style.transform='translateY(30px)',e.style.transition='all 0.6s ease',chefObserver.observe(e)});

// CTA Buttons
document.querySelectorAll('.btn-primary,.btn-secondary').forEach(e=>{e.addEventListener('click',()=>{e.textContent.includes('Reserve')?document.querySelector('#reservations').scrollIntoView({behavior:'smooth'}):document.querySelector('#menu').scrollIntoView({behavior:'smooth'})})});

// Accessibility
document.addEventListener('keydown',e=>{'Tab'===e.key&&document.body.classList.add('keyboard-nav')}),document.addEventListener('mousedown',()=>{document.body.classList.remove('keyboard-nav')});
const style=document.createElement('style');style.textContent='body.keyboard-nav *:focus{outline:3px solid var(--primary);outline-offset:3px}',document.head.appendChild(style);

console.log('%cSavorStudio','color:#C9A86A;font-size:28px;font-weight:bold'),console.log('%cExquisite Dining','color:#2C1810;font-size:14px');

// Mobile Menu
const menuBtn=document.querySelector('.menu-btn'),menu=document.querySelector('.menu');menuBtn?.addEventListener('click',()=>{menu.style.display=menu.style.display==='flex'?'none':'flex',menuBtn.setAttribute('aria-expanded',menu.style.display==='flex')});

// Work Items Animation
const workObs=new IntersectionObserver(e=>{e.forEach((e,t)=>{e.isIntersecting&&(setTimeout(()=>{e.target.style.opacity='1',e.target.style.transform='translateY(0)'},100*t),workObs.unobserve(e.target))})},{threshold:.1});
document.querySelectorAll('.work-item,.service,.team-member').forEach(e=>{e.style.opacity='0',e.style.transform='translateY(30px)',e.style.transition='all 0.6s ease',workObs.observe(e)});

// Work Item Click
document.querySelectorAll('.work-item').forEach(e=>{e.addEventListener('click',()=>{const t=e.querySelector('h3').textContent,a=e.querySelector('.work-tag').textContent;alert(`${t}\n\nCategory: ${a}\n\nThis would open a detailed case study with full project overview, process, and results.`)})});

// Contact Form
document.querySelector('.contact-form')?.addEventListener('submit',e=>{e.preventDefault();const t=document.createElement('div');t.textContent='✓ Thanks for reaching out! We\'ll get back to you within 24 hours.',t.style.cssText='background:#10b981;color:white;padding:1.5rem;margin-top:1rem;border-radius:10px;text-align:center;font-weight:700',document.querySelector('.contact-form').appendChild(t),e.target.reset(),setTimeout(()=>t.remove(),5e3)});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(e=>{e.addEventListener('click',function(e){e.preventDefault();const t=document.querySelector(this.getAttribute('href'));t&&window.scrollTo({top:t.offsetTop-80,behavior:'smooth'})})});

// CTA Buttons
document.querySelectorAll('.btn1,.btn2').forEach(e=>{e.addEventListener('click',()=>{e.textContent.includes('Work')?document.querySelector('#work').scrollIntoView({behavior:'smooth'}):document.querySelector('#contact').scrollIntoView({behavior:'smooth'})})});

// Parallax Shapes
window.addEventListener('scroll',()=>{const e=window.pageYOffset;document.querySelectorAll('.shape').forEach((t,a)=>{const n=.5+.1*a;t.style.transform=`translateY(${e*n}px) rotate(${e*.05}deg)`})});

// Service Hover Effect
document.querySelectorAll('.service').forEach(e=>{e.addEventListener('mouseenter',()=>{const t=e.querySelector('.service-num');t.style.transform='scale(1.2)',t.style.opacity='1'}),e.addEventListener('mouseleave',()=>{const t=e.querySelector('.service-num');t.style.transform='scale(1)',t.style.opacity='.5'})});

// Accessibility
document.addEventListener('keydown',e=>{'Tab'===e.key&&document.body.classList.add('keyboard-nav')}),document.addEventListener('mousedown',()=>document.body.classList.remove('keyboard-nav'));
const style=document.createElement('style');style.textContent='body.keyboard-nav *:focus{outline:2px solid var(--primary);outline-offset:3px}',document.head.appendChild(style);

console.log('%cPixelCraft','color:#FF6B6B;font-size:32px;font-weight:bold'),console.log('%cCrafting Digital Experiences','color:#4ECDC4;font-size:14px');

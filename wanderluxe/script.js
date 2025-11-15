// Mobile Menu
const menu=document.querySelector('.menu'),menuList=document.querySelector('.menu-list');menu?.addEventListener('click',()=>{menuList.style.display=menuList.style.display==='flex'?'none':'flex',menu.setAttribute('aria-expanded',menuList.style.display==='flex')});

// Destination Cards Animation
const destObs=new IntersectionObserver(e=>{e.forEach((e,t)=>{e.isIntersecting&&(setTimeout(()=>{e.target.style.opacity='1',e.target.style.transform='translateY(0)'},100*t),destObs.unobserve(e.target))})},{threshold:.1});
document.querySelectorAll('.dest-card,.exp-item,.pkg-card').forEach(e=>{e.style.opacity='0',e.style.transform='translateY(30px)',e.style.transition='all 0.6s ease',destObs.observe(e)});

// Contact Form
document.querySelector('.contact-form')?.addEventListener('submit',e=>{e.preventDefault();const t=document.createElement('div');t.textContent='✓ Request received! Our travel expert will contact you within 24 hours.',t.style.cssText='background:#27ae60;color:white;padding:1.5rem;margin-top:1rem;border-radius:10px;text-align:center;font-weight:700',document.querySelector('.contact-form').appendChild(t),e.target.reset(),setTimeout(()=>t.remove(),5e3)});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(e=>{e.addEventListener('click',function(e){e.preventDefault();const t=document.querySelector(this.getAttribute('href'));t&&window.scrollTo({top:t.offsetTop-80,behavior:'smooth'})})});

// Parallax Effect
window.addEventListener('scroll',()=>{const e=window.pageYOffset;document.querySelector('.bg-video')&&(document.querySelector('.overlay').style.opacity=Math.min(1,.7+e/1e3))});

// Destination Card Click
document.querySelectorAll('.dest-card').forEach(e=>{e.addEventListener('click',()=>{const t=e.querySelector('h3').textContent;alert(`Exploring ${t}\n\nThis would open detailed destination information in a real implementation.`)})});

// Package Details
document.querySelectorAll('.pkg-btn').forEach(e=>{e.addEventListener('click',t=>{t.stopPropagation();const a=e.closest('.pkg-card').querySelector('h3').textContent;alert(`Package: ${a}\n\nThis would show detailed package information and booking options.`)})});

// Accessibility
document.addEventListener('keydown',e=>{'Tab'===e.key&&document.body.classList.add('keyboard-nav')}),document.addEventListener('mousedown',()=>document.body.classList.remove('keyboard-nav'));
const style=document.createElement('style');style.textContent='body.keyboard-nav *:focus{outline:2px solid var(--primary);outline-offset:3px}',document.head.appendChild(style);

console.log('%cWanderLuxe','color:#43C6AC;font-size:28px;font-weight:bold;font-style:italic'),console.log('%cLuxury Travel Experiences','color:#F0B27A;font-size:14px');

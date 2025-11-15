// Mobile Menu
const menuBtn=document.querySelector('.menu-btn'),navMenu=document.querySelector('.nav-menu');menuBtn?.addEventListener('click',()=>{const e=menuBtn.getAttribute('aria-expanded')==='true';menuBtn.setAttribute('aria-expanded',!e),navMenu.style.display=navMenu.style.display==='flex'?'none':'flex'});

// Counter Animation
const animateCounter=e=>{const t=parseInt(e.getAttribute('data-count')),a=2e3,n=t/(a/16);let r=0;const o=()=>{r+=n,r<t?(e.textContent=Math.floor(r),requestAnimationFrame(o)):e.textContent=t};o()};
const counterObserver=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(animateCounter(e.target),counterObserver.unobserve(e.target))})},{threshold:.5});
document.querySelectorAll('.stat-num').forEach(e=>counterObserver.observe(e));

// Property Card Animations
const cardObserver=new IntersectionObserver(e=>{e.forEach((e,t)=>{e.isIntersecting&&(setTimeout(()=>{e.target.style.opacity='1',e.target.style.transform='translateY(0)'},100*t),cardObserver.unobserve(e.target))})},{threshold:.1});
document.querySelectorAll('.property-card').forEach(e=>{e.style.opacity='0',e.style.transform='translateY(30px)',e.style.transition='all 0.6s ease',cardObserver.observe(e)});

// Wishlist Toggle
document.querySelectorAll('.wishlist-btn').forEach(e=>{e.addEventListener('click',t=>{t.stopPropagation(),e.textContent=e.textContent==='♡'?'♥':'♡',e.style.color=e.textContent==='♥'?'var(--accent)':'inherit'})});

// View Toggle
document.querySelectorAll('.view-btn').forEach(e=>{e.addEventListener('click',()=>{document.querySelectorAll('.view-btn').forEach(e=>e.classList.remove('active')),e.classList.add('active');const t=document.querySelector('.properties-grid');'list'===e.getAttribute('data-view')?(t.style.gridTemplateColumns='1fr',document.querySelectorAll('.property-card').forEach(e=>{e.style.display='grid',e.style.gridTemplateColumns='300px 1fr'})):(t.style.gridTemplateColumns='repeat(auto-fill,minmax(350px,1fr))',document.querySelectorAll('.property-card').forEach(e=>{e.style.display='block'}))})});

// Search Form
document.querySelector('.property-search')?.addEventListener('submit',e=>{e.preventDefault();const t=document.getElementById('location').value,a=document.getElementById('property-type').value,n=document.getElementById('price-range').value,r=document.createElement('div');r.textContent=`Searching for ${a} in ${t} with ${n}...`,r.style.cssText='background:var(--accent);color:white;padding:1rem;border-radius:10px;margin-top:1rem;animation:fadeIn 0.5s',document.querySelector('.property-search').appendChild(r),setTimeout(()=>r.remove(),3e3)});

// Contact Form
document.querySelector('.contact-form')?.addEventListener('submit',e=>{e.preventDefault();const t=document.createElement('div');t.textContent='✓ Message sent successfully! We\'ll get back to you soon.',t.style.cssText='background:#27ae60;color:white;padding:1.5rem;border-radius:10px;margin-top:1rem;text-align:center;font-weight:700',document.querySelector('.contact-form').appendChild(t),e.target.reset(),setTimeout(()=>t.remove(),4e3)});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(e=>{e.addEventListener('click',function(e){e.preventDefault();const t=document.querySelector(this.getAttribute('href'));t&&window.scrollTo({top:t.offsetTop-80,behavior:'smooth'})})});

// Navbar Scroll
window.addEventListener('scroll',()=>{const e=document.querySelector('.navbar');window.pageYOffset>50?e.style.boxShadow='0 5px 20px rgba(0,0,0,0.15)':e.style.boxShadow='0 2px 10px rgba(0,0,0,0.1)'});

// Parallax Effect
window.addEventListener('scroll',()=>{const e=window.pageYOffset;document.querySelector('.hero-bg')&&(document.querySelector('.hero-bg').style.transform=`translateY(${.5*e}px)`)});

// Property View Details
document.querySelectorAll('.btn-view').forEach(e=>{e.addEventListener('click',()=>{const e=e.closest('.property-card').querySelector('.property-name').textContent;alert(`Viewing details for: ${e}\n\nThis would open a detailed property page in a real implementation.`)})});

// Accessibility
document.addEventListener('keydown',e=>{'Tab'===e.key&&document.body.classList.add('keyboard-nav')}),document.addEventListener('mousedown',()=>{document.body.classList.remove('keyboard-nav')});
const style=document.createElement('style');style.textContent='body.keyboard-nav *:focus{outline:2px solid var(--accent);outline-offset:2px}',document.head.appendChild(style);

console.log('%cUrbanNest','color:#E74C3C;font-size:24px;font-weight:bold'),console.log('%cFind Your Dream Home','color:#2C3E50;font-size:14px');

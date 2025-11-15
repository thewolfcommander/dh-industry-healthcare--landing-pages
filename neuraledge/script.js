// Mobile Menu
const toggle=document.querySelector('.toggle'),links=document.querySelector('.links');toggle?.addEventListener('click',()=>{const e=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',!e),links.style.display=links.style.display==='flex'?'none':'flex'});

// Counter Animation
const animateVal=e=>{const t=parseFloat(e.getAttribute('data-val')),a=2e3,n=t/(a/16);let r=0;const o=t%1!==0,s=()=>{r+=n,r<t?(e.textContent=o?r.toFixed(1):Math.floor(r),requestAnimationFrame(s)):e.textContent=o?t.toFixed(1):t};s()};
const valObserver=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(animateVal(e.target),valObserver.unobserve(e.target))})},{threshold:.5});
document.querySelectorAll('[data-val]').forEach(e=>valObserver.observe(e));

// Card Animations
const cardObs=new IntersectionObserver(e=>{e.forEach((e,t)=>{e.isIntersecting&&(setTimeout(()=>{e.target.style.opacity='1',e.target.style.transform='translateY(0)'},100*t),cardObs.unobserve(e.target))})},{threshold:.1});
document.querySelectorAll('.card,.sol-card,.price-card').forEach(e=>{e.style.opacity='0',e.style.transform='translateY(30px)',e.style.transition='all 0.6s ease',cardObs.observe(e)});

// Demo Form
document.querySelector('.demo-form')?.addEventListener('submit',e=>{e.preventDefault();const t=document.querySelector('.demo-form input').value,a=document.createElement('div');a.textContent=`✓ Demo request sent to ${t}!`,a.style.cssText='background:white;color:var(--dark);padding:1.5rem;margin-top:1rem;border-radius:50px;font-weight:700;text-align:center;animation:fadeIn 0.5s',document.querySelector('.cta-section').appendChild(a),e.target.reset(),setTimeout(()=>a.remove(),4e3)});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(e=>{e.addEventListener('click',function(e){e.preventDefault();const t=document.querySelector(this.getAttribute('href'));t&&window.scrollTo({top:t.offsetTop-80,behavior:'smooth'})})});

// Particles Animation
const particles=document.getElementById('particles');for(let i=0;i<50;i++){const dot=document.createElement('div');dot.style.cssText=`position:absolute;width:${Math.random()*4+1}px;height:${Math.random()*4+1}px;background:rgba(99,102,241,${Math.random()*0.5+0.2});border-radius:50%;top:${Math.random()*100}%;left:${Math.random()*100}%;animation:float ${Math.random()*10+10}s ease-in-out infinite;animation-delay:${Math.random()*5}s`;particles.appendChild(dot)}
const floatStyle=document.createElement('style');floatStyle.textContent='@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-20px)}}';document.head.appendChild(floatStyle);

// Accessibility
document.addEventListener('keydown',e=>{'Tab'===e.key&&document.body.classList.add('keyboard-nav')}),document.addEventListener('mousedown',()=>document.body.classList.remove('keyboard-nav'));
const style=document.createElement('style');style.textContent='body.keyboard-nav *:focus{outline:2px solid var(--primary);outline-offset:3px}',document.head.appendChild(style);

console.log('%cNeuralEdge','color:#6366f1;font-size:28px;font-weight:bold'),console.log('%cNext-Gen AI Platform','color:#818cf8;font-size:14px');

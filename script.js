// Filter button toggles
document.querySelectorAll('.btn-option').forEach(btn=>{btn.addEventListener('click',function(){this.parentElement.querySelectorAll('.btn-option').forEach(b=>b.classList.remove('active'));this.classList.add('active')})});

// Favorite buttons
document.querySelectorAll('.property-favorite').forEach(btn=>{btn.addEventListener('click',e=>{e.stopPropagation();btn.textContent=btn.textContent==='♥'?'♡':'♥'})});

// Property card animations
const observer=new IntersectionObserver(e=>{e.forEach((t,i)=>{t.isIntersecting&&setTimeout(()=>{t.target.style.opacity='1';t.target.style.transform='translateY(0)'},60*i)})},{threshold:.1});
document.querySelectorAll('.property-card').forEach(e=>{e.style.opacity='0';e.style.transform='translateY(20px)';e.style.transition='all .5s ease';observer.observe(e)});

console.log('%c Urbanest ','background:#1E293B;color:#fff;padding:8px;font-weight:bold');

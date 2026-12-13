const menuBtn=document.getElementById('menuBtn');
const nav=document.getElementById('nav');
menuBtn.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const bars=document.querySelectorAll('.bar i');
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.style.width=entry.target.dataset.w+'%';}
  });
});
bars.forEach(bar=>observer.observe(bar));
document.getElementById('contactForm').addEventListener('submit',function(e){
  e.preventDefault();
  document.getElementById('formMsg').textContent='Thank you! Your message has been received.';
  this.reset();
});

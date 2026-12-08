// mobile menu
const btn=document.querySelector('.menu-btn'),links=document.querySelector('.links');
if(btn)btn.addEventListener('click',()=>{links.classList.toggle('open');btn.setAttribute('aria-expanded',links.classList.contains('open'))});

// active nav link
const here=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.links a').forEach(a=>{if(a.getAttribute('href')===here)a.classList.add('active')});

// scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// hero rotating phrase
const el=document.getElementById('typed');
if(el){
  const words=['payment systems','legacy migrations','API gateways','production monitoring'];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){el.textContent=words[0]}else{
    let w=0,c=0,del=false;
    (function tick(){
      const word=words[w];
      el.textContent=word.slice(0,c);
      if(!del&&c===word.length){del=true;return setTimeout(tick,1600)}
      if(del&&c===0){del=false;w=(w+1)%words.length}
      c+=del?-1:1;
      setTimeout(tick,del?35:70);
    })();
  }
}

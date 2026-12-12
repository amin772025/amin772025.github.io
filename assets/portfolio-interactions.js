(()=> {
 const root=document.documentElement;root.classList.add('js-ready');
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.site-nav');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));}
 const current=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('.site-nav a').forEach(a=>{if(a.getAttribute('href')===current)a.setAttribute('aria-current','page')});
 const pageArt={
  'index.html':{image:'home.svg',label:'DIGITAL BUILDER / AMINVZD'},
  'projects.html':{image:'projects.svg',label:'SELECTED WORK / DIGITAL PRODUCTS'},
  'tools.html':{image:'tools.svg',label:'DEVELOPER TOOLKIT / WORKFLOW'},
  'languages.html':{image:'languages.svg',label:'LANGUAGES / TECHNOLOGY STACK'},
  'articles.html':{image:'articles.svg',label:'FIELD NOTES / KNOWLEDGE'},
  'faq.html':{image:'faq.svg',label:'QUESTIONS / CLEAR ANSWERS'},
  'about.html':{image:'about.svg',label:'ABOUT / THE PERSON BEHIND THE WORK'},
  'certifications.html':{image:'certifications.svg',label:'CREDENTIALS / LEARNING / ACHIEVEMENTS'}
 };
 const art=pageArt[current]||pageArt['index.html'];
 const makeImage=()=>{const img=document.createElement('img');img.src='assets/covers/'+art.image;img.alt='';img.decoding='async';img.loading=current==='index.html'?'eager':'lazy';return img;};
 if(current==='index.html'){
  const visual=document.querySelector('.hero-visual');
  if(visual&&!visual.querySelector('.home-art-image')){const img=makeImage();img.className='home-art-image';visual.prepend(img);}
 }else{
  const header=document.querySelector('.site-header');
  if(header&&!document.querySelector('.page-art')){
   const banner=document.createElement('div');banner.className='page-art';banner.setAttribute('role','img');banner.setAttribute('aria-label',art.label);
   banner.append(makeImage());const label=document.createElement('span');label.className='page-art-label';label.textContent=art.label;banner.append(label);header.insertAdjacentElement('afterend',banner);
  }
 }
 const progress=document.querySelector('.scroll-progress');
 const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=(max>0?scrollY/max*100:0)+'%'};
 addEventListener('scroll',update,{passive:true});update();
 const revealNodes=document.querySelectorAll('.reveal,.focus-card,.work-card,.skill-group,.about-card,.project-card,.faq-item,.article-full');
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});revealNodes.forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=Math.min(i%5,4)*65+'ms';io.observe(el)})}else revealNodes.forEach(el=>el.classList.add('is-visible'));
 document.querySelectorAll('.work-card').forEach(card=>card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.setProperty('--card-x',((e.clientX-r.left)/r.width*100)+'%');card.style.setProperty('--card-y',((e.clientY-r.top)/r.height*100)+'%')}));
 let raf=0;addEventListener('pointermove',e=>{if(raf)return;raf=requestAnimationFrame(()=>{root.style.setProperty('--mx',e.clientX+'px');root.style.setProperty('--my',e.clientY+'px');raf=0})},{passive:true});
})();
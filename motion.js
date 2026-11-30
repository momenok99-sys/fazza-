'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const data=[{image:'/assets/partner-hero.webp',alt:'فني يقدم المساعدة على الطريق',title:'خبرتك تصنع الفرق.',description:'انضم إلى منظومة تربط مقدمي خدمات الطريق بفرص العمل.',link:'/partners/#providers',cta:'اكتشف فرص الانضمام'},{image:'/assets/fleet.webp',alt:'سطحة تنقل مركبة',title:'شراكات توسّع الأثر.',description:'حلول تعاون للشركات والجهات التي تخدم أصحاب المركبات.',link:'/partners/#business',cta:'اكتشف فرص التعاون'},{image:'/assets/uniform-close.webp',alt:'زي فزاع البرتقالي والكحلي',title:'السند يبدأ من الميدان.',description:'تعرّف على خدمات المساعدة على الطريق ومجالاتها.',link:'/services/',cta:'استعرض الخدمات'}];
const tabs=[...document.querySelectorAll('.experience-tab')];let active=0;let version=0;let engine=null;
function activate(i,focus=false){if(i===active){if(focus)tabs[i].focus();return}active=i;const token=++version;tabs.forEach((t,j)=>{t.classList.toggle('active',i===j);t.setAttribute('aria-selected',String(i===j));t.tabIndex=i===j?0:-1});if(focus)tabs[i].focus();const panel=document.querySelector('#experience-panel'),img=document.querySelector('#experience-photo'),copy=panel.querySelector('.experience-copy'),d=data[i];panel.setAttribute('aria-labelledby',tabs[i].id);function update(){if(token!==version)return;img.src=d.image;img.alt=d.alt;document.querySelector('#experience-title').textContent=d.title;document.querySelector('#experience-description').textContent=d.description;const link=document.querySelector('#experience-link');link.href=d.link;link.replaceChildren(document.createTextNode(d.cta+' '));const icon=document.createElement('span');icon.className='arrow-icon';link.append(icon);if(!reduce){if(engine)engine.fromTo([img,copy],{opacity:0,y:12},{opacity:1,y:0,duration:.42,stagger:.05,overwrite:true});else [img,copy].forEach(el=>el.animate([{opacity:.25,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:400,easing:'ease-out'}))}}if(engine&&!reduce){engine.to([img,copy],{opacity:0,duration:.16,overwrite:true,onComplete:update})}else update()}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>activate(i));t.addEventListener('keydown',e=>{let next;if(['ArrowDown','ArrowLeft'].includes(e.key))next=(i+1)%tabs.length;else if(['ArrowUp','ArrowRight'].includes(e.key))next=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();activate(next,true)})});
const toggle=document.querySelector('.marquee-toggle'),track=document.querySelector('.marquee-track');toggle?.addEventListener('click',()=>{const paused=track.classList.toggle('paused');toggle.setAttribute('aria-pressed',String(paused));toggle.textContent=paused?'تشغيل الحركة':'إيقاف الحركة'});
function nativeMotion(){if(reduce||!('IntersectionObserver' in window))return;const ob=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:650,easing:'cubic-bezier(.2,.65,.3,1)'});ob.unobserve(e.target)}})},{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>ob.observe(e))}
function script(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s)})}
(async()=>{if(reduce)return;try{if(!window.FAZZAA_GSAP_AVAILABLE)throw Error('GSAP not installed');await script('/assets/vendor/gsap.min.js');await script('/assets/vendor/ScrollTrigger.min.js');if(!window.gsap||!window.ScrollTrigger)throw Error('GSAP unavailable');const g=window.gsap;engine=g;g.registerPlugin(window.ScrollTrigger);document.documentElement.classList.add('motion-gsap');document.documentElement.dataset.motion='gsap';document.querySelectorAll('.reveal').forEach(el=>{g.from(el,{opacity:0,y:24,duration:.75,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 93%',once:true}})});g.from('.home-hero .hero-copy>*',{opacity:0,y:26,duration:.7,stagger:.09,ease:'power3.out'});document.querySelectorAll('.download-visual').forEach(v=>{g.fromTo(v.querySelector('.phone-back'),{y:70,rotation:16},{y:0,rotation:9,scrollTrigger:{trigger:v,start:'top bottom',end:'center center',scrub:1}});g.fromTo(v.querySelector('.phone-front'),{y:100,rotation:-15},{y:0,rotation:-7,scrollTrigger:{trigger:v,start:'top bottom',end:'center center',scrub:1}})});document.querySelectorAll('.experience-panel').forEach(p=>g.from(p,{opacity:0,y:35,duration:.8,scrollTrigger:{trigger:p,start:'top 85%',once:true}}));document.querySelectorAll('[data-tilt]').forEach(card=>{const media=card.querySelector('img');card.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=card.getBoundingClientRect();g.to(media,{x:(e.clientX-r.left-r.width/2)*.035,y:(e.clientY-r.top-r.height/2)*.035,scale:1.04,duration:.35,overwrite:true})});card.addEventListener('pointerleave',()=>g.to(media,{x:0,y:0,scale:1,duration:.4,overwrite:true}))})}catch{document.documentElement.dataset.motion='native';nativeMotion()}})();

// Editorial image reveal, active section and app presentation. No layout reflow on hover.
(() => {
  if (reduce) return;
  const stage=document.querySelector('.story-stage');
  if(stage){
    const panel=stage.querySelector('.experience-panel');
    stage.addEventListener('pointermove',e=>{
      if(e.pointerType==='touch'||!engine)return;
      const r=panel.getBoundingClientRect(),img=panel.querySelector('img');
      if(e.target.closest('.experience-media'))engine.to(img,{scale:1.045,x:(e.clientX-r.left-r.width/2)*.018,y:(e.clientY-r.top-r.height/2)*.018,duration:.55,overwrite:'auto'});
    });
    stage.addEventListener('pointerleave',()=>engine?.to(panel.querySelector('img'),{x:0,y:0,scale:1,duration:.65,overwrite:'auto'}));
  }
  function initEditorial(){
    if(!engine||!window.ScrollTrigger)return;
    const g=engine;
    const mm=g.matchMedia();
    mm.add('(min-width: 801px)',()=>{
      g.utils.toArray('.hero-cinematic .hero-visual img').forEach(el=>g.to(el,{yPercent:6,scale:1.08,ease:'none',scrollTrigger:{trigger:'.hero-cinematic',start:'top top',end:'bottom top',scrub:true}}));
      g.utils.toArray('.figma-services').forEach(grid=>{
        const products=grid.querySelectorAll('.service-product');
        g.from(products,{y:24,opacity:.5,duration:.9,stagger:.10,ease:'power2.out',scrollTrigger:{trigger:grid,start:'top 82%',once:true}});
      });
      g.utils.toArray('.story-stage').forEach(el=>g.fromTo(el,{clipPath:'inset(5% 4% 5% 4% round 28px)'},{clipPath:'inset(0% 0% 0% 0% round 28px)',ease:'none',scrollTrigger:{trigger:el,start:'top 92%',end:'top 35%',scrub:1}}));
    });
  }
  let tries=0;const id=setInterval(()=>{if(engine){clearInterval(id);initEditorial()}else if(++tries>25)clearInterval(id)},200);
})();

// Scroll-driven story: sticky editorial panel on larger displays, accessible tabs elsewhere.
(() => {
  const shell = document.querySelector('.story-scroll-shell');
  if(!shell || !tabs.length || reduce) return;
  const mq=matchMedia('(min-width: 801px) and (min-height: 740px)');
  let suppress=0, frame=0, last=-1;
  const top=()=>shell.getBoundingClientRect().top + window.scrollY - 110;
  const span=()=>Math.max(1,shell.offsetHeight-shell.querySelector('.story-stage').offsetHeight);
  function tick(){frame=0;if(!mq.matches||Date.now()<suppress)return;const d=window.scrollY-top();if(d<0||d>span())return;const i=Math.min(tabs.length-1,Math.floor((d/span())*tabs.length));if(i!==last){last=i;activate(i)}}
  function onScroll(){if(!frame)frame=requestAnimationFrame(tick)}
  function configure(){shell.classList.toggle('scroll-active',mq.matches);last=-1;if(mq.matches)onScroll()}
  mq.addEventListener('change',configure);configure();
  window.addEventListener('scroll',onScroll,{passive:true});
  tabs.forEach((tab,i)=>tab.addEventListener('click',()=>{if(!mq.matches)return;suppress=Date.now()+1000;last=i;window.scrollTo({top:top()+span()*(i+.5)/tabs.length,behavior:'smooth'})}));
})();

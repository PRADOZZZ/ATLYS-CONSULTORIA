/* Atlys — microanimações leves (só transform/opacity; nada roda com movimento reduzido) */
(function(){
  'use strict';
  const $$=(s,c=document)=>[...c.querySelectorAll(s)];
  const motionOK=!matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* índice de escalonamento para grades marcadas com data-stagger */
  $$('[data-stagger]').forEach(g=>{const cols=Math.max(1,Math.round(g.clientWidth/Math.max(1,(g.firstElementChild||g).clientWidth)));[...g.children].forEach((el,i)=>el.style.setProperty('--i',i%cols))});

  if(!motionOK)return;

  /* desenho dos ícones: pathLength=1 antes de ativar a classe */
  $$('.tq-ico svg>*, .an-ico svg>*, .rel-card .topic-dot svg>*, .who-item .topic-dot svg>*, .service .topic-dot svg>*, .svc-illus svg>*').forEach(el=>el.setAttribute('pathLength','1'));
  document.documentElement.classList.add('js-motion');

  /* barra de progresso de leitura (transform: scaleX) */
  /* só nos artigos do blog: mede a leitura do texto, não da página inteira */
  const art=document.querySelector('article.article');
  if(art){
    const bar=document.createElement('div');bar.className='read-progress';bar.setAttribute('aria-hidden','true');document.body.append(bar);
    let ticking=false;
    const upd=()=>{const r=art.getBoundingClientRect(),total=r.height-innerHeight*0.6,done=-r.top+innerHeight*0.25;bar.style.transform='scaleX('+(total>0?Math.max(0,Math.min(1,done/total)):0)+')';ticking=false};
    addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(upd)}},{passive:true});upd();
  }

  /* contagem dos números públicos (5,0 e 17) quando aparecem na tela */
  const nums=$$('[data-count]');
  if(nums.length&&'IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{
      if(!e.isIntersecting)return;io.unobserve(e.target);
      const el=e.target,raw=el.dataset.count,dec=raw.includes(',')?1:0,end=parseFloat(raw.replace(',','.'));
      if(!isFinite(end))return;
      const t0=performance.now(),dur=1100;
      const step=t=>{const p=Math.min(1,(t-t0)/dur),v=end*(1-Math.pow(1-p,3));el.textContent=v.toFixed(dec).replace('.',',');if(p<1)requestAnimationFrame(step);else el.textContent=raw};
      requestAnimationFrame(step);
    }),{threshold:.6});
    nums.forEach(n=>io.observe(n));
  }
})();

/* fotos de conteúdo: revelação suave uma única vez ao entrar na tela */
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  const imgs=[...document.querySelectorAll('main img[src*="/team/"], main img[src*="/institutional/"], .pbx-figure img, .port-media')].filter(i=>!i.closest('.hero,.page-hero'));
  if(!imgs.length)return;
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -40px 0px'});
  imgs.forEach(i=>{i.classList.add('photo-reveal');io.observe(i)});
})();

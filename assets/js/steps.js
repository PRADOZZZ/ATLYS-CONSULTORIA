/* Atlys — formulários em etapas (melhoria progressiva: sem JS, todos os campos aparecem) */
(function(){
  'use strict';
  const forms=[...document.querySelectorAll('form[data-steps]')];
  if(!forms.length)return;
  const fieldsOf=step=>[...step.querySelectorAll('input,select,textarea')].filter(el=>el.type!=='hidden'&&el.name!=='website'&&!el.disabled);
  const EN=(document.documentElement.lang||'').indexOf('en')===0;
  const ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  forms.forEach((form,fi)=>{
    const steps=[...form.querySelectorAll(':scope > .form-step')];
    if(steps.length<2)return;
    form.classList.add('is-stepped');
    let cur=0;
    const id='fs'+fi;

    /* indicador de progresso */
    const prog=document.createElement('div');prog.className='step-progress full';
    prog.innerHTML=`<p class="step-count" id="${id}-count" aria-live="polite"></p><ol class="step-dots">${steps.map((s,i)=>`<li data-i="${i}"><span class="sd-num" aria-hidden="true">${i+1}</span><span class="sd-label">${s.dataset.stepTitle||('Etapa '+(i+1))}</span></li>`).join('')}</ol><div class="step-bar" aria-hidden="true"><span></span></div>`;
    form.prepend(prog);

    /* botões Voltar / Continuar em cada etapa (o último mantém o botão de envio original) */
    steps.forEach((s,i)=>{
      const nav=document.createElement('div');nav.className='step-nav full';
      if(i>0){const b=document.createElement('button');b.type='button';b.className='btn secondary step-back';b.textContent=EN?'Back':'Voltar';b.addEventListener('click',()=>go(i-1,true));nav.append(b)}
      if(i<steps.length-1){const n=document.createElement('button');n.type='button';n.className='btn primary step-next btn-ico';n.innerHTML=(EN?'Continue':'Continuar')+'<span class="b-ico">'+ICON+'</span>';n.addEventListener('click',()=>next());nav.append(n)}
      if(nav.children.length){if(i===steps.length-1){s.prepend(nav);nav.classList.add('step-nav-top')}else s.append(nav)}
    });

    function render(focus){
      steps.forEach((s,i)=>{const on=i===cur;s.hidden=!on;s.classList.toggle('is-current',on)});
      prog.querySelectorAll('li').forEach((li,i)=>{li.classList.toggle('done',i<cur);li.classList.toggle('current',i===cur);if(i===cur)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current')});
      prog.querySelector('.step-count').textContent=(EN?`Step ${cur+1} of ${steps.length}: `:`Etapa ${cur+1} de ${steps.length}: `)+(steps[cur].dataset.stepTitle||'');
      prog.querySelector('.step-bar span').style.transform=`scaleX(${(cur+1)/steps.length})`;
      if(focus){const f=fieldsOf(steps[cur])[0];(f||steps[cur]).focus({preventScroll:true});const top=form.getBoundingClientRect().top+scrollY-110;if(top<scrollY)scrollTo({top,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
      form.dispatchEvent(new CustomEvent('stepchange',{detail:{step:cur,total:steps.length}}));
    }
    function valid(i){
      for(const el of fieldsOf(steps[i])){if(!el.checkValidity()){el.reportValidity();el.focus();return false}}
      return true;
    }
    function next(){if(valid(cur)&&cur<steps.length-1){cur++;render(true)}}
    function go(i,focus){cur=Math.max(0,Math.min(steps.length-1,i));render(focus)}
    form.__goStep=go;

    /* Enter num campo de etapa intermediária avança em vez de enviar */
    form.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'&&e.target.type!=='checkbox'&&cur<steps.length-1){e.preventDefault();next()}});
    /* se algum campo de outra etapa estiver inválido no envio, leva o usuário até ele */
    form.addEventListener('invalid',e=>{const st=e.target.closest('.form-step');const i=steps.indexOf(st);if(i>-1&&i!==cur)go(i,false)},true);
    form.addEventListener('reset',()=>setTimeout(()=>go(0,false)));
    render(false);
  });

  /* envio antes da última etapa: avança (roda antes dos outros listeners de submit) */
  document.addEventListener('submit',e=>{
    const form=e.target;if(!form.classList||!form.classList.contains('is-stepped'))return;
    const steps=[...form.querySelectorAll(':scope > .form-step')];const cur=steps.findIndex(s=>!s.hidden);
    if(cur<steps.length-1){e.preventDefault();e.stopImmediatePropagation();form.querySelector('.form-step:not([hidden]) .step-next')?.click();return}
    /* última etapa: confere todas as etapas e volta para a primeira com erro */
    for(let i=0;i<steps.length;i++){const bad=fieldsOf(steps[i]).find(el=>!el.checkValidity());if(bad){if(i!==cur){e.preventDefault();e.stopImmediatePropagation();form.__goStep(i,false);bad.reportValidity();bad.focus()}return}}
  },true);
})();

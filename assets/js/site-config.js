/* =========================================================
   ATLYS — CONFIGURAÇÃO GERAL (contato, redes, Google, formulários, planilha e LGPD)
   =========================================================
   googleReviewsUrl  → PENDENTE: link do perfil da Atlys no Google
                       (Perfil da Empresa > "Pedir avaliações" ou link do Google Maps,
                       ex.: https://g.page/r/XXXXXXXX ou https://maps.app.goo.gl/XXXXXXXX)
   googleMapEmbedUrl → PENDENTE: Google Maps > Compartilhar > "Incorporar um mapa" > copie
                       só o endereço do src (https://www.google.com/maps/embed?pb=...)
   Enquanto ficarem vazios, o site usa a busca "Atlys Consultoria" no Google e o mapa
   pelo endereço R. do Estilo Barroco, 311 (já funcionam, mas não abrem o perfil exato). */
window.ATLYS_BASE=(document.querySelector('meta[name="atlys-base"]')||{}).content||'';
window.ATLYS_CONFIG = {
  /* CONTATO — altere aqui e o site inteiro se atualiza (links, textos do rodapé,
     botões de WhatsApp, carrinho, simulador e chat). O HTML continua com os valores
     atuais escritos, para o Google e para quem navega sem JavaScript. */
  whatsapp: '5511941451956',              // só números, com 55 + DDD
  whatsappLabel: '(11) 94145-1956',
  phone: '+551137911433',                 // formato internacional, sem espaços
  phoneLabel: '(11) 3791-1433',
  email: 'atendimento@atlysconsultoria.com.br',
  /* REDES SOCIAIS — PENDENTE: cole o link completo (https://...). Vazio = não aparece. */
  social: { instagram: '', linkedin: '', facebook: '' },
  /* GOOGLE — o link do perfil também entra nos dados estruturados (sameAs) da home */
  googleReviewsUrl: '',
  googleMapEmbedUrl: '',
  /* FORMULÁRIOS POR E-MAIL — PENDENTE (desligado enquanto vazio). Aceita:
     Formspree  → https://formspree.io/f/SEU_ID
     Web3Forms  → https://api.web3forms.com/submit  (+ leadAccessKey com a chave do Web3Forms)
     Se o envio falhar, o visitante segue pelo WhatsApp como hoje. Passo a passo: PROXIMOS-PASSOS.md */
  leadEndpoint: '',
  leadAccessKey: '',
  /* PLANILHA DE LEADS — PENDENTE: URL do Google Apps Script publicado como app da web
     (https://script.google.com/macros/s/.../exec). Código pronto em integracoes/google-apps-script-leads.gs */
  sheetEndpoint: '',
  /* LGPD — encarregado pelo tratamento de dados (DPO). PENDENTE: nome e e-mail. */
  dpoName: '',
  dpoEmail: ''
};
(function(){
  'use strict';
  const C=window.ATLYS_CONFIG||{};
  const okUrl=(u,hosts)=>{try{const x=new URL(u);return x.protocol==='https:'&&hosts.some(h=>x.hostname===h||x.hostname.endsWith('.'+h))}catch(e){return false}};
  /* valores que estão escritos no HTML (não altere: servem para localizar e trocar) */
  const HTML={whatsapp:'5511941451956',whatsappLabel:'(11) 94145-1956',phone:'+551137911433',phoneLabel:'(11) 3791-1433',email:'atendimento@atlysconsultoria.com.br'};
  const digits=v=>String(v||'').replace(/\D/g,'');
  const wa=digits(C.whatsapp)||HTML.whatsapp;C.whatsapp=wa;
  const phone='+'+(digits(C.phone)||digits(HTML.phone));
  const email=/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(C.email||'')?C.email:HTML.email;
  const swapText=(el,from,to)=>{if(!to||from===to)return;const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))if(n.nodeValue.indexOf(from)>-1)n.nodeValue=n.nodeValue.split(from).join(to)};
  const applyContact=()=>{
    if(wa!==HTML.whatsapp)document.querySelectorAll('a[href^="https://wa.me/'+HTML.whatsapp+'"]').forEach(a=>{a.href=a.href.replace('wa.me/'+HTML.whatsapp,'wa.me/'+wa);swapText(a,HTML.whatsappLabel,C.whatsappLabel)});
    if(phone!==HTML.phone)document.querySelectorAll('a[href^="tel:'+HTML.phone+'"]').forEach(a=>{a.href='tel:'+phone;swapText(a,HTML.phoneLabel,C.phoneLabel)});
    if(email!==HTML.email)document.querySelectorAll('a[href^="mailto:'+HTML.email+'"]').forEach(a=>{a.href=a.href.replace(HTML.email,email);swapText(a,HTML.email,email)});
    const S=C.social||{},names={instagram:'Instagram',linkedin:'LinkedIn',facebook:'Facebook'},hosts={instagram:['instagram.com'],linkedin:['linkedin.com'],facebook:['facebook.com']};
    const links=Object.keys(names).filter(k=>S[k]&&okUrl(S[k],hosts[k]));
    document.querySelectorAll('[data-social-links]').forEach(box=>{
      if(!links.length)return;box.textContent='';
      links.forEach(k=>{const a=document.createElement('a');a.href=S[k];a.target='_blank';a.rel='noopener';a.textContent=names[k];box.appendChild(a)});
      box.hidden=false;
    });
  };
  /* perfil do Google nos dados estruturados da home (sameAs) */
  const applySchema=()=>{
    if(!(C.googleReviewsUrl&&okUrl(C.googleReviewsUrl,['google.com','g.page','goo.gl','maps.app.goo.gl'])))return;
    document.querySelectorAll('script[type="application/ld+json"]').forEach(sc=>{
      try{const d=JSON.parse(sc.textContent);const t=[].concat(d['@type']||[]);if(t.indexOf('LocalBusiness')<0)return;
        d.sameAs=[].concat(d.sameAs||[]).concat(C.googleReviewsUrl);const n=document.createElement('script');n.type='application/ld+json';n.textContent=JSON.stringify(d);sc.replaceWith(n)}catch(e){}
    });
  };
  /* encarregado LGPD */
  const applyDpo=()=>{
    const okMail=/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(C.dpoEmail||'');
    document.querySelectorAll('[data-dpo]').forEach(box=>{
      if(!C.dpoName&&!okMail)return;
      box.textContent='';const b=document.createElement('strong');b.textContent=C.dpoName||'Encarregado';box.append(b);
      if(okMail){box.append(document.createTextNode(' · '));const a=document.createElement('a');a.href='mailto:'+C.dpoEmail;a.textContent=C.dpoEmail;box.append(a)}
    });
  };
  /* origem da visita (UTM) guardada na sessão para acompanhar o lead */
  try{const q=new URLSearchParams(location.search),u={};['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid'].forEach(k=>{if(q.get(k))u[k]=q.get(k).slice(0,120)});
    if(Object.keys(u).length)sessionStorage.setItem('atlys-utm',JSON.stringify(u));if(!sessionStorage.getItem('atlys-landing'))sessionStorage.setItem('atlys-landing',location.pathname+(document.referrer?' ← '+document.referrer.slice(0,120):''))}catch(e){}
  const apply=()=>{
    applyContact();applySchema();applyDpo();
    if(C.googleReviewsUrl&&okUrl(C.googleReviewsUrl,['google.com','g.page','goo.gl','maps.app.goo.gl']))document.querySelectorAll('[data-google-reviews]').forEach(a=>a.href=C.googleReviewsUrl);
    if(C.googleMapEmbedUrl&&okUrl(C.googleMapEmbedUrl,['google.com']))document.querySelectorAll('iframe[data-google-map]').forEach(f=>f.src=C.googleMapEmbedUrl);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
})();

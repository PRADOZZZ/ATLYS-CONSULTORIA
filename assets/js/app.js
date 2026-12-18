const ATLYS_EN = (document.documentElement.lang || "").toLowerCase().startsWith("en");
const T = (pt, en) => ATLYS_EN ? en : pt;
const BASE = window.ATLYS_BASE || "";
(function() {
  const WA = window.ATLYS_CONFIG && window.ATLYS_CONFIG.whatsapp || "5511941451956";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const safeGet = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d;
    } catch (e) {
      return d;
    }
  };
  const SEC = window.AtlysSecurity || null;
  document.addEventListener("DOMContentLoaded", () => {
    const menu = $("#menuBtn"), mob = $("#mobileMenu");
    if (menu && mob) {
      const setMob = (o) => {
        clearTimeout(mob.__t);
        mob.classList.remove("closing");
        if (!o && mob.classList.contains("open") && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          mob.classList.add("closing");
          mob.__t = setTimeout(() => mob.classList.remove("open", "closing"), 180);
        } else mob.classList.toggle("open", o);
        menu.setAttribute("aria-expanded", String(o));
        menu.setAttribute("aria-label", o ? "Fechar menu" : "Abrir menu");
      };
      menu.addEventListener("click", () => setMob(!mob.classList.contains("open")));
      $$("a", mob).forEach((a) => a.addEventListener("click", () => setMob(false)));
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && mob.classList.contains("open")) {
          setMob(false);
          menu.focus();
        }
      });
      window.addEventListener("resize", () => {
        if (window.innerWidth > 1180 && mob.classList.contains("open")) setMob(false);
      });
    }
    const header = $(".site-header");
    if (header) {
      let ticking = false;
      const onScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 24);
        ticking = false;
      };
      window.addEventListener("scroll", () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(onScroll);
        }
      }, { passive: true });
      onScroll();
    }
    $$(".nav-drop").forEach((drop) => {
      const btn = $("button", drop);
      if (!btn) return;
      let byHover = false;
      const set = (o) => {
        drop.classList.toggle("open", o);
        btn.setAttribute("aria-expanded", String(o));
        if (!o) byHover = false;
      };
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (byHover) {
          byHover = false;
          set(true);
          return;
        }
        set(!drop.classList.contains("open"));
      });
      drop.addEventListener("mouseenter", () => {
        if (!drop.classList.contains("open")) {
          byHover = true;
          set(true);
        }
      });
      drop.addEventListener("mouseleave", () => {
        if (!drop.contains(document.activeElement) || document.activeElement === btn) set(false);
      });
      drop.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drop.classList.contains("open")) {
          e.preventDefault();
          set(false);
          btn.focus();
        }
        if (e.key === "ArrowDown" && document.activeElement === btn) {
          e.preventDefault();
          set(true);
          $(".drop-menu a", drop)?.focus();
        }
      });
      drop.addEventListener("focusout", (e) => {
        if (!drop.contains(e.relatedTarget)) set(false);
      });
      document.addEventListener("click", (e) => {
        if (!drop.contains(e.target)) set(false);
      });
    });
    const motionOK = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (motionOK) {
      document.documentElement.classList.add("js-anim");
      $$(".reveal .topic-dot svg>*, .reveal .pain-ico svg>*").forEach((el) => el.setAttribute("pathLength", "1"));
      [[".services-grid-10 .service.reveal", 4], [".journey-steps .step.reveal", 4], [".cases .case.reveal", 3], [".team-grid .team-card.reveal", 2]].forEach(([sel, cols]) => $$(sel).forEach((el, i) => el.style.setProperty("--i", i % cols)));
    }
    const items = $$(".reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      items.forEach((el) => io.observe(el));
    } else items.forEach((el) => el.classList.add("in"));
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sendBtn = (form) => [...form.querySelectorAll('button[type="submit"]')].find((b) => b.offsetParent) || form.querySelector('button[type="submit"]');
    const btnState = (form, state) => {
      const b = sendBtn(form);
      if (!b) return;
      if (!b.__label) {
        b.__label = b.innerHTML;
        const bar = document.createElement("span");
        bar.className = "btn-bar";
        bar.setAttribute("aria-hidden", "true");
        b.append(bar);
      }
      b.classList.remove("is-sending", "is-sent");
      if (state === "idle") {
        b.innerHTML = b.__label;
        b.__label = null;
        b.disabled = false;
        return;
      }
      b.classList.add("is-sending");
      b.disabled = true;
      setTimeout(() => {
        b.classList.remove("is-sending");
        b.classList.add("is-sent");
        b.textContent = T("Enviado ✓", "Sent ✓");
        b.disabled = false;
        const reset = () => {
          if (b.classList.contains("is-sent")) btnState(form, "idle");
        };
        form.addEventListener("input", reset, { once: true });
      }, RM ? 0 : 320);
    };
    $$("form[data-whatsapp]").forEach((form) => {
      SEC?.setupForm(form);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const guard = SEC ? SEC.guardForm(form) : { ok: form.checkValidity(), message: "Confira os dados do formulário." };
        let feedback = form.querySelector(".form-feedback");
        if (!feedback) {
          feedback = document.createElement("div");
          feedback.className = "form-feedback full";
          feedback.setAttribute("role", "status");
          feedback.setAttribute("aria-live", "polite");
          form.append(feedback);
        }
        if (!guard.ok) {
          feedback.textContent = guard.message;
          feedback.dataset.state = "error";
          form.reportValidity();
          return;
        }
        const entries = SEC ? SEC.safeFormEntries(form) : [...new FormData(form).entries()];
        const phoneEntry = entries.find(([k]) => /telefone|whatsapp/i.test(k));
        if (SEC && phoneEntry && !SEC.validatePhone(phoneEntry[1])) {
          feedback.textContent = T("Informe um telefone/WhatsApp válido com DDD.", "Please enter a valid phone/WhatsApp number with area code.");
          feedback.dataset.state = "error";
          return;
        }
        if (SEC && !SEC.consumeRate()) {
          feedback.textContent = T("Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente novamente.", "Too many attempts in a short time. Please wait a few minutes and try again.");
          feedback.dataset.state = "error";
          return;
        }
        const txt = T("*Contato pelo site — Atlys*\n", "*Website contact — Atlys (English site)*\n") + entries.map(([k, v]) => `${k}: ${v}`).join("\n");
        const waUrl = "https://wa.me/" + WA + "?text=" + encodeURIComponent(txt);
        const LEAD = window.ATLYS_LEAD;
        if (LEAD) LEAD.log(entries);
        if (LEAD && LEAD.emailOn()) {
          btnState(form, "sent");
          LEAD.send(entries, waUrl, feedback);
          return;
        }
        feedback.textContent = T("Dados validados. Abrindo o WhatsApp para concluir o contato…", "Details confirmed. Opening WhatsApp to complete your request…");
        feedback.dataset.state = "success";
        window.open(waUrl, "_blank", "noopener,noreferrer");
        btnState(form, "sent");
      });
    });
    const cart = safeGet("atlys-cart", {});
    const total = Object.values(cart).reduce((a, b) => a + b, 0);
    $$(".cart-count").forEach((x) => x.textContent = total);
    $$('.cart-link,.mobile-menu a[href*="cart=1"]').forEach((x) => x.classList.toggle("has-items", total > 0));
    const track = $("#brandTrack");
    if (track) {
      const logos = [
        ["acciaio.webp", "ACCIAIO", "https://www.acciaio.com.br/"],
        ["alq.webp", "ALQ Beauty", "https://www.alqbeauty.com.br/"],
        ["canal.webp", "Canal Store", "https://www.canalstore.com.br/"],
        ["gcom.webp", "GCOM", "https://www.gcom.com.br/Cloud/Home/About.aspx"],
        ["images-tecnologia.webp", "Images", ""],
        ["interlub.webp", "Interlub", "https://interlub.com/pt/"],
        ["logo-ibiza.webp", "Ibiza Group", "https://ibizagroup.com.br/"],
        ["logo-tumkus.webp", "Tumkus", "https://www.tumkus.com.br/"],
        ["mamuth.webp", "Mamuth", "https://www.mamuth.com.br/"],
        ["mavi.webp", "Mavi", ""],
        ["monte-life.webp", "Monte Life", "https://montelife.com.br/"],
        ["omega.webp", "Ômega Clinic", "https://omegaclinic.com.br/"],
        ["sinarmas.webp", "Sinarmas", ""],
        ["solupack.webp", "Solupack", "https://www.solupack.com.br/pt/"],
        ["vera-cruz.webp", "Vera Cruz", ""],
        ["vortex.webp", "Vortex", ""],
        ["logo-ams.webp", "AMS", ""],
        ["logo-livre.webp", "Livre Aparelhos Auditivos", "https://livreouvir.com.br/"],
        ["logo-everton-35-anos.webp", "Everton", ""],
        ["logo-luporini.webp", "Luporini", "https://luporini.com.br/", "light"],
        ["logo-sodie.webp", "Sodiê Doces", "https://www.sodiedoces.com.br/"],
        ["na-locadora.webp", "N.A Locadora", "https://nalocadora.com.br/"]
      ];
      track.innerHTML = [...logos, ...logos].map(
        ([file, name, url, tone]) => {
          const cls = "logo-card" + (tone === "light" ? " logo-light" : "");
          return url ? `<a class="${cls}" href="${url}" target="_blank" rel="noopener" aria-label="${T("Abrir site de", "Visit")} ${name}"><img src="${BASE}assets/img/clients/${file}" alt="${name}" decoding="async"></a>` : `<div class="${cls}" aria-label="${name}"><img src="${BASE}assets/img/clients/${file}" alt="${name}" decoding="async"></div>`;
        }
      ).join("");
      [...track.children].slice(logos.length).forEach((el) => {
        el.setAttribute("aria-hidden", "true");
        el.setAttribute("tabindex", "-1");
      });
    }
    $$(".marquee-toggle").forEach((btn) => {
      const target = $(btn.dataset.marquee);
      if (!target) return;
      const label = $(".mt-label", btn), base = label ? label.textContent : "Pausar";
      btn.addEventListener("click", () => {
        const paused = target.classList.toggle("is-paused");
        btn.setAttribute("aria-pressed", String(paused));
        if (label) label.textContent = paused ? base.replace("Pausar", "Retomar") : base;
      });
    });
    const feat = $("#featPhones");
    if (feat && window.PRODUCTS) {
      const ids = ["ip17-256", "s26-256", "edge70f", "a57"];
      const chain = (p) => window.phoneMainChain ? window.phoneMainChain(p) : [p.img, p.fallbackImg, p.img2, p.fallbackImg2].filter((u, i, a) => u && a.indexOf(u) === i);
      feat.innerHTML = ids.map((id) => window.PRODUCTS.find((p) => p.id === id)).filter(Boolean).map((p) => `<a class="feat-phone reveal in" href="${BASE}aparelhos.html#${p.id}"${ATLYS_EN ? ' hreflang="pt-BR"' : ""}><div class="ph"><img src="${chain(p)[0] || BASE + "assets/img/phones/unavailable.svg"}" data-chain="${chain(p).slice(1).join(" ")}" alt="${p.name} ${p.storage}" loading="lazy" width="640" height="640" referrerpolicy="no-referrer"></div><div class="tx"><small>${p.brand}</small><h3>${p.name}</h3><p>${p.storage}</p></div></a>`).join("");
      $$("img", feat).forEach((img) => img.addEventListener("error", () => {
        const rest = (img.dataset.chain || "").split(" ").filter(Boolean);
        if (rest.length) {
          img.dataset.chain = rest.slice(1).join(" ");
          img.src = rest[0];
        } else if (!img.dataset.placeholder) {
          img.dataset.placeholder = "1";
          img.src = "assets/img/phones/unavailable.svg";
        }
      }));
    }
    buildChat();
  });
  function buildChat() {
    const steps = [
      { k: T("Nome", "Name"), q: T("Olá! Eu sou o assistente da Atlys. Qual é o seu nome?", "Hello! I am the Atlys assistant. What is your name?") },
      { k: "WhatsApp", q: T("Prazer, {Nome}! Qual o seu WhatsApp com DDD?", "Nice to meet you, {Nome}! What is your WhatsApp number with area code?"), type: "tel" },
      { k: "E-mail", q: T("E o seu e-mail profissional?", "And your business email?"), type: "email" },
      { k: T("Necessidade", "Need"), q: T("Qual a sua principal necessidade?", "What is your main need?"), opts: ATLYS_EN ? ["Number portability", "Mobile plans", "Internet / Fiber", "PBX", "Mobile devices", "Other"] : ["Portabilidade", "Telefonia móvel", "Internet / Fibra", "PABX", "Aparelhos celulares", "Outro"] },
      { k: T("Melhor horário", "Best time"), q: T("Qual o melhor horário para falarmos?", "What is the best time to talk?"), opts: ATLYS_EN ? ["Morning", "Afternoon", "Evening", "Any time"] : ["Manhã", "Tarde", "Noite", "Qualquer horário"] }
    ];
    const data = {};
    let i = 0;
    const btn = document.createElement("button");
    btn.className = "chat-btn";
    btn.setAttribute("aria-label", T("Abrir atendimento", "Open chat"));
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.5A8 8 0 1 1 21 12z"/></svg>' + T("Fale conosco", "Contact us");
    const box = document.createElement("section");
    box.className = "chat";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", T("Atendimento Atlys", "Atlys chat"));
    box.innerHTML = '<div class="chat-privacy">' + T("Ao continuar, seus dados serão usados para retorno comercial.", "By continuing, your details will be used for a sales follow-up.") + ' <a href="' + BASE + 'privacidade.html" target="_blank">' + T("Privacidade", "Privacy") + '</a></div><div class="chat-head"><div><strong>Atlys Consultoria</strong><small>' + T("Pré-atendimento", "Pre-service") + '</small></div><button type="button" aria-label="' + T("Fechar", "Close") + '">×</button></div><div class="chat-body" aria-live="polite"></div><form class="chat-form"><label class="sr-only" for="chatIn">' + T("Sua resposta", "Your answer") + '</label><input id="chatIn" autocomplete="off" placeholder="' + T("Digite aqui...", "Type here...") + '"><button>' + T("Enviar", "Send") + "</button></form>";
    document.body.append(btn, box);
    const tuck = () => {
      if (!box.classList.contains("open")) btn.classList.toggle("is-tucked", scrollY < 360);
    };
    tuck();
    addEventListener("scroll", tuck, { passive: true });
    const body = box.querySelector(".chat-body"), form = box.querySelector("form"), input = box.querySelector("input");
    let started = false;
    const say = (t, c) => {
      const d = document.createElement("div");
      d.className = "msg " + c;
      d.textContent = t;
      body.append(d);
      body.scrollTop = body.scrollHeight;
      return d;
    };
    const open = () => {
      box.classList.add("open");
      if (!started) {
        started = true;
        ask();
      }
      setTimeout(() => input.focus(), 50);
    };
    const close = () => {
      box.classList.remove("open");
      btn.focus();
    };
    btn.onclick = () => box.classList.contains("open") ? close() : open();
    box.querySelector(".chat-head button").onclick = close;
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && box.classList.contains("open")) close();
    });
    function ask() {
      const s = steps[i];
      if (!s) return finish();
      say(s.q.replace("{Nome}", (data[T("Nome", "Name")] || "").split(" ")[0]), "bot");
      form.style.display = s.opts ? "none" : "flex";
      input.type = s.type || "text";
      input.value = "";
      if (s.opts) {
        const w = document.createElement("div");
        w.className = "chat-opts";
        s.opts.forEach((o) => {
          const b = document.createElement("button");
          b.type = "button";
          b.textContent = o;
          b.onclick = () => {
            w.remove();
            answer(o);
          };
          w.append(b);
        });
        body.append(w);
        body.scrollTop = body.scrollHeight;
      } else input.focus();
    }
    function answer(v) {
      const value = SEC ? SEC.normalizeText(v, 300) : String(v).trim();
      data[steps[i].k] = value;
      say(value, "me");
      i++;
      ask();
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = input.value.trim();
      if (!v) return;
      if (!input.checkValidity()) {
        input.reportValidity();
        return;
      }
      if (steps[i]?.k === "WhatsApp" && SEC && !SEC.validatePhone(v)) {
        input.setCustomValidity(T("Informe um WhatsApp válido com DDD.", "Please enter a valid WhatsApp number with area code."));
        input.reportValidity();
        input.setCustomValidity("");
        return;
      }
      answer(v);
    });
    function finish() {
      form.style.display = "none";
      say(T("Obrigado! Vou abrir o WhatsApp da Atlys com os seus dados para continuarmos o atendimento.", "Thank you! I will open the Atlys WhatsApp with your details so we can continue."), "bot");
      const txt = T("*Pré-atendimento pelo site — Atlys*\n", "*Website pre-service — Atlys (English site)*\n") + Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n");
      const a = document.createElement("a");
      a.className = "btn primary small";
      a.style.margin = "4px 0";
      a.target = "_blank";
      a.rel = "noopener";
      a.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(txt);
      a.textContent = T("Continuar no WhatsApp", "Continue on WhatsApp");
      body.append(a);
      body.scrollTop = body.scrollHeight;
    }
  }
})();

document.addEventListener("click", (e) => {
  const t = e.target.closest(".lang-toggle");
  if (!t || e.ctrlKey || e.metaKey || e.shiftKey || e.button > 0) return;
  e.preventDefault();
  t.setAttribute("aria-checked", t.getAttribute("aria-checked") === "true" ? "false" : "true");
  setTimeout(() => location.href = t.href, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 200);
});
document.addEventListener("keydown", (e) => {
  const t = e.target.closest && e.target.closest(".lang-toggle");
  if (t && e.key === " ") {
    e.preventDefault();
    t.click();
  }
});

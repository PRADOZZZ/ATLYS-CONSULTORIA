(function() {
  "use strict";
  const EN = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  const T = (pt, en) => EN ? en : pt;
  const BASE = window.ATLYS_BASE || "";
  const WA = window.ATLYS_CONFIG && window.ATLYS_CONFIG.whatsapp || "5511941451956";
  const waLink = (t) => "https://wa.me/" + WA + "?text=" + encodeURIComponent(t);
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, attrs, html) => {
    const e = document.createElement(tag);
    if (attrs) Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
    if (html != null) e.innerHTML = html;
    return e;
  };
  const ICO_PHONE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>';
  if (document.body && !$("#callbackDialog") && $(".footer-contact")) {
    const d = el("dialog", { id: "callbackDialog", class: "cb-dialog", "aria-labelledby": "cbTitle" });
    d.innerHTML = '<div class="cb-head"><span class="cb-ico">' + ICO_PHONE + '</span><div><h2 id="cbTitle">' + T("A Atlys liga para você", "Atlys will call you") + "</h2><p>" + T("Deixe nome e telefone. Um consultor retorna em horário comercial.", "Leave your name and phone number. A consultant will call you back during business hours.") + '</p></div><button type="button" class="cb-close" data-cb-close aria-label="' + T("Fechar", "Close") + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><form class="form-grid cb-form" data-whatsapp><label class="sr-only" for="cb-nome">' + T("Nome", "Name") + '</label><input class="input full" id="cb-nome" name="Nome" placeholder="' + T("Nome", "Name") + '" required autocomplete="name"><label class="sr-only" for="cb-tel">' + T("Telefone", "Phone") + '</label><input class="input full" id="cb-tel" name="Telefone" placeholder="' + T("Telefone com DDD", "Phone with area code") + '" required autocomplete="tel" inputmode="tel"><input type="hidden" name="Assunto" value="' + T("Pedido de ligação (Me ligue)", "Callback request (Call me)") + '"><label class="consent full"><input type="checkbox" name="Consentimento" value="Sim" required> <span>' + T('Li o <a href="' + BASE + 'privacidade.html" target="_blank">Aviso de Privacidade</a> e autorizo o contato.', 'I have read the <a href="' + BASE + 'privacidade.html" target="_blank" hreflang="pt-BR">Privacy Notice</a> (in Portuguese) and agree to be contacted.') + '</span></label><button class="btn primary full" type="submit">' + T("Pedir ligação", "Request a call") + "</button></form>";
    document.body.append(d);
    const open = () => {
      if (typeof d.showModal === "function") {
        if (!d.open) d.showModal();
      } else d.setAttribute("open", "");
      setTimeout(() => $("#cb-nome", d)?.focus(), 30);
    };
    const close = () => {
      if (typeof d.close === "function" && d.open) d.close();
      else d.removeAttribute("open");
    };
    d.addEventListener("click", (e) => {
      if (e.target === d || e.target.closest("[data-cb-close]")) close();
    });
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-callback]");
      if (b) {
        e.preventDefault();
        open();
      }
    });
    const btn = () => {
      const b = el("button", { type: "button", class: "cb-trigger", "data-callback": "", "data-track": "me_ligue" });
      b.innerHTML = '<span class="fc-ico">' + ICO_PHONE + "</span>" + T("Me ligue", "Call me");
      return b;
    };
    $$(".footer-contact").forEach((p) => {
      const ref = p.querySelector("[data-social-links]");
      p.insertBefore(btn(), ref || null);
    });
    $$(".contact-list").forEach((l) => {
      const b = btn();
      b.classList.add("cb-trigger-card");
      l.append(b);
    });
    const mm = $("#mobileMenu");
    if (mm) {
      const b = el("button", { type: "button", class: "mm-callback", "data-callback": "" }, T("Me ligue", "Call me"));
      const wa = mm.querySelector(".btn.primary");
      if (wa) wa.before(b);
      else mm.append(b);
    }
  }
  const STEPS = {
    "Diagnóstico": ["Levanta contratos, faturas, linhas, links e aparelhos, e conversa com quem usa no dia a dia.", "Um retrato do que a empresa contrata, usa e paga hoje."],
    "Análise técnica": ["Compara consumo, cobertura e condições entre operadoras e aponta onde há ajuste.", "Uma proposta comparada, com os pontos de atenção de cada opção."],
    "Comparação": ["Compara planos, cobertura e condições entre operadoras a partir do uso real.", "Opções lado a lado, com os pontos de atenção de cada uma."],
    "Implementação": ["Conduz contratação, portabilidade, ativação e o contato com as operadoras.", "Um único ponto de contato durante toda a troca."],
    "Contratação": ["Organiza proposta, documentação e pedido junto à operadora.", "Proposta clara e pedido acompanhado até a ativação."],
    "Monitoramento": ["Confere as primeiras faturas e acompanha contratos, chamados e vencimentos.", "Contrato e custos acompanhados depois da contratação."],
    "Acompanhamento": ["Confere a ativação e as primeiras faturas e segue no pós-venda.", "Alguém para chamar quando algo não sair como combinado."],
    "Assessment": ["Reviews contracts, bills, lines, links and devices, and talks to the people who use them.", "A clear picture of what the company contracts, uses and pays today."],
    "Technical review": ["Compares usage, coverage and conditions across carriers and points out where to adjust.", "A side-by-side proposal with the points of attention for each option."],
    "Implementation": ["Handles contracting, number portability, activation and contact with carriers.", "A single point of contact throughout the switch."],
    "Comparison": ["Compares plans, coverage and conditions across carriers based on real usage.", "Options side by side, with the points of attention for each one."],
    "Contracting": ["Organizes the proposal, paperwork and order with the carrier.", "A clear proposal and an order followed up to the end."],
    "Follow-up": ["Checks the activation and the first bills, and stays on after the sale.", "Someone to call when something does not go as agreed."],
    "Monitoring": ["Checks the first bills and follows contracts, tickets and renewal dates.", "Contract and costs followed up after signing."]
  };
  $$(".journey-steps").forEach((wrap, wi) => {
    const steps = $$(".step", wrap).filter((s) => STEPS[(s.querySelector("h3") || {}).textContent]);
    if (steps.length < 2) return;
    const panel = el("div", { class: "journey-detail", id: "jd" + wi, role: "region", "aria-live": "polite" });
    wrap.after(panel);
    wrap.classList.add("is-interactive");
    const show = (i) => {
      steps.forEach((s, j) => {
        s.classList.toggle("is-active", i === j);
        s.setAttribute("aria-expanded", i === j ? "true" : "false");
      });
      const t = steps[i].querySelector("h3").textContent, [faz, rec] = STEPS[t];
      panel.innerHTML = '<div class="jd-step"><strong>' + t + '</strong></div><div class="jd-cols"><div><span class="jd-label">' + T("O que a Atlys faz", "What Atlys does") + "</span><p>" + faz + '</p></div><div><span class="jd-label">' + T("O que você recebe", "What you get") + "</span><p>" + rec + "</p></div></div>";
    };
    steps.forEach((s, i) => {
      s.setAttribute("role", "button");
      s.setAttribute("tabindex", "0");
      s.setAttribute("aria-controls", panel.id);
      s.addEventListener("click", () => show(i));
      s.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          show(i);
        } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const n = (i + (e.key === "ArrowRight" ? 1 : -1) + steps.length) % steps.length;
          steps[n].focus();
          show(n);
        }
      });
    });
    const hint = el("p", { class: "jd-hint" }, T("Clique em uma etapa para ver os detalhes.", "Click a step to see the details."));
    panel.before(hint);
    show(0);
  });
  const pc = $("[data-plan-compare]");
  if (pc) {
    const out = $(".pc-result", pc), cta = $(".pc-cta", pc), cols = $$("[data-plan]", pc);
    const LABEL = { individual: "franquia individual por linha", compartilhada: "franquia compartilhada", dados: "linhas só de dados para equipamentos" };
    const upd = () => {
      const uso = ($('input[name="pc-uso"]:checked', pc) || {}).value, eq = ($('input[name="pc-eq"]:checked', pc) || {}).value;
      if (!uso) {
        out.textContent = "Responda às perguntas para destacar a modalidade que costuma combinar com o seu perfil.";
        return;
      }
      const pick = [uso === "parecido" ? "individual" : "compartilhada"];
      if (eq === "sim") pick.push("dados");
      cols.forEach((c) => c.classList.toggle("is-pick", pick.includes(c.dataset.plan)));
      out.innerHTML = "Pelo que você respondeu, costuma combinar: <strong>" + pick.map((p) => LABEL[p]).join(" + ") + "</strong>. A decisão final depende do consumo real e das regras de cada operadora.";
      cta.href = waLink("Olá, usei o comparador de planos no site da Atlys.\nUso da equipe: " + (uso === "parecido" ? "parecido entre as pessoas" : "varia muito entre as pessoas") + "\nEquipamentos conectados: " + (eq === "sim" ? "sim" : "não") + "\nModalidade destacada: " + pick.map((p) => LABEL[p]).join(" + ") + "\nQuero comparar os planos da minha empresa.");
    };
    pc.addEventListener("change", upd);
    upd();
  }
  const fc = $("[data-bill-check]");
  if (fc) {
    const qs = $$(".bc-q", fc), count = $(".bc-count", fc), bar = $(".bc-bar span", fc), msg = $(".bc-msg", fc), cta = $(".bc-cta", fc);
    const upd = () => {
      const yes = qs.filter((q) => q.querySelector('input[value="sim"]:checked'));
      const answered = qs.filter((q) => q.querySelector("input:checked")).length;
      count.textContent = yes.length + " de " + qs.length;
      bar.style.transform = "scaleX(" + yes.length / qs.length + ")";
      msg.textContent = !answered ? "Marque sim ou não em cada pergunta." : yes.length === 0 ? "Nenhum sinal marcado até aqui. Ainda assim, vale conferir a fatura com calma uma vez por ano." : yes.length <= 2 ? "Alguns pontos merecem atenção. Uma análise da fatura mostra se há ajuste a fazer." : "Vários pontos indicam que a fatura merece uma análise. Envie para a Atlys olhar com você.";
      const items = yes.map((q) => "- " + q.querySelector("legend").textContent.trim()).join("\n");
      cta.href = waLink("Olá, fiz o checklist da fatura no site da Atlys e marquei " + yes.length + " de " + qs.length + " sinais" + (items ? ":\n" + items : ".") + "\nQuero enviar a fatura para uma análise gratuita.");
    };
    fc.addEventListener("change", upd);
    upd();
  }
})();
(function() {
  "use strict";
  const C = window.ATLYS_CONFIG || {};
  const EN = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  const T = (pt, en) => EN ? en : pt;
  const okUrl = (u, hosts) => {
    try {
      const x = new URL(u);
      return x.protocol === "https:" && hosts.some((h) => x.hostname === h || x.hostname.endsWith("." + h));
    } catch (e) {
      return false;
    }
  };
  const isSameOrigin = (u) => {
    try {
      return new URL(u, location.href).origin === location.origin;
    } catch (e) {
      return false;
    }
  };
  const lead = okUrl(C.leadEndpoint, ["formspree.io", "api.web3forms.com"]) || C.leadEndpoint && C.leadEndpoint.charAt(0) === "/" && isSameOrigin(C.leadEndpoint) ? C.leadEndpoint : "";
  const sheet = okUrl(C.sheetEndpoint, ["script.google.com"]) ? C.sheetEndpoint : "";
  const payload = (entries, extra) => {
    const o = { data: (new Date()).toISOString(), pagina: location.pathname, idioma: EN ? "en" : "pt-BR" };
    try {
      o.origem = sessionStorage.getItem("atlys-landing") || "";
      Object.assign(o, JSON.parse(sessionStorage.getItem("atlys-utm") || "{}"));
    } catch (e) {
    }
    entries.forEach(([k, v]) => {
      if (k !== "website") o[k] = String(v).slice(0, 2e3);
    });
    o.servico = o.Assunto || o.servico || (document.querySelector("h1") || {}).textContent || "";
    return Object.assign(o, extra || {});
  };
  window.ATLYS_LEAD = {
    emailOn: () => !!lead,
    log: (entries, extra) => {
      if (!sheet) return;
      try {
        fetch(sheet, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload(entries, extra)) }).catch(() => {
        });
      } catch (e) {
      }
    },
    send: (entries, waUrl, feedback) => {
      const body = payload(entries);
      if (/web3forms/.test(lead)) {
        body.access_key = C.leadAccessKey || "";
        body.subject = "Novo contato pelo site — " + (body.servico || "Atlys");
        body.from_name = "Site Atlys";
      }
      const ctl = "AbortController" in window ? new AbortController() : null;
      const tm = setTimeout(() => ctl && ctl.abort(), 9e3);
      feedback.textContent = T("Enviando…", "Sending…");
      feedback.dataset.state = "";
      const waA = () => {
        const a = document.createElement("a");
        a.href = waUrl;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = T("Abrir o WhatsApp", "Open WhatsApp");
        return a;
      };
      fetch(lead, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(body), signal: ctl ? ctl.signal : void 0 }).then((r) => {
        clearTimeout(tm);
        if (!r.ok) throw new Error("http " + r.status);
        feedback.textContent = T("Recebemos seus dados. A Atlys retorna em breve. Prefere falar agora? ", "Thanks, we received your details. Atlys will get back to you soon. Prefer to talk now? ");
        feedback.append(waA());
        feedback.dataset.state = "success";
        if (window.dataLayer) window.dataLayer.push({ event: "lead_email_ok" });
      }).catch(() => {
        clearTimeout(tm);
        feedback.textContent = T("Não foi possível enviar por e-mail agora. Continue pelo WhatsApp: ", "We could not send by e-mail right now. Please continue on WhatsApp: ");
        feedback.append(waA());
        feedback.dataset.state = "error";
        window.open(waUrl, "_blank", "noopener,noreferrer");
      });
    }
  };
})();
(function() {
  if (!("serviceWorker" in navigator)) return;
  const secure = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  if (!secure) return;
  addEventListener("load", () => {
    navigator.serviceWorker.register((window.ATLYS_BASE || "") + "sw.js", { scope: window.ATLYS_BASE || "" || "./" }).catch(() => {
    });
  });
})();
(function() {
  const rm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-planos]").forEach((box) => {
    const pre = box.dataset.planos;
    const tabs = [...box.querySelectorAll("[role=tab]")], panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls"))), keys = tabs.map((t) => t.dataset.key);
    const upd = (tr) => {
      const g = tr.closest(".pl-group");
      if (!g) return;
      const p = g.querySelector(".pl-prev"), n = g.querySelector(".pl-next");
      if (!p) return;
      p.disabled = tr.scrollLeft <= 4;
      n.disabled = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4;
      g.querySelector(".pl-nav").hidden = tr.scrollWidth <= tr.clientWidth + 4;
    };
    const show = (i, focus) => {
      tabs.forEach((t, j) => {
        t.setAttribute("aria-selected", i === j ? "true" : "false");
        t.tabIndex = i === j ? 0 : -1;
        panels[j].hidden = i !== j;
      });
      if (focus) tabs[i].focus();
      panels[i].querySelectorAll(".pl-track").forEach(upd);
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => show(i));
      t.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          show((i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length, true);
        }
      });
    });
    box.querySelectorAll(".pl-group").forEach((g) => {
      const tr = g.querySelector(".pl-track");
      if (!tr) return;
      const step = (dir) => {
        const c = tr.querySelector(".pl-card");
        const w = c ? c.getBoundingClientRect().width + 16 : tr.clientWidth;
        tr.scrollBy({ left: dir * w, behavior: rm() ? "auto" : "smooth" });
      };
      g.querySelector(".pl-prev")?.addEventListener("click", () => step(-1));
      g.querySelector(".pl-next")?.addEventListener("click", () => step(1));
      tr.addEventListener("scroll", () => upd(tr), { passive: true });
      addEventListener("resize", () => upd(tr));
    });
    const fromHash = (scroll) => {
      const m = new RegExp("^#" + pre + "-([a-z]+)$").exec(location.hash);
      const k = m ? keys.indexOf(m[1]) : -1;
      if (k >= 0) {
        show(k);
        if (scroll) box.scrollIntoView({ behavior: rm() ? "auto" : "smooth", block: "start" });
      }
      return k;
    };
    if (fromHash(false) < 0) show(0);
    addEventListener("hashchange", () => fromHash(true));
  });
})();
(function() {
  const form = document.getElementById("fxForm");
  if (!form) return;
  const EN = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0, T = (p, e) => EN ? e : p;
  const S = window.AtlysSecurity, $ = (id) => document.getElementById(id);
  const cep = $("fx-cep"), st = $("fxCepStatus");
  const set = (m, t) => {
    st.textContent = m;
    st.dataset.state = t || "";
  };
  if (S) {
    cep.addEventListener("input", () => {
      cep.value = S.formatCEP(cep.value);
    });
    $("fx-tel")?.addEventListener("input", (e) => {
      e.target.value = S.formatPhone(e.target.value);
    });
  }
  let last = "";
  const look = async () => {
    const d = (cep.value || "").replace(/\D/g, "");
    if (d.length !== 8 || d === last || !S) return;
    last = d;
    set(T("Buscando o endereço pelo CEP…", "Looking up the address for this CEP…"));
    try {
      const r = await S.api.cep(d);
      const fill = (id, v) => {
        const el = $(id);
        if (el && v && !el.value) el.value = v;
      };
      fill("fx-rua", r.logradouro);
      fill("fx-bairro", r.bairro);
      fill("fx-cid", r.localidade);
      if (r.uf) $("fx-uf").value = r.uf;
      set(r.logradouro ? T("Endereço encontrado. Confira e informe o número.", "Address found. Check it and add the street number.") : T("CEP encontrado. Complete a rua e o bairro.", "CEP found. Please add the street and district."), "success");
      if (r.logradouro) $("fx-num").focus();
    } catch (e) {
      set(T("Não foi possível buscar o CEP agora. Preencha o endereço manualmente.", "We could not look up this CEP right now. Please fill in the address manually."), "error");
    }
  };
  cep.addEventListener("blur", look);
  cep.addEventListener("input", () => {
    if (cep.value.replace(/\D/g, "").length === 8) look();
  });
  document.querySelectorAll("[data-fx-op]").forEach((a) => a.addEventListener("click", () => {
    $("fx-op").value = a.dataset.fxOp;
    $("fx-plan").value = a.dataset.fxPlan || "";
    if (form.__goStep) form.__goStep(0, false);
  }));
})();
(function() {
  document.querySelectorAll(".flip-inner").forEach((b) => {
    const f = b.querySelector(".flip-front"), k = b.querySelector(".flip-back");
    b.addEventListener("click", () => {
      const on = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", on);
      b.closest(".flip-card").classList.toggle("is-flipped", on);
      f.setAttribute("aria-hidden", on);
      k.setAttribute("aria-hidden", !on);
    });
  });
})();
(function() {
  document.querySelectorAll("[data-tl]").forEach((tl) => {
    const tabs = [...tl.querySelectorAll(".tl-node")], panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls"))), fill = tl.querySelector(".tl-fill");
    const show = (i, focus) => {
      tabs.forEach((t, j) => {
        const on = i === j;
        t.setAttribute("aria-selected", on);
        t.tabIndex = on ? 0 : -1;
        t.classList.toggle("is-done", j < i);
        panels[j].hidden = !on;
      });
      if (fill) fill.style.transform = "scaleX(" + (tabs.length > 1 ? i / (tabs.length - 1) : 1) + ")";
      if (focus) tabs[i].focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => show(i));
      t.addEventListener("keydown", (e) => {
        const k = e.key;
        let n = -1;
        if (k === "ArrowRight" || k === "ArrowDown") n = (i + 1) % tabs.length;
        else if (k === "ArrowLeft" || k === "ArrowUp") n = (i - 1 + tabs.length) % tabs.length;
        else if (k === "Home") n = 0;
        else if (k === "End") n = tabs.length - 1;
        if (n >= 0) {
          e.preventDefault();
          show(n, true);
        }
      });
    });
    tl.querySelectorAll(".tl-next[data-go]").forEach((b) => b.addEventListener("click", () => show(+b.dataset.go, true)));
    show(0);
  });
})();
(function() {
  const f = document.getElementById("pbxBuilder");
  if (!f) return;
  const EN = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0, T = (p, e) => EN ? e : p;
  const N = { Essencial: "Essential", Profissional: "Professional", Ultimate: "Ultimate", "1 a 5": "1 to 5", "6 a 20": "6 to 20", "21 a 50": "21 to 50", "Mais de 50": "More than 50", URA: "IVR", Filas: "Call queues", "Gravação": "Call recording", App: "Mobile app", "Telefone de mesa": "Desk phone", "Vídeo": "Video meetings", Teams: "Teams", CRM: "CRM", IA: "AI", "Portabilidade": "Number porting", Brasil: "Brazil", "América do Norte": "North America", "Outros países": "Other countries", "Usuário com IA profissional": "Professional AI user", "Integração com Microsoft Teams": "Microsoft Teams integration", "Filas de chamadas": "Call queues", "Números internacionais, se precisar": "International numbers, if needed" }, L = (v) => EN && N[v] || v, LB = (v) => {
    const i = [...f.querySelectorAll("input")].find((x) => x.value === v), l = i && i.closest("label");
    return EN && l ? l.textContent.replace(/\s+/g, " ").trim() : L(v);
  };
  f.addEventListener("submit", (e) => e.preventDefault());
  const $ = (id) => document.getElementById(id);
  const upd = () => {
    const users = (f.querySelector("[name=usuarios]:checked") || {}).value || "6 a 20";
    const dest = (f.querySelector("[name=destinos]:checked") || {}).value || "Brasil";
    const rec = [...f.querySelectorAll("[name=recursos]:checked")].map((x) => x.value);
    const intl = dest === "Outros países", big = users === "Mais de 50", integ = rec.includes("Teams") || rec.includes("CRM");
    let plan = "Essencial", why = T("Cobre ramais no computador, no celular e no telefone de mesa, com URA, filas, gravação e ligações ilimitadas para Brasil, EUA e Canadá.", "Covers extensions on computers, mobiles and desk phones, with IVR, queues, recording and unlimited calls to Brazil, the US and Canada.");
    if (intl || integ) {
      plan = "Profissional";
      why = intl ? T("A equipe liga para outros países: o Profissional inclui ligações ilimitadas para mais de 30 destinos.", "Your team calls other countries: Professional includes unlimited calls to more than 30 destinations.") : T("Integrações com Teams ou CRM pedem um plano mais completo que o Essencial.", "Teams or CRM integrations call for a fuller plan than Essential.");
    }
    if ((intl || integ) && (big || rec.includes("IA"))) {
      plan = "Ultimate";
      why = T("Equipe grande ou com IA, além de integrações ou ligações internacionais: a versão mais completa do Unite é o melhor ponto de partida.", "A large team or AI needs, plus integrations or international calls: the most complete Unite edition is the best starting point.");
    }
    const add = [];
    if (rec.includes("Telefone de mesa")) add.push("Telefone de mesa");
    if (rec.includes("IA")) add.push("Usuário com IA profissional");
    if (rec.includes("Teams")) add.push("Integração com Microsoft Teams");
    if (rec.includes("Filas")) add.push("Filas de chamadas");
    if (intl) add.push("Números internacionais, se precisar");
    $("mbPlan").textContent = L(plan);
    $("mbWhy").textContent = why;
    $("mbAddons").innerHTML = add.map((a) => "<li>" + L(a) + "</li>").join("");
    $("mbAddonsWrap").hidden = !add.length;
    const msg = EN ? "Hello, I built a cloud PBX on the Atlys English website.\nSuggested plan: net2phone Unite " + L(plan) + "\nUsers: " + LB(users) + "\nFeatures: " + (rec.map(LB).join(", ") || "none selected") + "\nCalls: " + LB(dest) + (add.length ? "\nAdd-ons: " + add.map(L).join(", ") : "") + "\nI would like to know the conditions." : "Olá, montei um PABX em nuvem no site da Atlys.\nPlano sugerido: net2phone Unite " + plan + "\nUsuários: " + users + "\nRecursos: " + (rec.join(", ") || "nenhum marcado") + "\nLigações: " + dest + (add.length ? "\nComplementos: " + add.join(", ") : "") + "\nQuero conhecer as condições.";
    $("mbSend").href = "https://wa.me/5511941451956?text=" + encodeURIComponent(msg);
    document.querySelectorAll(".pbx-plans .pl-card").forEach((c) => c.classList.toggle("is-suggested", (c.querySelector(".pl-gb strong") || {}).textContent === L(plan)));
    const r = f.querySelector(".mb-result");
    r.classList.remove("is-pulse");
    void r.offsetWidth;
    r.classList.add("is-pulse");
  };
  f.addEventListener("change", upd);
  upd();
})();
(function() {
  document.querySelectorAll("[data-carousel]").forEach((root) => {
    const track = root.querySelector(".cc-track"), cards = [...track.children];
    const prev = root.querySelector(".cc-prev"), next = root.querySelector(".cc-next"), dotsBox = root.querySelector(".cc-dots");
    const step = () => cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
    const perView = () => Math.max(1, Math.round(track.clientWidth / step()));
    let dots = [];
    const build = () => {
      const pages = Math.max(1, cards.length - perView() + 1);
      if (dots.length === pages) return;
      dotsBox.innerHTML = "<span></span>".repeat(pages);
      dots = [...dotsBox.children];
    };
    const update = () => {
      build();
      const max = track.scrollWidth - track.clientWidth - 2;
      const i = Math.min(dots.length - 1, Math.round(track.scrollLeft / step()));
      dots.forEach((d, k) => d.classList.toggle("on", k === i));
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
    };
    prev.addEventListener("click", () => track.scrollBy({ left: -step() }));
    next.addEventListener("click", () => track.scrollBy({ left: step() }));
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        track.scrollBy({ left: step() });
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        track.scrollBy({ left: -step() });
      }
    });
    let t;
    track.addEventListener("scroll", () => {
      cancelAnimationFrame(t);
      t = requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  });
})();

(function() {
  "use strict";
  const forms = [...document.querySelectorAll("form[data-steps]")];
  if (!forms.length) return;
  const SI = { person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>', phone: '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>', chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.5A8 8 0 1 1 21 12z"/>', pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>', wifi: '<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01"/>', building: '<path d="M4 21V5l8-2v18M12 8h8v13M4 21h16"/>', mobile: '<rect x="7" y="2.5" width="10" height="19" rx="2"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>', cart: '<path d="M3 4h2l2.5 11h10L20 7H6.5"/>', check: '<path d="m5 12 4 4 10-10"/>', list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>' };
  const SMAP = [[/voc|respons|you/i, "person"], [/contato|contact/i, "phone"], [/mensagem|message/i, "chat"], [/endere|address/i, "pin"], [/plano|plan/i, "wifi"], [/empresa|company/i, "building"], [/linha|line/i, "mobile"], [/opera/i, "gear"], [/pedido|order/i, "cart"], [/resultado|result/i, "check"], [/situa/i, "list"]];
  const stepIcon = (t) => {
    const m = SMAP.find(([r]) => r.test(t));
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + SI[m ? m[1] : "check"] + "</svg>";
  };
  const fieldsOf = (step) => [...step.querySelectorAll("input,select,textarea")].filter((el) => el.type !== "hidden" && el.name !== "website" && !el.disabled);
  const EN = (document.documentElement.lang || "").indexOf("en") === 0;
  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  forms.forEach((form, fi) => {
    const steps = [...form.querySelectorAll(":scope > .form-step")];
    if (steps.length < 2) return;
    form.classList.add("is-stepped");
    let cur = 0;
    const id = "fs" + fi;
    const prog = document.createElement("div");
    prog.className = "step-progress full";
    prog.innerHTML = `<p class="step-count" id="${id}-count" aria-live="polite"></p><ol class="step-dots">${steps.map((s, i) => `<li data-i="${i}"><span class="sd-num" aria-hidden="true">${stepIcon(s.dataset.stepTitle || "")}</span><span class="sd-label">${s.dataset.stepTitle || "Etapa " + (i + 1)}</span></li>`).join("")}</ol><div class="step-bar" aria-hidden="true"><span></span></div>`;
    form.prepend(prog);
    steps.forEach((s, i) => {
      const nav = document.createElement("div");
      nav.className = "step-nav full";
      if (i > 0) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "btn secondary step-back";
        b.textContent = EN ? "Back" : "Voltar";
        b.addEventListener("click", () => go(i - 1, true));
        nav.append(b);
      }
      if (i < steps.length - 1) {
        const n = document.createElement("button");
        n.type = "button";
        n.className = "btn primary step-next btn-ico";
        n.innerHTML = (EN ? "Continue" : "Continuar") + '<span class="b-ico">' + ICON + "</span>";
        n.addEventListener("click", () => next());
        nav.append(n);
      }
      if (nav.children.length) {
        if (i === steps.length - 1) {
          s.prepend(nav);
          nav.classList.add("step-nav-top");
        } else s.append(nav);
      }
    });
    function render(focus) {
      steps.forEach((s, i) => {
        const on = i === cur;
        s.hidden = !on;
        s.classList.toggle("is-current", on);
      });
      prog.querySelectorAll("li").forEach((li, i) => {
        li.classList.toggle("done", i < cur);
        li.classList.toggle("current", i === cur);
        if (i === cur) li.setAttribute("aria-current", "step");
        else li.removeAttribute("aria-current");
      });
      prog.querySelector(".step-count").textContent = (EN ? `Step ${cur + 1} of ${steps.length}: ` : `Etapa ${cur + 1} de ${steps.length}: `) + (steps[cur].dataset.stepTitle || "");
      prog.querySelector(".step-bar span").style.transform = `scaleX(${(cur + 1) / steps.length})`;
      if (focus) {
        const f = fieldsOf(steps[cur])[0];
        (f || steps[cur]).focus({ preventScroll: true });
        const top = form.getBoundingClientRect().top + scrollY - 110;
        if (top < scrollY) scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      }
      form.dispatchEvent(new CustomEvent("stepchange", { detail: { step: cur, total: steps.length } }));
    }
    function valid(i) {
      for (const el of fieldsOf(steps[i])) {
        if (!el.checkValidity()) {
          el.reportValidity();
          el.focus();
          return false;
        }
      }
      return true;
    }
    function next() {
      if (valid(cur) && cur < steps.length - 1) {
        cur++;
        render(true);
      }
    }
    function go(i, focus) {
      cur = Math.max(0, Math.min(steps.length - 1, i));
      render(focus);
    }
    form.__goStep = go;
    form.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "checkbox" && cur < steps.length - 1) {
        e.preventDefault();
        next();
      }
    });
    form.addEventListener("invalid", (e) => {
      const st = e.target.closest(".form-step");
      const i = steps.indexOf(st);
      if (i > -1 && i !== cur) go(i, false);
    }, true);
    form.addEventListener("reset", () => setTimeout(() => go(0, false)));
    render(false);
  });
  document.addEventListener("submit", (e) => {
    const form = e.target;
    if (!form.classList || !form.classList.contains("is-stepped")) return;
    const steps = [...form.querySelectorAll(":scope > .form-step")];
    const cur = steps.findIndex((s) => !s.hidden);
    if (cur < steps.length - 1) {
      e.preventDefault();
      e.stopImmediatePropagation();
      form.querySelector(".form-step:not([hidden]) .step-next")?.click();
      return;
    }
    for (let i = 0; i < steps.length; i++) {
      const bad = fieldsOf(steps[i]).find((el) => !el.checkValidity());
      if (bad) {
        if (i !== cur) {
          e.preventDefault();
          e.stopImmediatePropagation();
          form.__goStep(i, false);
          bad.reportValidity();
          bad.focus();
        }
        return;
      }
    }
  }, true);
})();

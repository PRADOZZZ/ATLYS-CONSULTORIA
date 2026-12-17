(function() {
  "use strict";
  const GA4_ID = "";
  const GTM_ID = "";
  window.dataLayer = window.dataLayer || [];
  const page = (location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";
  function track(name, params) {
    const data = Object.assign({ page }, params || {});
    try {
      window.dataLayer.push(Object.assign({ event: name }, data));
    } catch (e) {
    }
    try {
      if (typeof window.gtag === "function") window.gtag("event", name, data);
    } catch (e) {
    }
  }
  window.AtlysTrack = track;
  document.addEventListener("click", function(e) {
    const el = e.target.closest && e.target.closest("a,button");
    if (!el) return;
    const href = el.getAttribute("href") || "";
    if (el.dataset.track) {
      track(el.dataset.track.indexOf("whatsapp") === 0 ? "whatsapp_click" : "cta_click", { origem: el.dataset.track });
      return;
    }
    if (href.indexOf("https://wa.me/") === 0) {
      track("whatsapp_click", { origem: el.closest(".chat") ? "chatbot" : el.id || "link" });
      return;
    }
    if (href.indexOf("tel:") === 0) {
      track("phone_click", { origem: "telefone" });
      return;
    }
    if (href.indexOf("mailto:") === 0) {
      track("email_click", { origem: "email" });
      return;
    }
    if (el.dataset.add) {
      track("add_to_cart", { produto: el.dataset.add });
      return;
    }
    if (el.dataset.buy) {
      track("request_quote", { produto: el.dataset.buy });
      return;
    }
    if (el.classList.contains("chat-btn")) track("chat_open", {});
  }, true);
  document.addEventListener("submit", function(e) {
    const f = e.target;
    if (!(f instanceof HTMLFormElement)) return;
    if (f.id === "checkoutForm") track("checkout_submit", {});
    else if (f.hasAttribute("data-whatsapp")) {
      const a = f.querySelector('[name="Assunto"]');
      track("form_submit", { assunto: a ? a.value : "contato" });
    }
  }, true);
  const ID = (GTM_ID || GA4_ID || "").trim();
  const KEY = "atlys-consent";
  const getC = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "null");
    } catch (e) {
      return null;
    }
  };
  const setC = (v) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ v, t: (new Date()).toISOString().slice(0, 10) }));
    } catch (e) {
    }
  };
  let loaded = false;
  function loadGoogle() {
    if (loaded || !ID) return;
    loaded = true;
    window.gtag = window.gtag || function() {
      window.dataLayer.push(arguments);
    };
    window.gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
    const s = document.createElement("script");
    s.async = true;
    if (GTM_ID) {
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      s.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(GTM_ID);
    } else {
      window.gtag("js", new Date());
      window.gtag("config", GA4_ID, { anonymize_ip: true });
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA4_ID);
    }
    document.head.appendChild(s);
  }
  function banner() {
    if (document.getElementById("cookieBanner")) return;
    const b = document.createElement("section");
    b.id = "cookieBanner";
    b.className = "cookie-banner";
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Aviso de cookies");
    var EN = (document.documentElement.lang || "").indexOf("en") === 0, BS = window.ATLYS_BASE || "";
    b.innerHTML = EN ? '<p>We use measurement cookies to understand which pages and contacts are most useful. Nothing is loaded without your permission. <a href="' + BS + 'privacidade.html#cookies" hreflang="pt-BR">Learn more (in Portuguese)</a></p><div class="cookie-actions"><button type="button" class="btn secondary small" data-consent="denied">Decline</button><button type="button" class="btn primary small" data-consent="granted">Accept</button></div>' : '<p>Usamos cookies de medição para entender quais páginas e contatos são mais úteis. Nada é carregado sem a sua autorização. <a href="privacidade.html#cookies">Saiba mais</a></p><div class="cookie-actions"><button type="button" class="btn secondary small" data-consent="denied">Recusar</button><button type="button" class="btn primary small" data-consent="granted">Aceitar</button></div>';
    document.body.appendChild(b);
    b.addEventListener("click", (e) => {
      const v = e.target.closest("[data-consent]");
      if (!v) return;
      const val = v.dataset.consent;
      setC(val);
      b.remove();
      if (val === "granted") loadGoogle();
    });
  }
  function initConsent() {
    if (!ID) return;
    const c = getC();
    if (c && c.v === "granted") loadGoogle();
    else if (!c) banner();
    document.querySelectorAll(".footer-bottom").forEach((fb) => {
      if (fb.querySelector(".cookie-prefs")) return;
      const a = document.createElement("button");
      a.type = "button";
      a.className = "cookie-prefs";
      a.textContent = (document.documentElement.lang || "").indexOf("en") === 0 ? "Cookie preferences" : "Preferências de cookies";
      a.addEventListener("click", () => {
        try {
          localStorage.removeItem(KEY);
        } catch (e) {
        }
        banner();
      });
      fb.appendChild(a);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initConsent);
  else initConsent();
})();

(function() {
  "use strict";
  const form = document.getElementById("simForm");
  if (!form) return;
  const out = document.getElementById("simResult"), btn = document.getElementById("simWhatsApp");
  const WA = window.ATLYS_CONFIG && window.ATLYS_CONFIG.whatsapp || "5511941451956";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const clean = (s, n) => String(s || "").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
  const ICO = {
    lines: '<path d="M4 19V5M4 19h16M7 15l4-4 3 2 5-6"/>',
    doc: '<path d="M7 3h8l4 4v14H7zM15 3v5h5M10 12h6M10 16h6"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3"/>',
    wifi: '<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01"/>',
    signal: '<path d="M4 20v-3M9 20v-7M14 20v-11M19 20V4"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19 12h2M3 12h2M12 3v2M12 19v2M17 7l1.4-1.4M5.6 18.4 7 17M17 17l1.4 1.4M5.6 5.6 7 7"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 18h4"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'
  };
  const F = {
    sem_uso: { i: "lines", t: "Linhas sem uso ou subutilizadas", d: "Linhas ativas que quase não são usadas continuam gerando custo todo mês. A revisão linha a linha mostra o que pode ser cancelado, remanejado ou mudado de plano.", l: ["gestao-contratos.html", "Gestão de contratos"] },
    plano_antigo: { i: "doc", t: "Plano antigo ou renovação automática", d: "Contratos renovados sem revisão tendem a ficar desalinhados com as ofertas e com o uso atual. Vale comparar antes do próximo vencimento.", l: ["gestao-contratos.html", "Gestão de contratos"] },
    cobranca: { i: "receipt", t: "Serviços não contratados na fatura", d: "Cobranças que a empresa não reconhece precisam ser conferidas e contestadas junto à operadora. A revisão das faturas aponta essas divergências.", l: ["gestao-contratos.html", "Gestão de contratos"] },
    franquia: { i: "wifi", t: "Franquia de internet mal dimensionada", d: "Quando a internet acaba antes do fim do mês, o plano pode estar pequeno para alguns usuários e grande para outros. O ajuste é por perfil de uso.", l: ["telefonia-movel.html", "Telefonia móvel"] },
    sinal: { i: "signal", t: "Cobertura no seu endereço", d: "Falhas de sinal podem indicar que outra operadora atende melhor a sua região. A cobertura entra na comparação antes de qualquer troca.", l: ["portabilidade.html", "Portabilidade"] },
    controle: { i: "layers", t: "Falta de visão dos gastos", d: "Sem um inventário de linhas e serviços, é difícil saber quanto cada área consome. A gestão reúne tudo em uma visão só.", l: ["gestao-contratos.html", "Gestão de contratos"] },
    chamados: { i: "gear", t: "Chamados sem solução", d: "Chamados técnicos parados custam tempo da equipe. Um consultor acompanha o andamento junto à operadora.", l: ["consultoria-telecom.html", "Consultoria e suporte"] },
    aparelhos: { i: "phone", t: "Aparelhos antigos ou sem padrão", d: "A renovação dos aparelhos pode ser negociada junto com o plano. Os aparelhos são disponibilizados somente na contratação de plano.", l: ["aparelhos.html", "Aparelhos"] }
  };
  const money = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  let summary = "";
  function compute() {
    const fd = new FormData(form);
    const linhas = Math.max(0, parseInt(fd.get("linhas"), 10) || 0), fatura = Math.max(0, parseFloat(String(fd.get("fatura")).replace(",", ".")) || 0);
    const dores = fd.getAll("dores").filter((k) => F[k]), ops = fd.getAll("operadoras").map((o) => clean(o, 30));
    const items = dores.map((k) => F[k]);
    if (linhas >= 20) items.push({ i: "users", t: "Volume para negociar", d: `Com ${linhas} linhas, a empresa tem volume para comparar condições entre operadoras com mais força de negociação.`, l: ["portabilidade.html", "Portabilidade"] });
    if (ops.filter((o) => !/outra/i.test(o)).length > 1) items.push({ i: "layers", t: "Contratos em mais de uma operadora", d: "Ter linhas em operadoras diferentes multiplica contratos, vencimentos e faturas. Consolidar pode simplificar a gestão.", l: ["gestao-contratos.html", "Gestão de contratos"] });
    if (!items.length) items.push({ i: "search", t: "Confirmar se o plano ainda é o adequado", d: "Mesmo sem problemas aparentes, um diagnóstico confirma se plano, franquias e contrato continuam alinhados ao uso da empresa.", l: ["consultoria-telecom.html", "Consultoria e suporte"] });
    const perLine = linhas && fatura ? fatura / linhas : 0;
    out.innerHTML = `<div class="sim-summary"><div><span>Linhas</span><strong>${linhas}</strong></div><div><span>Fatura informada</span><strong>${money(fatura)}</strong></div><div><span>Média por linha</span><strong>${perLine ? money(perLine) : "—"}</strong></div></div><p class="sim-lead"><strong>${items.length} ${items.length === 1 ? "ponto de atenção" : "pontos de atenção"}</strong> para olhar primeiro:</p><ul class="sim-findings">${items.map((it, i) => `<li style="--i:${i}"><span class="topic-dot"><svg viewBox="0 0 24 24" aria-hidden="true">${ICO[it.i]}</svg></span><div><strong>${esc(it.t)}</strong><p>${esc(it.d)}</p><a href="${it.l[0]}">${esc(it.l[1])} →</a></div></li>`).join("")}</ul><p class="sim-note">Este resultado é uma orientação. Valores e economia só podem ser avaliados com as faturas, no diagnóstico gratuito.</p>`;
    window.__simPdf = { linhas, fatura, perLine, ops, items };
    summary = [`*Simulador de economia — Atlys*`, `Linhas: ${linhas}`, `Fatura mensal aproximada: ${money(fatura)}`, ops.length ? `Operadoras: ${ops.join(", ")}` : "", `Pontos de atenção: ${items.map((i) => i.t).join("; ")}`].filter(Boolean);
    updateLink();
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "simulator_complete", linhas_faixa: linhas < 10 ? "1-9" : linhas < 50 ? "10-49" : "50+", pontos: items.length });
    } catch (e) {
    }
  }
  function updateLink() {
    const emp = clean(form.querySelector("[name=empresa]").value, 120), nome = clean(form.querySelector("[name=nome]").value, 80);
    const text = ["Olá, vim pelo simulador de economia da Atlys e quero um diagnóstico gratuito.", ...summary, emp ? `Empresa: ${emp}` : "", nome ? `Nome: ${nome}` : ""].filter(Boolean).join("\n");
    btn.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
  }
  form.addEventListener("stepchange", (e) => {
    if (e.detail.step === e.detail.total - 1) compute();
  });
  form.addEventListener("input", (e) => {
    if (e.target.name === "empresa" || e.target.name === "nome") updateLink();
  });
  form.addEventListener("submit", (e) => e.preventDefault());
  const today = () => (new Date()).toLocaleDateString("pt-BR");
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pdf]");
    if (!b || !window.ATLYS_PDF) return;
    const NOTE = "Estimativa qualitativa: este resumo não calcula economia nem promete valores. Ele mostra pontos que costumam merecer atenção. Valores só podem ser avaliados com as faturas, no diagnóstico gratuito da Atlys.";
    if (b.dataset.pdf === "simulador") {
      if (!window.__simPdf) compute();
      const d = window.__simPdf;
      const emp = clean(form.querySelector("[name=empresa]").value, 120);
      ATLYS_PDF.download("resumo-simulador-atlys.pdf", {
        title: "Resumo do simulador de economia",
        subtitle: "Gerado em " + today() + (emp ? " para " + emp : "") + " · atlysconsultoria.com.br/simulador.html",
        sections: [
          { h: "Dados informados por você", lines: ["Linhas: " + d.linhas, "Fatura mensal aproximada: " + money(d.fatura), "Média por linha: " + (d.perLine ? money(d.perLine) : "—"), d.ops.length ? "Operadoras: " + d.ops.join(", ") : "Operadoras: não informado"] },
          { h: "Pontos de atenção para olhar primeiro", lines: d.items.map((it) => "- " + it.t + " — " + it.d) },
          { h: "Próximo passo", lines: ["Envie a fatura para a Atlys pelo WhatsApp " + ((window.ATLYS_CONFIG || {}).whatsappLabel || "(11) 94145-1956") + " para uma análise gratuita."] }
        ],
        note: NOTE
      });
    } else if (b.dataset.pdf === "checklist") {
      const qs = [...document.querySelectorAll(".bc-q")];
      const yes = qs.filter((q) => q.querySelector('input[value="sim"]:checked')).map((q) => q.querySelector("legend").textContent.trim());
      const no = qs.filter((q) => q.querySelector('input[value="nao"]:checked')).length;
      ATLYS_PDF.download("checklist-fatura-atlys.pdf", {
        title: "Checklist da fatura",
        subtitle: "Gerado em " + today() + " · atlysconsultoria.com.br/simulador.html",
        sections: [
          { h: "Sinais marcados: " + yes.length + " de " + qs.length, lines: yes.length ? yes.map((t) => "- " + t) : ['Nenhum sinal marcado como "sim".'] },
          { h: "Respostas", lines: [yes.length + " sim · " + no + " não · " + (qs.length - yes.length - no) + " sem resposta"] },
          { h: "Próximo passo", lines: ["Envie a fatura para a Atlys pelo WhatsApp " + ((window.ATLYS_CONFIG || {}).whatsappLabel || "(11) 94145-1956") + " para uma análise gratuita."] }
        ],
        note: NOTE
      });
    }
  });
  if (!form.classList.contains("is-stepped")) {
    form.addEventListener("change", compute);
    compute();
  }
})();

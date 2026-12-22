(() => {
  "use strict";
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  const interest = document.getElementById("interesse");
  document.querySelectorAll("[data-interest]").forEach(a => a.addEventListener("click", () => {
    interest.value = a.dataset.interest;
  }));
  const form = document.getElementById("brief");
  const result = document.getElementById("result");
  const summary = document.getElementById("summary");
  const feedback = document.getElementById("feedback");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(form);
    const nome = String(data.get("empresa") || "").trim();
    const segmento = String(data.get("segmento") || "").trim();
    if (!nome || !segmento) { feedback.textContent = ""; return; }
    summary.value = [
      "Olá, Ponto Nítido! Gostaria de conversar sobre um projeto de site.",
      "",
      "Empresa: " + nome,
      "Segmento: " + segmento,
      "Tipo de site: " + data.get("interesse"),
      "Objetivo: " + (String(data.get("objetivo") || "").trim() || "A definir"),
      "",
      "Vamos conversar sobre escopo, prazo e orçamento?"
    ].join("\n");
    result.hidden = false;
    feedback.textContent = "Seu briefing está pronto para copiar.";
    summary.focus();
  });
  document.getElementById("save-brief").addEventListener("click", () => {
    const blob = new Blob([summary.value], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "briefing-ponto-nitido.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    feedback.textContent = "Briefing preparado para download.";
  });
  const share = document.getElementById("share-brief");
  if (navigator.share) {
    share.hidden = false;
    share.addEventListener("click", async () => {
      try { await navigator.share({ text: summary.value, title: "Briefing • Ponto Nítido" }); }
      catch (e) { if (e.name !== "AbortError") feedback.textContent = "Você pode copiar o resumo e compartilhar manualmente."; }
    });
  }
  const channels = document.getElementById("contact-channels");
  const cfg = window.PONTO_NITIDO || {};
  function channel(label, href) {
    const link = document.createElement("a");
    link.textContent = label;
    link.href = href;
    if (href.startsWith("https:")) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
    channels.appendChild(link);
    channels.className = "contact-channels";
    channels.hidden = false;
  }
  if (/^\d{12,15}$/.test(cfg.whatsapp || "")) channel("WhatsApp", "https://wa.me/" + cfg.whatsapp);
  if (/^https:\/\/(www\.)?instagram\.com\/[a-z0-9_.]+\/?$/i.test(cfg.instagram || "")) channel("Instagram", cfg.instagram);
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.email || "")) channel("E-mail", "mailto:" + cfg.email);
  document.getElementById("copy").addEventListener("click", async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard indisponível");
      await navigator.clipboard.writeText(summary.value);
      feedback.textContent = "Resumo copiado.";
    } catch {
      summary.focus();
      summary.select();
      feedback.textContent = "Selecione e copie o resumo (Ctrl+C ou Cmd+C).";
    }
  });
})();

/* Akowe Credenza: HTML, CSS and JavaScript build.
   A single page app with hash routes (#dashboard, #claim, #cert-cbsc ...).
   Data lives in memory and, where the browser allows, in localStorage, so the demo survives a refresh. */
{
  const KEY = "credenza-demo-v3";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const uid = (p = "x") => p + Math.random().toString(36).slice(2, 9);
  const naira = (n) => "₦" + Number(n).toLocaleString("en-NG");
  const fmtDate = (d, o = { day: "numeric", month: "short", year: "numeric" }) => { const x = new Date(d); return isNaN(x) ? "" : x.toLocaleDateString("en-GB", o); };
  const ordDate = (d) => { const x = new Date(d); if (isNaN(x)) return ""; const n = x.getDate(); const s = n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th"; return n + s + " " + x.toLocaleDateString("en-GB", { month: "short", year: "numeric" }); };
  const title = (s) => String(s || "").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  const initials = () => (S.user.firstName || "U")[0].toUpperCase();
  const fullName = () => [S.user.firstName, S.user.middleName, S.user.lastName].filter(Boolean).join(" ");

  /* ---------------- store ---------------- */
  let S;
  const load = () => { try { const raw = localStorage.getItem(KEY); if (raw) { const d = JSON.parse(raw); if (d && d.version === 3) return d; } } catch (e) {} return window.CREDENZA_SEED(); };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  S = load();
  const T = { claim: null, waec: null, certReq: null, careerDraft: null, credView: "grid", credTab: "akowe", redirect: null, chat: [], chatOpen: false };

  /* ---------------- icons (lucide style paths) ---------------- */
  const P = {
    grid: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    fileUser: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 18 1.5-5h1L13 18M9.6 16h2.8"/>',
    scroll: '<path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4M15 8h-5M15 12h-5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68 1.65 1.65 0 0 0 10 3.17V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    headset: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    check: '<path d="M20 6 9 17l-5-5"/>', checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    left: '<path d="m15 18-6-6 6-6"/>', arrowL: '<path d="M19 12H5M12 19l-7-7 7-7"/>', arrowR: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    down: '<path d="m6 9 6 6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>', eyeOff: '<path d="M9.9 4.2A9.9 9.9 0 0 1 12 4c7 0 10 8 10 8a13 13 0 0 1-1.7 2.7M6.6 6.6A13.5 13.5 0 0 0 2 12s3 7 10 7a9.7 9.7 0 0 0 5.4-1.6M2 2l20 20M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9l-.8-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', tiles: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
    dots: '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>', share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>', upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/>', pencil: '<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/>', mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>', phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
    idCard: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="2"/><path d="M14 10h4M14 14h4"/>', card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>', shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>', shieldCheck: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
    fingerprint: '<path d="M12 10a2 2 0 0 0-2 2c0 1 0 3-1 5M14 13.1c0 2.5 0 5-1 7.9M17.3 21.5c.1-.6.6-3.3.7-4.5M2 12a10 10 0 0 1 18-6M2 16h.01M21.8 16c.2-2 .1-5.4 0-6M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .3-2M8.6 21.9c.2-.7.5-1.4.6-2.1M9 6.8a6 6 0 0 1 9 5.2v2"/>',
    grad: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>', school: '<path d="m4 6 8-4 8 4M18 10v11M6 10v11M2 21h20M10 21v-5h4v5M12 7v.01"/>', cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>', layers: '<path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>', alert: '<path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3Z"/><path d="M12 9v4M12 17h.01"/>', info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>', ext: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    brief: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>', heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8Z"/>', folderCode: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9l-.8-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/><path d="m10 13-1.5 1.5L10 16M14 13l1.5 1.5L14 16"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10Z"/>', sparkle: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.8 9.8 0 0 1 6.7 2.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.8 9.8 0 0 1-6.7-2.7L3 16M8 16H3v5"/>', logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>', clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>', image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3-3-9 9"/>', move: '<path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/>',
    print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>', msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  };
  const I = (n, c = "") => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ""}</svg>`;

  /* ---------------- toast + modal ---------------- */
  function toast(t, msg = "", type = "ok") {
    const el = document.createElement("div");
    el.className = "toast" + (type === "error" ? " error" : "");
    el.setAttribute("role", "status");
    el.innerHTML = `<b>${esc(t)}</b>${msg ? `<span>${esc(msg)}</span>` : ""}`;
    $("#toasts").appendChild(el);
    setTimeout(() => el.remove(), 3800);
  }
  let modalClose = null;
  function modal(html, { wide = false, cls = "", onClose = null } = {}) {
    closeModal();
    const w = document.createElement("div");
    w.className = "modal-wrap"; w.id = "modal";
    w.innerHTML = `<div class="modal ${wide ? "wide" : ""} ${cls}" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(w);
    modalClose = onClose;
    w.addEventListener("mousedown", (e) => { if (e.target === w) closeModal(); });
    const f = w.querySelector("input,select,textarea,button.btn"); if (f) setTimeout(() => f.focus(), 30);
    bindWidgets(w);
    return w;
  }
  function closeModal() { const m = $("#modal"); if (m) { m.remove(); if (modalClose) { const f = modalClose; modalClose = null; f(); } } }
  const mHead = (icon, t) => `<div class="mh">${icon ? `<div class="mic">${I(icon)}</div>` : ""}<h2>${esc(t)}</h2><button class="icon-btn" data-action="close-modal" aria-label="Close">${I("x")}</button></div>`;

  /* Simulated Paystack checkout: no card details are collected. */
  function paystack(amount, label, onPaid, email) {
    const w = modal(`<div class="ph2"><div><small>Akowe Credenza</small><b>${esc(label)}</b></div><button class="icon-btn" data-action="close-modal" style="color:#fff" aria-label="Close">${I("x")}</button></div>
      <div class="pb"><div class="row between"><span class="hint">${esc(email || S.user.email)}</span><b style="font-size:20px">${naira(amount)}</b></div>
      <div class="tabsx"><button class="on" type="button">Card</button><button type="button">Bank transfer</button><button type="button">USSD</button></div>
      <div class="notice slate"><b>Demo checkout</b>In the live app this is Paystack. No payment is taken here and no card details are asked for.</div>
      <button class="btn block lg payb" id="payNow">Pay ${naira(amount)}</button>
      <p class="hint" style="text-align:center">${I("lock", "sm")} Secured by Paystack</p></div>`, { cls: "paystack" });
    w.querySelector("#payNow").addEventListener("click", (e) => {
      const b = e.currentTarget; b.disabled = true; b.innerHTML = `<span class="spinner"></span> Processing`;
      setTimeout(() => { closeModal(); onPaid(); }, 1300);
    });
  }

  /* ---------------- router ---------------- */
  const routes = {};
  const route = (name, opts, fn) => { routes[name] = { ...opts, fn }; };
  function parse() {
    const h = decodeURIComponent(location.hash.slice(1)) || "home";
    if (routes[h]) return { name: h, param: null };
    const i = h.indexOf("-");
    for (const k of Object.keys(routes).filter((k) => routes[k].param).sort((a, b) => b.length - a.length)) {
      if (h.startsWith(k + "-")) return { name: k, param: h.slice(k.length + 1) };
    }
    return { name: "notfound", param: h };
  }
  const go = (h) => { if (location.hash.slice(1) === h) render(); else location.hash = h; };
  function render() {
    const { name, param } = parse();
    const r = routes[name];
    if (r.auth && !S.session) { T.redirect = location.hash.slice(1); location.hash = "login"; return; }
    if (r.guest && S.session) { location.hash = "dashboard"; return; }
    document.title = (r.title ? r.title + " · " : "") + "Akowe Credenza";
    if (name !== "home" && typeof landingCleanup === "function") landingCleanup();
    $("#app").innerHTML = r.fn(param);
    document.body.classList.remove("nav-open");
    bindWidgets($("#app"));
    if (r.after) r.after(param);
    if (name !== "home") countUp();
    window.scrollTo(0, 0);
    const h1 = $("#app h1"); if (h1) { h1.setAttribute("tabindex", "-1"); }
  }
  window.addEventListener("hashchange", render);

  function countUp() {
    let reduce = false; try { reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
    $$("[data-count]").forEach((el) => { const to = +el.dataset.count; if (reduce || !to) return; const t0 = performance.now(); const step = (t) => { const k = Math.min(1, (t - t0) / 700); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); }; el.textContent = "0"; requestAnimationFrame(step); });
  }
  const party = () => {};
  /* Cred's eyes follow the pointer */
  let eyeRaf = 0;
  document.addEventListener("pointermove", (e) => { if (eyeRaf) return; eyeRaf = requestAnimationFrame(() => { eyeRaf = 0; $$(".cred-mascot").forEach((m) => { const r = m.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * .58); const d = Math.hypot(dx, dy) || 1; const k = Math.min(3, d / 60); m.querySelectorAll(".pupil").forEach((pp) => (pp.style.transform = `translate(${(dx / d) * k - 2}px, ${(dy / d) * k - 1}px)`)); }); }); });

  /* ---------------- layouts ---------------- */
  const NAV = [["dashboard", "Dashboard", "grid"], ["credentials", "Credentials", "file"], ["career-profile", "Career Profile", "fileUser"], ["resumes", "Resumes", "scroll"], ["settings", "Settings", "gear"]];
  const greet = () => { const h = new Date().getHours(); return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening"; };
  function shell(active, inner, { fab = false } = {}) {
    const tab = (h, t, ic) => `<a href="#${h}" class="${active === h ? "active" : ""}" ${active === h ? 'aria-current="page"' : ""}>${I(ic)}<span>${t}</span></a>`;
    return `<div class="shell">
      <nav class="sidebar" aria-label="Main">
        <a class="brand" href="#dashboard"><img src="assets/logo.png" alt="Akowe Credenza"></a>
        <span class="nav-label">Workspace</span>
        ${NAV.map(([h, t, ic]) => `<a class="nav ${active === h ? "active" : ""}" href="#${h}" ${active === h ? 'aria-current="page"' : ""}>${I(ic)}${t}</a>`).join("")}
        <span class="nav-label">Services</span>
        <a class="nav ${active === "claim" ? "active" : ""}" href="#claim">${I("search")}Claim credential</a>
        <a class="nav ${active === "waec" ? "active" : ""}" href="#waec">${I("award")}WAEC services</a>
        <a class="nav ${active === "applications" ? "active" : ""}" href="#applications">${I("clock")}Applications</a>
        <button class="nav" data-action="support">${I("headset")}Support</button>
        <div class="grow"></div>
        <div class="demo-card"><b>Demo environment</b><span>Changes are stored in this browser only.</span><button class="btn sm ghost" data-action="reset-demo">Reset demo data</button></div>
      </nav>
      <header class="topbar">
        <div class="row" style="gap:12px"><a href="#dashboard" aria-label="Credenza home"><img class="logo" src="assets/logo.png" alt="Akowe Credenza"></a><span class="greet">${greet()}, ${esc(S.user.firstName)}</span></div>
        <div class="who"><a class="btn sm" href="#claim">${I("plus", "sm")} Claim credential</a>
          <button class="avatar" data-action="avatar" aria-haspopup="menu" aria-label="Account menu">${esc(initials())}</button>
          <div class="menu-pop" id="avatarMenu" role="menu">
            <div class="menu-id"><b>${esc(fullName())}</b><small>${esc(S.user.email)}</small></div>
            <a href="#profile" role="menuitem">${I("user", "sm")} My profile</a>
            <a href="#settings" role="menuitem">${I("gear", "sm")} Settings</a>
            <a href="#applications" role="menuitem">${I("clock", "sm")} Application center</a>
            <a href="#p" role="menuitem">${I("ext", "sm")} Public profile</a>
            <button data-action="support" role="menuitem">${I("headset", "sm")} Support</button>
            <div class="sep"></div>
            <button data-action="logout" role="menuitem">${I("logout", "sm")} Sign out</button>
          </div></div>
      </header>
      ${fab ? `<button class="fab" data-action="upload" aria-label="Upload a credential">${I("plus")}</button>` : ""}
      <main class="content" id="main"><div class="view">${inner}</div></main>
      <nav class="tabbar" aria-label="Main">${tab("dashboard", "Home", "grid")}${tab("credentials", "Wallet", "file")}${tab("claim", "Claim", "search")}${tab("career-profile", "Career", "fileUser")}${tab("settings", "Account", "user")}</nav>
    </div>`;
  }
  const AUTH_ART = {
    login: ["idcheck", "Your verified credentials, in one secure place.", "Access degrees, results and certificates issued through Akowe, and share verifiable proof with employers and institutions."],
    signup: ["hero", "Create your credential wallet.", "Claim records from the Akowe academic directory, request WAEC results, and keep every certificate verifiable."],
    otp: ["idcheck", "Confirm your email address.", "We use your email to secure your account and send updates about your requests."],
    forgot: ["lock", "Reset your password.", "Enter the email linked to your account and we will send you a secure reset link."],
    reset: ["lock", "Choose a new password.", "Use at least 8 characters, including a number and a symbol."],
  };
  const authPage = (inner, art = "login") => { const [ill, h, p] = AUTH_ART[art] || AUTH_ART.login; return `<main class="auth">
    <aside class="auth-art"><div class="inner">${ILLO[ill]()}<h2>${esc(h)}</h2><p>${esc(p)}</p>
      <ul class="assure"><li>${I("shieldCheck", "sm")} Issuer verified records</li><li>${I("lock", "sm")} NDPR compliant data handling</li><li>${I("share", "sm")} Controlled, expiring share links</li></ul></div></aside>
    <div class="auth-main"><div class="auth-inner view"><a href="#home"><img class="auth-logo" src="assets/logo.png" alt="Akowe Credenza"></a>${inner}</div></div></main>`; };
  const pw = (name, ph = "", ac = "current-password") => `<div class="pw"><input class="input" type="password" name="${name}" id="${name}" placeholder="${ph}" autocomplete="${ac}" required><button type="button" class="icon-btn" data-action="toggle-pw" aria-label="Show password">${I("eye")}</button></div>`;
  const fld = (label, inner, req = false, err = "") => `<div class="field"><label>${label}${req ? ' <span class="req">*</span>' : ""}</label>${inner}<div class="err" data-err="${err}"></div></div>`;
  const inp = (name, ph = "", v = "", type = "text", extra = "") => `<input class="input" type="${type}" name="${name}" id="${name}" placeholder="${esc(ph)}" value="${esc(v)}" ${extra}>`;
  const sel = (name, opts, v = "", ph = "Select Option", extra = "") => `<select class="input" name="${name}" id="${name}" ${extra}><option value="">${esc(ph)}</option>${opts.map((o) => { const [val, lab] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(val)}" ${String(v) === String(val) ? "selected" : ""}>${esc(lab)}</option>`; }).join("")}</select>`;
  const combo = (name, ph, v = "", src = "inst") => `<div class="combo" data-src="${src}">${I("search", "sm")}<input class="input" name="${name}" id="${name}" placeholder="${esc(ph)}" value="${esc(v)}" autocomplete="off" role="combobox" aria-expanded="false"><div class="combo-list" role="listbox"></div></div>`;
  const setErr = (form, name, msg) => { const e = form.querySelector(`[data-err="${name}"]`); if (e) e.textContent = msg || ""; const i = form.querySelector(`[name="${name}"]`); if (i) i.classList.toggle("invalid", !!msg); };
  const clearErrs = (form) => { $$("[data-err]", form).forEach((e) => (e.textContent = "")); $$(".invalid", form).forEach((e) => e.classList.remove("invalid")); };
  const formData = (f) => Object.fromEntries(new FormData(f).entries());
  const years = (from = 1980) => { const a = []; for (let y = new Date().getFullYear(); y >= from; y--) a.push(String(y)); return a; };

  /* ---------------- landing ---------------- */
  const FAQ = [
    ["What does Credenza cost?", "Creating a wallet and claiming credentials from the Akowe directory is free. WAEC result and certificate requests, and the Pro and Premium resume plans, are paid services with fees shown before checkout."],
    ["How can an employer confirm a credential is genuine?", "Akowe credentials are issued by the institution and anchored on a blockchain. A share link lets the recipient view the record and its verification status directly."],
    ["My institution is not in the directory. What can I do?", "You can join the Credential Database Program to help digitise your institution's graduation records. Our team will contact you about next steps."],
    ["Can I add my WAEC result?", "Yes. Request your result with your examination number, or ask us to retrieve the number for you. The verified result is added to your wallet."],
    ["Who can see my credentials?", "Only you, unless you create a share link or make your career profile public. Share links can expire and your profile can be made private at any time."],
  ];
  const TICKER = ["Covenant University", "University of Lagos", "University of Ibadan", "Ahmadu Bello University, Zaria", "Obafemi Awolowo University", "University of Nigeria, Nsukka", "Lagos State University", "Babcock University", "University of Benin", "Federal University of Technology, Akure", "Bayero University, Kano", "Pan-Atlantic University"].filter((n) => (window.CREDENZA_INSTITUTIONS || []).some((i) => i.toLowerCase().startsWith(n.toLowerCase().split(",")[0])));
  route("home", { title: "Home" }, () => `
    <div class="scroll-bar" id="scrollBar" aria-hidden="true"></div>
    <header class="x-nav" id="xnav"><div class="in"><a href="#home"><img src="assets/logo.png" alt="Akowe Credenza"></a>
      <nav aria-label="Website"><a href="#how" data-scroll>How it works</a><a href="#product" data-scroll>Product</a><a href="#features" data-scroll>Features</a><a href="#audiences" data-scroll>For institutions</a><a href="#faq" data-scroll>FAQ</a></nav>
      <div class="row" style="gap:8px">${S.session ? `<a class="btn" href="#dashboard">Go to dashboard</a>` : `<a class="btn ghost" href="#login">Sign in</a><a class="btn" href="#signup">Create account</a>`}</div></div></header>
    <section class="x-hero" id="hero">
      <div class="glow g1" aria-hidden="true"></div><div class="glow g2" aria-hidden="true"></div><div class="grid-bg" aria-hidden="true"></div>
      <div class="in">
        <div class="hero-copy"><span class="pill-tag"><span class="live-dot"></span>Now with WAEC result verification</span>
          <h1><span class="ln"><span>Your academic</span></span> <span class="ln"><span>credentials,</span></span> <span class="ln"><span><span class="accent">verified</span> and always</span></span> <span class="ln"><span>within reach.</span></span></h1>
          <p class="lead">Credenza lets students and graduates store, access and share verified degrees, WAEC results and certificates. Employers and institutions confirm authenticity in seconds.</p>
          <div class="cta"><a class="btn lg shine" href="#${S.session ? "dashboard" : "signup"}">Create your wallet ${I("arrowR", "sm")}</a><a class="btn lg ghost" href="#how" data-scroll>${I("info", "sm")} How it works</a></div>
          <ul class="proof"><li>${I("shieldCheck", "sm")} Issuer verified</li><li>${I("lock", "sm")} NDPR compliant</li><li>${I("share", "sm")} Secure sharing</li></ul></div>
        <div class="hero-art" id="heroArt">
          <div class="layer" data-depth="10">${ILLO.hero()}</div>
          <div class="note-pos n1 layer" data-depth="26"><div class="float-note"><span class="ok">${I("check", "sm")}</span><div><b>Credential verified</b><small>Covenant University · BSc</small></div></div></div>
          <div class="note-pos n2 layer" data-depth="18"><div class="float-note"><span class="ok blue">${I("share", "sm")}</span><div><b>Share link opened</b><small>Recruiter viewed your degree</small></div></div></div>
          <div class="note-pos n3 layer" data-depth="32"><div class="float-note"><span class="ok gold">${I("award", "sm")}</span><div><b>WAEC result added</b><small>9 subjects · verified</small></div></div></div>
        </div>
      </div>
      <a class="scroll-cue" href="#how" data-scroll aria-label="Scroll to how it works"><span></span></a>
    </section>
    <section class="ticker" aria-label="Examples of institutions available in directory search"><div class="in"><span class="tk-label">Search across institutions such as</span></div>
      <div class="tk-wrap"><div class="tk-track">${[...TICKER, ...TICKER].map((t) => `<span>${I("school", "sm")}${esc(t)}</span>`).join("")}</div></div></section>
    <section class="facts"><div class="in">
      <div class="reveal"><b><span data-count="${(window.CREDENZA_INSTITUTIONS || []).length}">0</span>+</b><span>Institutions available in directory search</span></div>
      <div class="reveal"><b><span data-count="3">0</span></b><span>Credential types: degrees, WAEC results, certificates</span></div>
      <div class="reveal"><b>1 click</b><span>Verification for recipients</span></div>
      <div class="reveal"><b>NDPR</b><span>Data protection standard</span></div></div></section>
    <section class="x-sec" id="how"><div class="in"><div class="x-head reveal"><span class="eyebrow">How it works</span><h2>Three steps to a verified credential wallet</h2><p>From sign up to sharing verifiable proof, the whole process takes a few minutes.</p></div>
      <div class="steps-wrap"><svg class="steps-line" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 10 H1000"/></svg>
      <div class="steps">
        <div class="step reveal">${ILLO.idcheck()}<h3>Create and verify your account</h3><p>Sign up with your email, confirm it, and verify your identity once with your NIN.</p></div>
        <div class="step reveal">${ILLO.search()}<h3>Claim your records</h3><p>Search the Akowe academic directory using the name on your certificate and claim matching records.</p></div>
        <div class="step reveal">${ILLO.trophy()}<h3>Share verifiable proof</h3><p>Send a secure link to an employer or institution. They can confirm authenticity instantly.</p></div>
      </div></div></div></section>
    <section class="x-sec alt" id="product"><div class="in product">
      <div class="x-head reveal" style="margin:0"><span class="eyebrow">Product</span><h2>A clear view of everything you've earned</h2><p>Your dashboard brings degrees, results and certificates together, with status at a glance and the next step always visible.</p>
        <ul class="ticks"><li>${I("check", "sm")} Folders for degrees, transcripts and certifications</li><li>${I("check", "sm")} Verification status on every record</li><li>${I("check", "sm")} WAEC requests tracked from payment to completion</li></ul>
        <a class="btn" href="#${S.session ? "dashboard" : "signup"}" style="justify-self:start;margin-top:8px">Explore the wallet ${I("arrowR", "sm")}</a></div>
      <div class="mock reveal" id="mock" aria-label="Preview of the Credenza dashboard" role="img">
        <div class="mock-bar"><i></i><i></i><i></i><span>credenza.akowe.app/dashboard</span></div>
        <div class="mock-body"><div class="mock-side"><b></b><span class="on"></span><span></span><span></span><span></span><span></span></div>
          <div class="mock-main"><div class="mock-h"><div><b>Good morning, Ada</b><small>Manage, claim and verify your credentials</small></div><span class="mock-btn">Claim credential</span></div>
            <div class="mock-stats"><div><small>Akowe credentials</small><b data-count="4">0</b></div><div><small>External</small><b data-count="2">0</b></div><div><small>Verified</small><b data-count="6">0</b></div></div>
            <div class="mock-list">${[["BSc Industrial Mathematics", "Covenant University"], ["WAEC SSCE Result 2014", "WAEC"], ["Business Analytics Nanodegree", "Udacity"]].map(([t, i], k) => `<div style="--d:${k}"><span class="mf">${I("file", "sm")}</span><span><b>${t}</b><small>${i}</small></span><em>Verified</em></div>`).join("")}</div></div></div></div>
    </div></section>
    <section class="x-sec" id="features"><div class="in"><div class="x-head reveal"><span class="eyebrow">Features</span><h2>Everything you need to manage your credentials</h2><p>Designed for students, graduates and professionals who need reliable access to their records.</p></div>
      <div class="bento">
        <div class="tile t1 reveal"><span class="ti">${I("file")}</span><h3>Credential wallet</h3><p>Keep degrees, transcripts, nanodegrees and WAEC results organised in folders you control.</p>
          <div class="mini-wallet"><div><span class="dot"></span>BSc Industrial Mathematics <span class="badge green">Verified</span></div><div><span class="dot"></span>WAEC SSCE Result <span class="badge green">Verified</span></div><div><span class="dot"></span>Business Analytics Nanodegree <span class="badge">Uploaded</span></div></div></div>
        <div class="tile reveal"><span class="ti">${I("share")}</span><h3>Secure sharing</h3><p>Expiring share links replace email attachments and reduce the risk of forged documents.</p></div>
        <div class="tile reveal"><span class="ti">${I("award")}</span><h3>WAEC services</h3><p>Request verified results or certificates and follow each application's status.</p></div>
        <div class="tile reveal"><span class="ti">${I("scroll")}</span><h3>Resume builder</h3><p>Generate a professional resume from your career profile, with optional AI writing assistance.</p></div>
        <div class="tile reveal"><span class="ti">${I("fileUser")}</span><h3>Public career profile</h3><p>Share a professional profile that lists your verified credentials alongside your experience.</p></div>
      </div></div></section>
    <section class="x-sec verify-sec"><div class="in verify">
      <div class="vdemo reveal" aria-label="Animation: a recipient verifies a shared credential" role="img">
        <div class="vd-url">${I("lock", "sm")}<span class="typed" data-text="credenza.akowe.app/share/7Kq2xd"></span></div>
        <div class="vd-card"><div class="vd-top"><span class="mf">${I("grad", "sm")}</span><div><b>Bachelor of Science</b><small>Industrial Mathematics · Covenant University</small></div></div>
          <div class="vd-rows"><span><small>Holder</small>Ifedubem Ezike</span><span><small>Class</small>Second Class Upper</span><span><small>Issued</small>July 2019</span></div>
          <div class="vd-check"><span class="spin"></span><span class="txt">Checking issuer record</span></div>
          <div class="vd-ok">${I("shieldCheck", "sm")} Verified by Akowe · issuer signature valid</div></div></div>
      <div class="x-head reveal" style="margin:0"><span class="eyebrow">Verification</span><h2>Proof that speaks for itself</h2><p>Recipients open your link and see the record together with its verification status, checked against the issuing institution. No accounts, no attachments, no waiting.</p>
        <ul class="ticks"><li>${I("check", "sm")} Links can expire or be revoked</li><li>${I("check", "sm")} Every view checks the issuer record</li><li>${I("check", "sm")} Works on any device</li></ul></div>
    </div></section>
    <section class="x-sec alt" id="audiences"><div class="in"><div class="aud-grid">
      <div class="aud reveal"><span class="aud-ic">${I("grad")}</span><span class="eyebrow">For graduates and job seekers</span><h3>Own your academic history</h3><ul><li>${I("check", "sm")} Permanent access to verified records</li><li>${I("check", "sm")} Apply with credentials employers can trust</li><li>${I("check", "sm")} Build a resume from your real records</li></ul></div>
      <div class="aud reveal"><span class="aud-ic">${I("brief")}</span><span class="eyebrow">For institutions and employers</span><h3>Verify qualifications instantly</h3><ul><li>${I("check", "sm")} Tamper proof, blockchain backed records</li><li>${I("check", "sm")} Real time applicant verification</li><li>${I("check", "sm")} Reduced exposure to certificate fraud</li></ul></div>
    </div></div></section>
    <section class="x-sec" id="faq"><div class="in faq-wrap"><div class="x-head reveal"><span class="eyebrow">FAQ</span><h2>Frequently asked questions</h2><p>Can't find what you need? Contact support from your dashboard.</p></div>
      <div class="faq reveal">${FAQ.map(([q, a], i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("")}</div></div></section>
    <section class="cta-big"><div class="cta-shapes" aria-hidden="true"><i></i><i></i><i></i></div><div class="in reveal"><div><span class="eyebrow light">Get started</span><h2>Secure your credentials today.</h2><p>Create a free Credenza wallet and claim your verified records from the Akowe directory.</p></div><div class="row"><a class="btn lg white" href="#${S.session ? "dashboard" : "signup"}">Create your wallet ${I("arrowR", "sm")}</a><a class="btn lg outline-light" href="#login">Sign in</a></div></div></section>
    <footer class="x-foot"><div class="in"><div><img src="assets/logo.png" alt="Akowe Credenza"><p>Part of the Akowe platform. Credenza adheres to NDPR standards for data security and privacy.</p></div>
      <div><b>Product</b><nav><a href="#signup">Create account</a><a href="#login">Sign in</a><a href="#waec-certificate">WAEC certificate request</a><a href="#gitex">GITEX Nigeria</a></nav></div>
      <div><b>Legal</b><nav><a href="#terms">Terms and conditions</a><a href="#privacy">Privacy policy</a><a href="mailto:dpo@akowe.app">dpo@akowe.app</a></nav></div></div>
      <div class="copy"><span>© ${new Date().getFullYear()} Credenza. All rights reserved.</span><span>An Akowe product</span></div></footer>`);
  let landingCleanup = null;
  routes["home"].after = () => {
    if (landingCleanup) landingCleanup();
    let reduce = false; try { reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
    const countIn = (el) => { const to = +el.dataset.count; if (reduce) { el.textContent = to; return; } const t0 = performance.now(); const st = (t) => { const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); };
    const typeIn = (el) => { const txt = el.dataset.text; if (reduce) { el.textContent = txt; return; } let i = 0; el.textContent = ""; const iv = setInterval(() => { el.textContent = txt.slice(0, ++i); if (i >= txt.length) clearInterval(iv); }, 45); };
    const timers = [];
    const playDemo = (vd) => { timers.forEach(clearTimeout); vd.dataset.state = "typing"; typeIn(vd.querySelector(".typed")); if (reduce) { vd.dataset.state = "ok"; return; } timers.push(setTimeout(() => (vd.dataset.state = "checking"), 1700), setTimeout(() => (vd.dataset.state = "ok"), 3500)); };
    const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const t = e.target; t.classList.add("in-view"); io.unobserve(t);
      $$("[data-count]", t).forEach(countIn);
      if (t.matches(".vdemo")) playDemo(t);
    }), { threshold: .18 }) : null;
    $$(".reveal, .steps-wrap, .mock").forEach((el) => (io ? io.observe(el) : el.classList.add("in-view")));
    if (!io) $$("[data-count]").forEach((el) => (el.textContent = el.dataset.count));
    /* header + progress */
    const bar = $("#scrollBar"), nav = $("#xnav");
    const onScroll = () => { const h = document.documentElement; const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); if (bar) bar.style.transform = `scaleX(${p})`; nav?.classList.toggle("tight", h.scrollTop > 20); };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    /* parallax on the hero art */
    const art = $("#heroArt"); let raf = 0;
    const onMove = (e) => { if (reduce || !art || raf) return; raf = requestAnimationFrame(() => { raf = 0; const r = art.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; $$(".layer", art).forEach((l) => { const d = +l.dataset.depth; l.style.transform = `translate3d(${(-x * d).toFixed(1)}px, ${(-y * d).toFixed(1)}px, 0)`; }); }); };
    addEventListener("pointermove", onMove);
    /* verification demo replays every 9 seconds while visible */
    const vd = $(".vdemo"); let loop = null;
    if (vd && !reduce) loop = setInterval(() => { if (vd.classList.contains("in-view")) playDemo(vd); }, 9000);
    if (!io && vd) vd.dataset.state = "ok";
    /* spotlight on feature tiles */
    const onTile = (e) => { const t = e.target.closest(".tile"); if (!t) return; const r = t.getBoundingClientRect(); t.style.setProperty("--mx", e.clientX - r.left + "px"); t.style.setProperty("--my", e.clientY - r.top + "px"); };
    $("#features")?.addEventListener("pointermove", onTile);
    landingCleanup = () => { removeEventListener("scroll", onScroll); removeEventListener("pointermove", onMove); clearInterval(loop); timers.forEach(clearTimeout); landingCleanup = null; };
  };


  /* ---------------- auth ---------------- */
  route("login", { title: "Sign in", guest: true }, () => authPage(`
    <form class="card" data-form="login" novalidate><h1>Sign in</h1>
      <div class="demo-tip">${S.user.email === "demo@credenza.app" ? `Demo account: <b>demo@credenza.app</b> with password <b>Credenza123!</b>` : `Sign in as <b>${esc(S.user.email)}</b> with the password you created.`}</div>
      ${fld("Email", inp("email", "e.g Email", "", "email", 'autocomplete="email" required'), true, "email")}
      ${fld("Password", pw("password", "*************"), true, "password")}
      <div class="err" data-err="form"></div>
      <button class="btn block lg" type="submit">Sign in</button></form>
    <div class="foot"><a href="#forgot-password">Forgot your password?</a><span>Don't have an account? <a href="#signup">Sign up</a></span></div>`));

  route("signup", { title: "Sign up", guest: true }, () => authPage(`
    <form class="card" data-form="signup" novalidate><h1>Create account</h1><p class="hint" style="margin-top:-8px">Free to create. No payment details required.</p>
      ${fld("First Name", inp("firstName", "e.g. John", "", "text", 'autocomplete="given-name"'), true, "firstName")}
      ${fld("Middle Name", inp("middleName", "", "", "text", 'autocomplete="additional-name"'))}
      ${fld("Last Name", inp("lastName", "e.g. Doe", "", "text", 'autocomplete="family-name"'), true, "lastName")}
      ${fld("Country", combo("country", "Search country...", "", "country"), true, "country")}
      ${fld("Email", inp("email", "e.g Email", "", "email", 'autocomplete="email"'), true, "email")}
      ${fld("Password", pw("password", "", "new-password"), true, "password")}
      ${fld("Confirm Password", pw("confirm", "", "new-password"), true, "confirm")}
      <label class="check"><input type="checkbox" name="agree" data-enable="#signupBtn"> <span>I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a></span></label>
      <button class="btn block lg" id="signupBtn" type="submit" disabled>Create account</button></form>
    <div class="foot"><span>Already have an account? <a href="#login">Sign in</a></span></div>`, "signup"));

  route("verify-otp", { title: "Verify email" }, () => {
    const em = S.pendingSignup?.email || S.user.email;
    return authPage(`<form class="card" data-form="otp" novalidate><h1>Verify your email</h1>
      <p class="hint" style="font-size:15px">Enter the 6 digit code we sent to <b>${esc(em)}</b>.</p>
      <div class="demo-tip">Demo code: <b>123456</b></div>
      <div class="otp">${[0, 1, 2, 3, 4, 5].map((i) => `<input inputmode="numeric" maxlength="1" aria-label="Digit ${i + 1}" name="d${i}" autocomplete="one-time-code">`).join("")}</div>
      <div class="err" data-err="otp" style="text-align:center"></div>
      <button class="btn block" type="submit">Verify</button>
      <p class="hint" style="text-align:center">Didn't get a code? <button type="button" class="btn link" data-action="resend">Resend</button></p></form>`, "otp");
  });

  route("forgot-password", { title: "Forgot password" }, () => authPage(`
    <form class="card" data-form="forgot" novalidate><h1>Forgot Password</h1><p class="hint" style="font-size:15px">Enter your email and we'll send you a link to reset your password.</p>
      ${fld("Email", inp("email", "e.g Email", "", "email", 'autocomplete="email"'), true, "email")}
      <button class="btn block" type="submit">Send Reset Link</button></form>
    <div class="foot"><a href="#login">Back to login</a></div>`, "forgot"));

  route("reset-password", { title: "Reset password" }, () => authPage(`
    <form class="card" data-form="reset" novalidate><h1>Reset Password</h1>
      ${fld("New Password", pw("password", "Enter your new password", "new-password"), false, "password")}
      ${fld("Confirm New Password", pw("confirm", "Confirm your new password", "new-password"), false, "confirm")}
      <p class="hint">At least 8 characters with a number and a symbol.</p>
      <button class="btn block" type="submit">Reset Password</button></form>`, "reset"));

  const legal = (h, intro, secs) => `<div class="pub-top"><a href="#home"><img src="assets/logo.png" alt="Akowe Credenza" style="width:120px"></a><a class="btn ghost sm" href="#home">Home</a></div>
    <article class="legal"><h1>${h}</h1><p class="hint">Sample text for this demo build. The live app shows Akowe's official policy.</p><p>${intro}</p>${secs.map(([t, b]) => `<h2>${t}</h2><p>${b}</p>`).join("")}</article>`;
  route("terms", { title: "Terms" }, () => legal("Terms and Conditions", "These terms explain how you may use Credenza, the credential wallet provided by Akowe.", [
    ["Your account", "Keep your sign in details private. You are responsible for activity on your account and for the accuracy of the information you add."],
    ["Credentials", "Credentials issued through Akowe remain verifiable records from the issuing institution. You may store, organise and share them, but you may not alter them."],
    ["Paid services", "WAEC requests and resume plans are paid through Paystack. Fees cover processing and are shown before you pay."],
    ["Acceptable use", "Do not upload documents that are not yours, attempt to impersonate others, or interfere with the service."],
    ["Changes", "We may update these terms. We will tell you about material changes through the app or by email."],
  ]));
  route("privacy", { title: "Privacy" }, () => legal("Privacy Policy", "This policy describes the personal data Credenza handles and why.", [
    ["What we collect", "Your name, contact details, the credentials you store or claim, and, when you choose to verify, your NIN result from the National Identity Database."],
    ["How we use it", "To keep your wallet working, to match you with records in the academic directory, to verify your identity and to process requests you make."],
    ["Sharing", "Credentials are shared only when you create a share link or make your career profile public."],
    ["Your rights", "Under the NDPR you can access, correct or delete your data. Contact the data protection officer at dpo@akowe.app."],
  ]));

  /* ---------------- dashboard ---------------- */
  const akowe = () => S.credentials.filter((c) => c.provider === "akowe");
  const external = () => S.credentials.filter((c) => c.provider !== "akowe");
  const activeApps = () => S.applications.filter((a) => a.status !== "COMPLETED");
  const strength = () => { const checks = [[S.user.ninVerified, "Verify your NIN to confirm your identity.", "claim", "Verify identity"], [S.credentials.some((c) => c.provider === "akowe"), "Claim a credential from the Akowe directory.", "claim", "Claim credential"], [completeness(S.career) >= 80, "Complete your career profile so recipients see the full picture.", "career-edit", "Complete profile"], [S.credentials.some((c) => c.provider === "waec" && c.status === "VERIFIED"), "Add a verified WAEC result to your wallet.", "waec", "Request result"]]; const done = checks.filter((c) => c[0]).length; const next = checks.find((c) => !c[0]) || [true, "", "dashboard", ""]; return { pct: Math.round((done / checks.length) * 100), tip: next[1], go: next[2], cta: next[3] }; };
  const level = () => { const xp = S.credentials.filter((c) => c.status === "VERIFIED").length * 20 + S.credentials.length * 10 + Math.round(completeness(S.career) / 2) + (S.user.ninVerified ? 15 : 0); const lvl = 1 + Math.floor(xp / 100); const pct = xp % 100; const tip = !S.user.ninVerified ? "Verify your NIN to level up." : completeness(S.career) < 100 ? "Finish your career profile for bonus XP." : "Share a credential to show it off."; return { lvl, pct, tip }; };
  route("dashboard", { auth: true, title: "Dashboard" }, () => {
    const recent = [...S.credentials].sort((a, b) => (b.addedAt || "").localeCompare(a.addedAt || "")).slice(0, 4);
    const apps = activeApps();
    return shell("dashboard", `<div class="page">
      <div class="ph"><div><h1>${greet()}, ${esc(S.user.firstName)}</h1><p>Manage, claim and verify your credentials in one place.</p></div><div class="row"><a class="btn ghost" href="#credentials">View wallet</a><a class="btn" href="#claim">${I("checkCircle", "sm")} Claim credential</a></div></div>
      ${(() => { const st = strength(); return st.pct < 100 ? `<div class="card strength"><div><b>Profile strength: ${st.pct}%</b><p class="hint">${esc(st.tip)}</p></div><div class="meter" role="progressbar" aria-valuenow="${st.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${st.pct}%"></i></div><a class="btn sm ghost" href="#${st.go}">${esc(st.cta)}</a></div>` : ""; })()}
      <div class="stats">
        <button class="stat" data-go="credentials"><div class="ic">${I("file")}</div><div><small>Akowe credentials</small><b data-count="${akowe().length}">${akowe().length}</b></div></button>
        <button class="stat" data-go="credentials" data-tab="external"><div class="ic violet">${I("file")}</div><div><small>External credentials</small><b data-count="${external().length}">${external().length}</b></div></button>
        <button class="stat" data-go="credentials" data-tab="external"><div class="ic green">${I("checkCircle")}</div><div><small>Verified external</small><b data-count="${external().filter((c) => c.status === "VERIFIED").length}">${external().filter((c) => c.status === "VERIFIED").length}</b></div></button>
      </div>
      ${apps.map((a) => `<div class="card progress-card"><div class="ic">${I("clock")}</div><div style="flex:1"><b>${esc(a.title)}</b><p class="hint">${esc(statusText(a))}</p></div><a class="btn sm ghost" href="#applications">View progress</a></div>`).join("")}
      <div class="actions3">
        <div class="card action"><div class="hd"><img src="assets/waec.webp" alt=""><h3>Request WAEC/GCE Result</h3></div><p>Add your WAEC/GCE Result to Credenza today and keep your results safe, verified, and always accessible in one digital slip.</p><a class="btn sm" href="#waec">Request WAEC/GCE Result</a></div>
        <div class="card action"><div class="hd"><img src="assets/waec.webp" alt="" style="opacity:.6"><h3>Awaiting Results</h3></div><p>Get your WAEC/GCE Results automatically retrieved and verified once they are officially released.</p><div class="row"><button class="btn sm ghost" disabled>Subscribe Now</button><span class="badge teal">COMING SOON</span></div></div>
        <div class="card action"><div class="hd"><img src="assets/waec.webp" alt=""><h3>Request WAEC Certificate</h3></div><p>Request your WAEC/GCE Certificate and keep your Certificates safe, digital, and instantly shareable.</p><a class="btn sm" href="#waec-request-cert">Request WAEC/GCE Certificate</a></div>
      </div>
      <div class="card"><div class="card-h"><h2>Recent credentials</h2><span class="badge">${S.credentials.length} items</span></div>
        <div class="card-b list">${recent.length ? recent.map(credRow).join("") : `<div class="empty-state">${ILLO.empty("cards")}<b>No credentials yet</b><p>Claim your first credential from the Akowe directory.</p><a class="btn" href="#claim">Claim Credential</a></div>`}
        ${S.credentials.length ? `<a class="btn ghost" href="#credentials" style="justify-self:center">View All Credentials</a>` : ""}</div></div>
    </div>`);
  });
  const credRow = (c) => `<button class="cred-row" data-go="cert-${c.id}"><div class="file-ic">${I("file")}</div><div><b>${esc(c.name)}</b><div class="meta"><span class="badge">${esc(c.provider)}</span><span>${esc(c.institution || "")}</span>${statusBadge(c.status)}</div></div><span class="chev">${I("right")}</span></button>`;
  const statusBadge = (s) => s === "VERIFIED" ? `<span class="badge soft-green">Verified</span>` : s === "PENDING" ? `<span class="badge amber">Pending</span>` : `<span class="badge red">${esc(s)}</span>`;

  /* ---------------- credentials ---------------- */
  route("credentials", { auth: true, title: "Credentials" }, () => {
    const tab = T.credTab;
    const list = tab === "external" ? external() : tab === "akowe" ? S.credentials.filter((c) => !c.folderId) : [];
    const body = tab === "folders" ? foldersGrid() : credList(list, tab === "external" ? "No external credentials yet. Upload a document with the plus button." : "Every credential here is filed in a folder. Open My Folders to see them.");
    return shell("credentials", `<div class="page wide" style="gap:0">
      <div class="tabs" role="tablist">
        <button class="tab ${tab !== "folders" ? "active" : ""}" role="tab" data-action="cred-tab" data-tab="akowe" aria-selected="${tab !== "folders"}">Akowe Credentials</button>
        <button class="tab ${tab === "folders" ? "active" : ""}" role="tab" data-action="cred-tab" data-tab="folders" aria-selected="${tab === "folders"}">My Folders</button></div>
      <div class="cred-area"><div class="toolbar">
        ${tab === "folders" ? `<span class="hint">${S.folders.length} folders</span>` : `<div class="seg" role="group" aria-label="View"><button class="${T.credView === "list" ? "on" : ""}" data-action="cred-view" data-v="list" aria-label="List view">${I("list", "sm")}</button><button class="${T.credView === "grid" ? "on" : ""}" data-action="cred-view" data-v="grid" aria-label="Grid view">${I("tiles", "sm")}</button></div>`}
        <div class="row">${tab !== "folders" ? `<select class="input" style="min-height:40px;width:auto" data-action="cred-filter" aria-label="Filter"><option value="akowe" ${tab === "akowe" ? "selected" : ""}>Unfiled</option><option value="external" ${tab === "external" ? "selected" : ""}>External uploads</option></select>` : ""}
        <button class="btn" data-action="create-folder">${I("plus")} Create Folder</button></div></div>
        ${body}</div></div>`, { fab: true });
  });
  function credList(list, emptyMsg) {
    if (!list.length) return `<div class="card empty-state">${ILLO.empty("cards")}<b>Nothing here yet</b><p>${esc(emptyMsg)}</p></div>`;
    if (T.credView === "list") return `<div class="scroll"><table class="table"><thead><tr><th>Name</th><th class="hide-sm">Issuer</th><th>Issued</th><th>Status</th><th></th></tr></thead><tbody>${list.map((c) => `<tr class="click" data-go="cert-${c.id}"><td><b>${esc(c.name)}</b></td><td class="hide-sm">${esc(c.issuedBy)}</td><td style="white-space:nowrap">${fmtDate(c.issued)}</td><td>${statusBadge(c.status)}</td><td><button class="icon-btn" data-action="cred-menu" data-id="${c.id}" aria-label="Options for ${esc(c.name)}">${I("dots")}</button></td></tr>`).join("")}</tbody></table></div>`;
    return `<div class="cards">${list.map(credCard).join("")}</div>`;
  }
  const credCard = (c) => `<div class="ccard" data-go="cert-${c.id}" tabindex="0" role="link" aria-label="${esc(c.name)}">
    <span class="badge solid src" style="background:${c.provider === "akowe" ? "#22c55e" : c.provider === "waec" ? "#7c3aed" : "#0ea5e9"}">${I("file", "sm")}</span>
    <button class="icon-btn kebab" data-action="cred-menu" data-id="${c.id}" aria-label="Options for ${esc(c.name)}">${I("dots")}</button>
    <div class="thumb" style="margin-top:28px">${c.provider === "upload" && c.image ? `<img src="${esc(c.image)}" alt="" style="width:100%;height:100%;object-fit:cover">` : c.provider === "akowe" ? `<div class="mini-cert">${certPaper(c)}</div>` : c.provider === "waec" ? ILLO.slip() : ILLO.empty("cards")}</div>
    <b>${esc(c.name)}</b><div class="meta"><span class="badge">Issued:</span>${ordDate(c.issued)} ${statusBadge(c.status)}</div></div>`;
  function foldersGrid() {
    if (!S.folders.length) return `<div class="card empty-state">${ILLO.empty("folder")}<b>No folders yet</b><p>Create a folder to group related credentials.</p></div>`;
    return `<div class="cards">${S.folders.map((f) => { const n = S.credentials.filter((c) => c.folderId === f.id).length; return `<div class="fcard" data-go="folder-${f.id}" role="link" tabindex="0"><button class="icon-btn kebab" style="position:absolute;top:8px;right:8px" data-action="folder-menu" data-id="${f.id}" aria-label="Options for ${esc(f.name)}">${I("dots")}</button>
      <div class="fic" style="background:${esc(f.color)}1f;color:${esc(f.color)}">${I("folder", "lg")}</div><b>${esc(f.name)}</b><small>${esc(f.description || "")}</small><small>${n} item${n === 1 ? "" : "s"}</small></div>`; }).join("")}</div>`;
  }
  route("folder", { auth: true, param: true, title: "Folder" }, (id) => {
    const f = S.folders.find((x) => x.id === id);
    if (!f) return shell("credentials", notFoundCard("Folder not found", "credentials"));
    const list = S.credentials.filter((c) => c.folderId === id);
    return shell("credentials", `<div class="page wide"><div class="ph"><div class="row"><button class="back" data-action="cred-tab" data-tab="folders">${I("arrowL", "sm")} Back</button>
      <div class="row" style="gap:10px"><span style="color:${esc(f.color)}">${I("folder")}</span><div><h1 style="font-size:20px">${esc(f.name)}</h1><p class="hint" style="margin:0">${list.length} item${list.length === 1 ? "" : "s"}</p></div></div></div>
      <div class="row"><button class="btn ghost" data-action="rename-folder" data-id="${f.id}">${I("pencil", "sm")} Rename</button><button class="btn" data-action="upload" data-folder="${f.id}">${I("plus")} Upload to Folder</button></div></div>
      <div class="cred-area" style="border-radius:16px">${credList(list, "Move a credential here from its options menu, or upload a new one.")}</div></div>`, { fab: true });
  });

  /* ---------------- credential detail ---------------- */
  const certPaper = (c) => `<div class="cert-paper"><div class="inst">${esc(c.institution)}</div><div style="font-size:13px">This is to certify that</div><div class="who">${esc(c.holder || fullName())}</div><div style="font-size:13px">having satisfied the requirements was awarded</div><div class="deg">${esc(c.degree === "BSc" ? "Bachelor of Science" : c.degree || c.name)}</div><div style="font-size:14px">${esc(c.course)}${c.grade ? ", " + esc(c.grade) : ""}</div><div class="seal">VERIFIED</div></div>`;
  route("cert", { auth: true, param: true, title: "Credential" }, (id) => {
    const c = S.credentials.find((x) => x.id === id);
    if (!c) return shell("credentials", notFoundCard("Credential not found", "credentials"));
    const folder = S.folders.find((f) => f.id === c.folderId);
    const preview = c.provider === "waec" && c.waec ? waecSheet(c.waec) : c.provider === "akowe" ? certPaper(c) : c.image ? `<img src="${esc(c.image)}" alt="${esc(c.name)}" style="border-radius:12px;border:1px solid var(--line)">` : `<div class="card empty-state">${I("file", "lg")}<b>${esc(c.fileName || c.name)}</b><p>Uploaded document. Preview is available for images.</p></div>`;
    return shell("credentials", `<div class="page wide"><button class="back" data-action="back">${I("arrowL", "sm")} Go back</button>
      <div class="split">
        <div>${preview}</div>
        <div class="stack">
          <div class="card pad stack"><div class="row between"><h1 style="font-size:22px">${esc(c.name)}</h1>${statusBadge(c.status)}</div>
            ${c.provider === "akowe" ? `<span class="verified-pill">${I("shieldCheck")} Akowe Verified</span>` : c.provider === "waec" ? `<span class="verified-pill" style="color:var(--violet)">${I("award")} WAEC ${c.status === "VERIFIED" ? "Verified" : "pending verification"}</span>` : `<span class="hint">External upload${c.status === "PENDING" ? ", awaiting verification" : ""}</span>`}
            <div class="detail">${[["Full Name", c.holder || fullName()], ["Institution", c.institution], ["Degree", c.degree], ["Course", c.course], ["Grade", c.grade], ["Issued by", c.issuedBy], ["Issued date", fmtDate(c.issued, { day: "numeric", month: "long", year: "numeric" })], ["Folder", folder ? folder.name : "Not filed"]].filter((r) => r[1]).map(([k, v]) => `<div class="r"><span>${k}</span><b>${esc(v)}</b></div>`).join("")}</div></div>
          <div class="card pad stack"><b>Actions</b>
            <button class="btn" data-action="share" data-id="${c.id}">${I("share", "sm")} Share credential</button>
            <div class="grid-2"><button class="btn ghost" data-action="move" data-id="${c.id}">${I("folder", "sm")} Move to folder</button><button class="btn ghost" data-action="download" data-id="${c.id}">${I("download", "sm")} Download</button></div>
            ${c.provider !== "akowe" && c.status !== "VERIFIED" ? `<button class="btn soft" data-action="request-verify" data-id="${c.id}">${I("shieldCheck", "sm")} Request verification</button>` : ""}
            <button class="btn ghost" style="color:var(--red)" data-action="delete-cred" data-id="${c.id}">${I("trash", "sm")} Remove from wallet</button></div>
        </div></div></div>`);
  });
  const notFoundCard = (t, back) => `<div class="card center-card">${ILLO.lost()}<h1 style="font-size:22px">${esc(t)}</h1><a class="btn" href="#${back}">Go back</a></div>`;

  /* ---------------- claim flow ---------------- */
  route("claim", { auth: true, title: "Claim" }, () => {
    const d = T.claim?.search || {};
    return shell("claim", `<div class="page narrow"><div class="claim-head"><span class="eyebrow">Akowe academic directory</span><h1>Claim your credentials</h1><p>We maintain a verified public directory of academic records. Enter your name exactly as it appears on your graduation certificate to locate and claim your credential.</p></div>
    <form class="card claim-card" data-form="claim" novalidate>
      ${fld("Has your name changed since you graduated?", sel("nameChanged", [["no", "No"], ["yes", "Yes"]], d.nameChanged || "", "Select Option", 'data-action="name-changed"'), true, "nameChanged")}
      <hr class="divider">
      <div class="section-label">Name as it appears on certificate</div>
      <div class="grid-3">${fld("First Name", inp("firstName", "e.g. John", d.firstName ?? S.user.firstName), true, "firstName")}${fld("Middle Name", inp("middleName", "e.g. Robert", d.middleName || ""))}${fld("Last Name", inp("lastName", "e.g. Doe", d.lastName ?? S.user.lastName), true, "lastName")}</div>
      <div id="nameChangeBox" ${d.nameChanged === "yes" ? "" : "hidden"} class="stack">
        <div class="section-label">Current name</div>
        <div class="grid-3">${fld("First Name", inp("curFirst", "", S.user.firstName), true, "curFirst")}${fld("Middle Name", inp("curMiddle", "", S.user.middleName))}${fld("Last Name", inp("curLast", "", S.user.lastName), true, "curLast")}</div>
        ${fld("Evidence of name change", `<input class="input" type="file" name="evidence" accept="image/*,.pdf">`, true, "evidence")}
        <p class="hint">A marriage certificate, sworn affidavit or newspaper publication. Our compliance team reviews it with your NIN.</p></div>
      <hr class="divider">
      <div class="section-label">Academic Details</div>
      <div class="grid-2">${fld("Year of Graduation", sel("graduationYear", years(1970), d.graduationYear || "", "e.g. 2021"))}${fld("Institution", combo("institution", "Search or enter Institution", d.institution || ""), true, "institution")}
        ${fld("Department", inp("department", "e.g. Computer Science", d.department || ""))}${fld("Course of Study", inp("course", "e.g. Software Engineering", d.course || ""))}</div>
      <p class="hint">Try the demo record: Ifedubem Ezike, Covenant University, 2019.</p>
      <button class="btn lg block" type="submit">${I("search", "sm")} Search and claim credential</button></form></div>`);
  });
  route("claim-results", { auth: true, title: "Search results" }, () => {
    const c = T.claim;
    if (!c) return shell("claim", notFoundCard("Start a search first", "claim"));
    if (c.loading) return shell("claim", `<div class="page narrow"><div class="loading"><span class="spinner dark"></span><span>Searching the Akowe directory</span></div></div>`);
    return shell("claim", `<div class="page narrow"><div class="row"><button class="icon-btn" data-go="claim" aria-label="Go back">${I("left")}</button><div><h1 style="font-size:24px">Search Results</h1><p class="hint">Matching credentials in the Akowe directory</p></div></div>
      <p class="eyebrow">${c.results.length} matching record${c.results.length === 1 ? "" : "s"} found</p>
      <div class="list">${c.results.map((r) => { const open = c.open === r.id; const claimed = S.credentials.some((x) => x.claimId === r.id); return `<div class="result ${open ? "open" : ""}">
        <button data-action="toggle-result" data-id="${r.id}" aria-expanded="${open}"><span class="rico">${I("grad", "sm")}</span><span style="flex:1"><b>${esc(r.name)}</b><span class="sub">${I("checkCircle", "sm")} ${esc(r.institution)}</span><span class="sub2">${esc(r.course)}</span></span>${claimed ? `<span class="badge soft-green">In wallet</span>` : ""}<span style="color:#94a3b8;transform:rotate(${open ? 180 : 0}deg)">${I("down")}</span></button>
        ${open ? `<div class="body"><div class="kv"><div>${I("school")}<p><span>University</span>${esc(r.institution)}</p></div><div>${I("award")}<p><span>Degree / Qualification</span>${esc(r.degree)}</p></div><div>${I("layers")}<p><span>Faculty / School</span>${esc(r.faculty)}</p></div><div>${I("book")}<p><span>Course of Study</span>${esc(r.course)}</p></div><div>${I("cal")}<p><span>Graduation Year</span>${esc(r.year)}</p></div><div>${I("award")}<p><span>Class of Degree</span>${esc(r.grade)}</p></div></div>
          ${claimed ? `<a class="btn pill block" href="#credentials">Already in your wallet</a>` : `<button class="btn lg block" data-action="claim-this" data-id="${r.id}">Claim credential</button>`}</div>` : ""}</div>`; }).join("")}</div>
      <p class="hint" style="text-align:center">Not you? <a href="#claim-not-found">I can't find my record</a></p></div>`);
  });
  route("claim-identity", { auth: true, title: "Identity check" }, () => shell("claim", `<div class="page narrow"><div class="loading">${I("fingerprint", "lg")}<span>Identity verification</span></div></div>`), );
  routes["claim-identity"].after = () => { if (!T.claim?.selected) { go("claim"); return; } identityModal(); };
  function identityModal() {
    const r = T.claim.selected, s = T.claim.search;
    modal(`${mHead("fingerprint", "Identity verification")}
      <div class="notice slate">Your identity will be verified against the <b>National Identity Database (NIMC)</b>. The name registered on your NIN must match the name on the credential (min. 70% match).</div>
      <div class="grid-2"><div class="info-tile"><span>NAME ON CREDENTIAL</span><b>${esc(r.name)}</b></div><div class="info-tile"><span>NAME ON SEARCH FORM</span><b>${esc([s.firstName, s.lastName].join(" "))}</b></div></div>
      <form data-form="nin" novalidate class="stack">${fld("National Identification Number (NIN)", inp("nin", "Enter 11 digit NIN", "", "text", 'inputmode="numeric" maxlength="11" data-enable-len="11" data-target="#ninBtn"'), true, "nin")}
      <p class="hint">Demo: any 11 digits pass.</p>
      <button class="btn pill lg block" id="ninBtn" type="submit" disabled>Proceed to Save</button></form>`, { onClose: () => { if (parse().name === "claim-identity") go("claim-results"); } });
  }
  route("claim-success", { auth: true, title: "Record located" }, () => {
    const r = T.claim?.selected;
    if (!r) return shell("claim", notFoundCard("Pick a record first", "claim"));
    const [fn, ...rest] = title(r.name).split(" ").reverse();
    const parts = title(r.name).split(" ");
    return shell("claim", `<div class="page narrow"><div class="card center-card" style="max-width:540px">${ILLO.trophy()}<h1>Record located</h1><span class="verified-pill" style="font-size:13px">${I("shieldCheck", "sm")} Identity Verified &amp; Approved</span>
      <div class="slip"><span class="tag">${I("checkCircle", "sm")} VERIFIED ACADEMIC SLIP</span>
        ${[["First Name", parts[1] || parts[0]], ["Last Name", parts[0]], ["University / Institution", r.institution], ["Degree", r.degree], ["Faculty", r.faculty], ["Course of Study", r.course], ["Graduation Year", r.year], ["Class Grade", r.grade]].map(([k, v]) => `<div class="r"><span>${k}</span><b>${esc(v)}</b></div>`).join("")}</div>
      <button class="btn lg block" data-action="save-claim">Save to wallet</button></div></div>`);
  });
  route("claim-not-found", { auth: true, title: "Not found" }, () => shell("claim", `<div class="page narrow"><div class="card center-card">${ILLO.search()}<h1>No matching record found</h1><p class="hint">We couldn't find a record matching those details in the public directory.</p>
    <div class="notice slate" style="text-align:left"><b>${I("info", "sm")} What does this mean?</b><span>Your institution may not have integrated its archived graduation lists yet. You can join the Credential Database Program to submit your records. Rewards and incentives are available for verified participants.</span></div>
    <a class="btn pill block" href="#claim-database-program">Participate in Program ${I("arrowR", "sm")}</a><a class="btn ghost pill block" href="#claim">${I("search", "sm")} Try Another Search</a></div></div>`));
  route("claim-database-program", { auth: true, title: "Database program" }, () => shell("claim", `<div class="page narrow"><div class="row"><button class="icon-btn" data-action="back" aria-label="Go back">${I("left")}</button><div><h1 style="font-size:24px">Credential Database Program</h1><p class="hint">Help digitize academic records and earn rewards</p></div></div>
    <form class="card claim-card" data-form="dbprog" novalidate><div class="notice teal">${I("info", "sm")} We partner with students and graduates to digitize historical graduation databases and yearbooks. Fill in your details below if you would like to participate and assist our data ingestion team.</div>
      ${fld("Do you have a physical or digital copy of your graduation yearbook?", sel("hasYearbook", [["physical", "Yes, a physical copy"], ["digital", "Yes, a digital copy"], ["no", "No"]]), true, "hasYearbook")}
      ${fld("Are you willing to assist us in digitizing your graduation yearbook?", sel("willing", [["yes", "Yes"], ["no", "No"]]), true, "willing")}
      ${fld("WhatsApp Number", inp("whatsapp", "Enter WhatsApp Number (with country code)", "", "tel", 'autocomplete="tel"'), true, "whatsapp")}
      <button class="btn pill lg block" type="submit">Submit Form ${I("arrowR", "sm")}</button></form></div>`));
  route("claim-name-change-success", { auth: true, title: "Request submitted" }, () => shell("claim", `<div class="page narrow"><div class="card center-card">${ILLO.idcheck()}<h1>Request submitted</h1><span class="badge teal">${I("clock", "sm")} Under Review</span><p class="hint">Your name change evidence and NIMC record details are successfully submitted. Our compliance team will review your application and reach out shortly.</p><a class="btn pill block" href="#credentials">Go to My Credentials ${I("arrowR", "sm")}</a></div></div>`));

  /* ---------------- WAEC ---------------- */
  const WAEC_TYPES = [["MAY/JUNE", "May/June (School Candidate)"], ["NOV/DEC", "Nov/Dec (Private Candidate)"]];
  route("waec", { auth: true, title: "WAEC result" }, () => {
    const w = T.waec || {};
    return shell("waec", `<div class="page narrow"><a class="back" href="#dashboard">${I("arrowL", "sm")} Back to Dashboard</a>
      <div class="ph"><div><h1 style="font-size:26px">Request WAEC/GCE Result</h1><p>Provide your WAEC/GCE examination details to request and save your results securely in your digital credential wallet</p></div></div>
      <form class="card pad stack" data-form="waec" novalidate><h2 style="font-size:18px">Please answer the following questions:</h2>
        ${fld("What year did you write WAEC/GCE?", sel("year", years(1990), w.year || "", "Select Year", 'data-action="waec-q"'), true, "year")}
        ${fld("Do you remember your WAEC/GCE Examination Number?", sel("remember", [["yes", "Yes"], ["no", "No"]], w.remember || "", "Select Yes or No", 'data-action="waec-q"'), true, "remember")}
        <div id="waecYes" class="stack" ${w.remember === "yes" ? "" : "hidden"}>
          <div class="grid-2">${fld("Examination Number", inp("examNumber", "10 digit number", w.examNumber || "", "text", 'inputmode="numeric" maxlength="10"'), true, "examNumber")}${fld("Examination Type", sel("examType", WAEC_TYPES, w.examType || "", "Select Type"), true, "examType")}</div>
          ${fld("Phone number for result alerts", inp("phone", "+234...", S.user.phone, "tel"), false)}</div>
        <div id="waecNo" class="stack" ${w.remember === "no" ? "" : "hidden"}>
          <div class="notice amber"><b>We can retrieve your examination number</b>Give us the details you registered with. Retrieval takes up to 72 hours and includes a phone OTP check.</div>
          <div class="grid-2">${fld("Surname at exam", inp("rSurname", "", S.user.lastName), true, "rSurname")}${fld("First name at exam", inp("rFirst", "", S.user.firstName), true, "rFirst")}${fld("Date of birth", inp("rDob", "", "", "date"), true, "rDob")}${fld("Examination Type", sel("rType", WAEC_TYPES, "", "Select Type"), true, "rType")}</div>
          ${fld("School or centre name", inp("rSchool", "e.g. Lagos Model College"), true, "rSchool")}</div>
        <div id="waecGo" ${w.remember ? "" : "hidden"}><button class="btn block lg" type="submit">Continue ${I("arrowR", "sm")}</button></div></form></div>`);
  });
  route("waec-payment", { auth: true, title: "Payment" }, () => {
    const w = T.waec;
    if (!w) return shell("waec", notFoundCard("Answer the WAEC questions first", "waec"));
    const retrieval = w.remember === "no";
    const price = retrieval ? 7500 : CREDENZA_PRICES.waecResult;
    return shell("waec", `<div class="page"><a class="back" href="#waec">${I("arrowL", "sm")} Back</a>
      <div class="ph"><div><h1 style="font-size:26px">${retrieval ? "Retrieve Examination Number" : "Request WAEC Result"}</h1><p>Request and save your WAEC results securely in your digital credential wallet</p></div></div>
      <div class="pay-grid"><div class="card pad stack"><h2 style="font-size:18px" class="row">${I("file", "sm")} Payment Required</h2>
        <div class="detail">${(retrieval ? [["Name", `${w.rFirst} ${w.rSurname}`], ["Date of birth", fmtDate(w.rDob)], ["Exam type", w.rType], ["Exam year", w.year], ["School or centre", w.rSchool]] : [["Exam number", w.examNumber], ["Exam type", w.examType], ["Exam year", w.year]]).map(([k, v]) => `<div class="r"><span>${k}</span><b>${esc(v)}</b></div>`).join("")}</div>
        <div class="price-row"><span>${retrieval ? "Exam number retrieval" : "Request WAEC Result"}</span><b>${naira(price)}</b></div>
        <button class="btn block lg" data-action="waec-pay">Pay ${naira(price)} to Request</button><p class="hint" style="text-align:center">You will be redirected to Paystack to complete your payment securely.</p></div>
      <div class="card pad stack" style="background:#f8fafc"><b class="row">${I("checkCircle", "sm")} What You'll Need</b><div class="notice teal"><b>Examination Details</b><span>Examination year, exam type (May/June or Nov/Dec) and examination number. We can help you find it.</span></div><div class="notice slate" style="background:var(--green-50);border-color:#bbf7d0;color:#166534"><b>Instant Results</b><span>Get your results immediately after payment confirmation.</span></div></div></div></div>`);
  });
  const waecSheet = (w) => `<div class="waec-sheet"><div class="top"><span>${new Date(w.at || Date.now()).toLocaleString("en-GB")}</span><span>WAECONLINE · RESULTS</span></div>
    <div class="brandbar"><img src="assets/waec.webp" alt="WAEC logo"><b>THE WEST AFRICAN EXAMINATIONS COUNCIL</b></div><h2>Results</h2><h3>Candidate's Information</h3>
    <div class="cand"><div class="photo">${I("user", "lg")}<br>Passport photo not available</div><table><tbody>
      <tr><td>Examination Number</td><td><b>${esc(w.examNumber)}</b></td></tr><tr><td>Candidate's Name</td><td><b>${esc((S.user.lastName + " " + S.user.firstName).toUpperCase())}</b></td></tr>
      <tr><td>Examination</td><td><b>${esc(w.examType)} ${esc(w.year)}</b></td></tr><tr><td>Centre</td><td><b>${esc(CREDENZA_WAEC_RESULT.centre)}</b></td></tr></tbody></table></div>
    <h3>Subject/Grade</h3><table><tbody>${CREDENZA_WAEC_RESULT.subjects.map(([s, g]) => `<tr><td style="width:auto">${s}</td><td style="text-align:right">${g}</td></tr>`).join("")}</tbody></table></div>`;
  route("waec-result", { auth: true, title: "WAEC result" }, () => {
    const c = S.credentials.filter((x) => x.provider === "waec" && x.waec).slice(-1)[0];
    if (!c) return shell("waec", `<div class="page narrow"><div class="card center-card">${ILLO.search()}<h1>Verification failed</h1><p class="hint">Unable to retrieve WAEC results. Please try again.</p><a class="btn" href="#waec">Try Again</a></div></div>`);
    return shell("waec", `<div class="page"><div class="row between"><a class="back" href="#waec">${I("arrowL", "sm")} Back to Verification</a><div class="row"><a class="btn ghost" href="#cert-${c.id}">Open in wallet</a><button class="btn" data-action="download" data-id="${c.id}">${I("print", "sm")} Click Here to Print</button></div></div>
      <div class="notice teal">${I("checkCircle", "sm")} Result verified and saved to your wallet as <b>${esc(c.name)}</b>.</div>${waecSheet(c.waec)}</div>`);
  });
  const certForm = (guest) => `<form class="card pad stack" data-form="certreq" data-guest="${guest ? 1 : 0}" novalidate>
      <div class="notice amber"><b>Important Notice:</b><span>Processing of WAEC/GCE Certificate requests typically takes up to 72 hours from the time of submission. Use the exact name used during your WAEC registration. You will receive a phone call from an authorised representative within the 72 hour window to confirm your identity and receive a One Time Password (OTP).</span></div>
      <h2 style="font-size:17px">Select Verification Method</h2>
      <div class="method" role="radiogroup"><button type="button" class="on" data-action="cert-method" data-v="without" role="radio" aria-checked="true"><b>I don't remember my Examination number.</b><small>${naira(CREDENZA_PRICES.waecCertificate + 2500)}</small></button><button type="button" data-action="cert-method" data-v="with" role="radio" aria-checked="false"><b>I remember my Examination number.</b><small>${naira(CREDENZA_PRICES.waecCertificate)}</small></button></div>
      <input type="hidden" name="method" value="without">
      <div id="certExam" class="grid-2" hidden>${fld("Examination Number", inp("examNumber", "10 digit number", "", "text", 'inputmode="numeric" maxlength="10"'), true, "examNumber")}</div>
      <div class="section-label">Examination</div>
      <div class="grid-2">${fld("Examination Year", sel("year", years(1990), "", "Select Year"), true, "year")}${fld("Examination Type", sel("examType", WAEC_TYPES, "", "Select Type"), true, "examType")}</div>
      <div class="section-label">Name used at WAEC registration</div>
      <div class="grid-3">${fld("First Name", inp("firstName", "", guest ? "" : S.user.firstName), true, "firstName")}${fld("Middle Name", inp("middleName", ""))}${fld("Last Name", inp("lastName", "", guest ? "" : S.user.lastName), true, "lastName")}</div>
      ${fld("Has your name changed since the exam?", sel("nameChanged", [["NO", "No"], ["YES", "Yes"]], "", "Select an option"), true, "nameChanged")}
      <div class="section-label">Personal details</div>
      <div class="grid-2">${fld("Gender", sel("gender", ["Female", "Male"], "", "Select gender"), true, "gender")}${fld("Date of Birth", inp("dob", "", "", "date"), true, "dob")}
        ${fld("Country", sel("country", ["Nigeria", "Ghana", "Sierra Leone", "Liberia", "The Gambia"], guest ? "" : "Nigeria", "Select country"), true, "country")}${fld("NIN", inp("nin", "11 digits", "", "text", 'inputmode="numeric" maxlength="11"'), true, "nin")}
        ${fld("Email Address", inp("email", "", guest ? "" : S.user.email, "email"), true, "email")}${fld("Phone Number", inp("phone", "", guest ? "" : S.user.phone, "tel"), true, "phone")}</div>
      ${fld("Residential Address", inp("address", "Street, city, state"), true, "address")}
      <label class="check"><input type="checkbox" name="terms" data-enable="#certBtn"><span><b class="req">*</b> I hereby acknowledge that I have provided accurate details and authorise Credenza to request my certificate from WAEC on my behalf.</span></label>
      <div class="row" style="justify-content:flex-end"><a class="btn ghost" href="#${guest ? "home" : "dashboard"}">Cancel</a><button class="btn" id="certBtn" type="submit" disabled>${guest ? "Submit Request" : "Continue to payment"}</button></div></form>`;
  route("waec-request-cert", { auth: true, title: "WAEC certificate" }, () => shell("waec", `<div class="page narrow"><a class="back" href="#dashboard">${I("arrowL", "sm")} Back</a><div class="ph"><h1 style="font-size:26px">Request WAEC/GCE Certificate</h1><span class="badge teal" id="certPrice">${naira(CREDENZA_PRICES.waecCertificate + 2500)}</span></div>${certForm(false)}</div>`));
  route("waec-cert-confirm", { title: "Confirm" }, () => {
    const r = T.certReq;
    const wrap = (html) => r && r.guest ? `<div class="pub-top"><a href="#home"><img src="assets/logo.png" alt="Akowe Credenza" style="width:120px"></a></div><div class="pub">${html}</div>` : S.session ? shell("waec", html) : authPage(html);
    if (!r) return wrap(notFoundCard("Fill in the certificate request first", S.session ? "waec-request-cert" : "waec-certificate"));
    return wrap(`<div class="page narrow"><a class="back" href="#${r.guest ? "waec-certificate" : "waec-request-cert"}">${I("arrowL", "sm")} Back</a><h1 style="font-size:26px">Payment Confirmation</h1>
      <div class="card pad stack" style="background:#f6fbfb"><b>Personal Details</b><div class="grid-2">${[["First name", r.firstName], ["Middle name", r.middleName || "N/A"], ["Last name", r.lastName], ["Email address", r.email], ["Mobile number", r.phone], ["Examination", `${r.examType} ${r.year}`], ["Exam number", r.examNumber || "To be retrieved"], ["Residential address", r.address]].map(([k, v]) => `<div class="info-tile"><span>${k}</span><b>${esc(v)}</b></div>`).join("")}</div></div>
      <div class="notice amber"><b>${I("info", "sm")} Important Information</b><span>Certificate requests take up to 72 hours. You will receive a phone call from an authorised representative to verify your identity and receive an OTP to complete the request.</span></div>
      <div class="price-row"><span>WAEC/GCE certificate request</span><b>${naira(r.price)}</b></div>
      <div class="grid-2"><a class="btn ghost lg" href="#${r.guest ? "waec-certificate" : "waec-request-cert"}">Cancel</a><button class="btn lg" data-action="cert-pay">Make Payment</button></div></div>`);
  });

  /* ---------------- applications ---------------- */
  const STEPS = ["Payment", "Submitted", "OTP check", "Completed"];
  const statusText = (a) => ({ PROCESSING: "Processing. Expect a call within 72 hours with an OTP.", OTP_SUBMITTED: "OTP received. Finalising with WAEC.", COMPLETED: "Completed and saved to your wallet." }[a.status] || a.status);
  route("applications", { auth: true, title: "Application center" }, () => shell("applications", `<div class="page"><div class="ph"><div><h1>Application Center</h1><p>Manage your active verification requests and OTP submissions.</p></div><button class="btn ghost" data-action="refresh-apps">${I("refresh", "sm")} Refresh List</button></div>
    ${S.applications.length ? `<div class="list">${S.applications.slice().reverse().map((a) => { const step = { PROCESSING: 1, OTP_SUBMITTED: 2, COMPLETED: 3 }[a.status]; return `<div class="card pad stack"><div class="row between"><div><b style="font-size:17px">${esc(a.title)}</b><p class="hint">Ref ${esc(a.ref)} · ${fmtDate(a.at)} · ${naira(a.amount)}</p></div>${a.status === "COMPLETED" ? `<span class="badge soft-green">Completed</span>` : a.status === "OTP_SUBMITTED" ? `<span class="badge teal">OTP submitted</span>` : `<span class="badge amber">Processing</span>`}</div>
      <div class="row" style="gap:6px">${STEPS.map((s, i) => `<span class="badge ${i <= step ? "solid" : ""}">${i < step ? I("check", "sm") : ""}${s}</span>`).join("")}</div><p class="hint">${esc(statusText(a))}</p>
      <div class="row">${a.status === "PROCESSING" ? `<button class="btn" data-action="app-otp" data-id="${a.id}">Enter OTP</button>` : ""}${a.status === "OTP_SUBMITTED" ? `<button class="btn soft" data-action="app-complete" data-id="${a.id}">Check status</button>` : ""}${a.credentialId ? `<a class="btn ghost" href="#cert-${a.credentialId}">View credential</a>` : ""}</div></div>`; }).join("")}</div>`
      : `<div class="card empty-state">${ILLO.empty("inbox")}<b>No active requests</b><p>You don't have any pending WAEC verifications at the moment.</p><a class="btn pill" href="#waec" style="padding:0 40px">Start New Verification</a></div>`}</div>`));

  /* ---------------- profile + settings + pricing ---------------- */
  route("profile", { auth: true, title: "My profile" }, () => shell("", `<div class="page"><div class="ph"><div><h1>My Profile</h1><p>Manage your account information and credentials</p></div></div>
    <div class="split" style="grid-template-columns:minmax(0,1fr) minmax(0,1.6fr)"><div class="card pad stack"><h2 style="font-size:18px" class="row">${I("user", "sm")} User Information</h2><div class="info-list">${infoItem("user", S.user.firstName, "First Name")}${infoItem("user", S.user.lastName, "Last Name", `<span class="badge green">Verified</span>`)}${infoItem("mail", S.user.email, "Email Address")}${infoItem("phone", S.user.phone, "Phone Number")}${infoItem("checkCircle", `<span class="badge">Active</span>`, "Account Status", "", true)}</div></div>
    <form class="card pad stack" data-form="profile" novalidate><h2 style="font-size:18px" class="row">${I("gear", "sm")} Profile Settings</h2><p class="hint">Update your names exactly as they should appear on your verified digital credentials</p>
      <div class="grid-2">${fld("First Name", inp("firstName", "", S.user.firstName), true, "firstName")}${fld("Last Name", inp("lastName", "", S.user.lastName), true, "lastName")}</div>${fld("Middle Name <span class='hint'>(Optional)</span>", inp("middleName", "Middle Name", S.user.middleName))}
      <button class="btn" type="submit" style="justify-self:start">Save Changes</button></form></div></div>`));
  const infoItem = (ic, v, label, right = "", raw = false, editKey = "") => `<div class="info-item"><span class="ic">${I(ic, "sm")}</span><div style="flex:1"><b>${raw ? v : esc(v)}${editKey ? `<button class="edit" data-action="inline-edit" data-key="${editKey}" aria-label="Edit ${label}">${I("pencil", "sm")}</button>` : ""}</b><small>${label}</small></div>${right}</div>`;
  route("settings", { auth: true, title: "Settings" }, () => {
    const plan = CREDENZA_PLANS.find((p) => p.id === S.plan.id);
    const lim = (v) => (v == null ? "∞" : v);
    return shell("settings", `<div class="page narrow"><div class="ph"><div><h1>Settings</h1><p>Manage your application preferences, billing, and security settings</p></div></div>
      <div class="card pad"><div class="row between" style="align-items:flex-start"><div class="stack" style="flex:1"><h2 style="font-size:22px" class="row">${I("user")} User Information</h2><div class="info-list" id="userInfo">
        ${infoItem("user", S.user.firstName, "First Name", "", false, "firstName")}${infoItem("user", S.user.lastName, "Last Name", "", false, "lastName")}${infoItem("mail", S.user.email, "Email Address")}${infoItem("phone", S.user.phone, "Phone Number", "", false, "phone")}${infoItem("checkCircle", `<span class="badge">Active</span>`, "Account Status", "", true)}</div></div>
        <div style="text-align:center;display:grid;gap:6px;justify-items:center"><span class="ic" style="width:40px;height:40px;border-radius:50%;background:#f1f5f9;display:grid;place-items:center">${I("idCard", "sm")}</span>${S.user.ninVerified ? `<span class="badge green">Verified</span>` : `<span class="badge amber">Not verified</span>`}<small class="hint">NIN Status</small></div></div></div>
      <div class="card"><div class="card-h" style="display:block"><h2 style="font-size:22px" class="row">${I("card", "sm")} Billing &amp; Subscription</h2><p class="hint">Manage your subscription plans and check your usage limits</p></div>
        <div class="card-b stack"><div class="row between"><div><b style="font-size:17px">${esc(plan.name)}</b><p style="color:var(--teal);font-size:13px;font-weight:600">Active subscription</p></div><div style="text-align:right"><small class="hint" style="letter-spacing:.06em">EXPIRES ON</small><b style="display:block">${fmtDate(S.plan.expires)}</b></div></div>
        <div class="usage"><div><span>AI SUGGESTIONS</span><b>${S.plan.aiUsed} <small>/ ${lim(plan.ai)}</small></b><small class="hint">suggestions used</small><div class="bar"><i style="width:${plan.ai ? Math.min(100, (S.plan.aiUsed / plan.ai) * 100) : 4}%"></i></div></div><div><span>PDF DOWNLOADS</span><b>${S.plan.downloadsUsed} <small>/ ${lim(plan.downloads)}</small></b><small class="hint">downloads used</small><div class="bar"><i style="width:${plan.downloads ? Math.min(100, (S.plan.downloadsUsed / plan.downloads) * 100) : 4}%"></i></div></div></div>
        <a class="btn" href="#pricing" style="justify-self:end">${plan.id === "premium" ? "Manage Plan" : "Upgrade Plan"}</a></div></div>
      <div class="card"><div class="card-h" style="display:block"><h2 style="font-size:22px" class="row">${I("bell", "sm")} Notifications</h2><p class="hint">Configure how you receive notifications</p></div>
        <div class="card-b stack">${[["emailNotifications", "Email Notifications", "Receive account and transaction alerts via email"], ["promoEmails", "Promotion Emails", "Receive emails about new features and updates"]].map(([k, t, d]) => `<div class="set-row"><div><b>${t}</b><small>${d}</small></div><label class="switch"><input type="checkbox" data-action="toggle-setting" data-key="${k}" ${S.user[k] ? "checked" : ""} aria-label="${t}"><span></span></label></div>`).join("")}</div></div>
      <div class="card"><div class="card-h" style="display:block"><h2 style="font-size:22px" class="row">${I("shield", "sm")} Security Settings</h2><p class="hint">Configure additional security measures for your account</p></div>
        <div class="card-b stack"><div class="set-row"><div><b>Change Password</b><small>Update your login password regularly to protect your profile</small></div><button class="btn ghost" data-action="change-password">Change Password</button></div>
        <div class="set-row"><div><b>Last Login Date &amp; Time</b><small style="font-weight:600;color:var(--ink-2)">${new Date(S.user.lastLogin).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })}</small></div></div></div></div>
      <div class="card"><div class="card-h" style="display:block"><h2 style="font-size:22px" class="row" >${I("trash", "sm")} Danger Zone</h2><p class="hint">Irreversible and destructive actions</p></div>
        <div class="card-b"><div class="set-row danger"><div><b>Delete Account</b><small>Permanently delete your wallet account, digital credentials, database submissions, and all other metadata.</small></div><button class="btn danger" data-action="delete-account">Delete Account</button></div></div></div></div>`);
  });
  route("pricing", { auth: true, title: "Plans" }, () => shell("", `<div class="page wide"><div class="claim-head"><span class="eyebrow">Resume service</span><h1>Subscription plans</h1><p>Subscribe to unlock AI resume content suggestions, professional resume building, and PDF downloads for your resumes.</p></div>
    <div class="plans">${CREDENZA_PLANS.map((p) => { const cur = S.plan.id === p.id; const lim = (v, u) => (v == null ? `Unlimited ${u}` : `${v} ${u}`); return `<div class="card plan ${p.id === "pro" ? "hot" : ""}"><div class="top">${p.id === "pro" ? `<span class="badge solid" style="justify-self:center">Recommended</span>` : ""}<h3>${p.name}</h3><p>${p.description}</p><div class="price ${p.price ? "" : "free"}">${p.price ? `${naira(p.price)}<small> /${p.days} days</small>` : "Free"}</div></div>
      <ul><li>${I("file")}<div><b>Resume Builder Service</b><span>Full access to create, edit, and format professional resumes</span></div></li><li>${I("sparkle")}<div><b>AI Resume Suggestions</b><span>${lim(p.ai, "AI content suggestions")}</span></div></li><li>${I("download")}<div><b>Resume PDF Downloads</b><span>${lim(p.downloads, "resume PDF downloads")}</span></div></li><li>${I("cal")}<div><b>Plan Validity</b><span>${p.price ? `Valid for ${p.days} days from purchase date` : "One time allowance, no expiry"}</span></div></li></ul>
      ${cur ? `<button class="btn soft" disabled>Current plan</button>` : p.price ? `<button class="btn" data-action="subscribe" data-id="${p.id}">Subscribe Now</button>` : `<button class="btn soft" disabled>Free allowance already claimed</button>`}</div>`; }).join("")}</div></div>`));

  /* ---------------- career profile ---------------- */
  const SECS = [["general", "General Information", "user"], ["educations", "Education", "grad"], ["work", "Work Experience", "brief"], ["volunteer", "Volunteer Experience", "heart"], ["skills", "Skills", "wrench"], ["projects", "Projects", "folderCode"], ["certifications", "Certifications", "award"], ["languages", "Languages", "globe"]];
  const FIELDS = {
    educations: [["institution", "Institution", 1], ["degree", "Degree"], ["field", "Field of Study"], ["start", "Start"], ["end", "End"], ["description", "Description", 0, "ta"]],
    work: [["company", "Company", 1], ["role", "Role"], ["location", "Location"], ["start", "Start"], ["end", "End (blank if current)"], ["description", "Description", 0, "ta"]],
    volunteer: [["organization", "Organization", 1], ["role", "Role"], ["start", "Start"], ["end", "End"], ["description", "Description", 0, "ta"]],
    skills: [["category", "Category", 1], ["skills", "Skills (comma separated)"]],
    projects: [["name", "Project name", 1], ["url", "Link"], ["description", "Description", 0, "ta"]],
    certifications: [["name", "Certification", 1], ["issuer", "Issuer"], ["date", "Year"]],
    languages: [["language", "Language", 1], ["proficiency", "Proficiency"]],
  };
  const completeness = (c) => { const g = c.general; let n = ["firstName", "lastName", "email", "phone", "title", "location", "summary"].filter((k) => g[k]).length / 7 * 30; n += ["educations", "work", "skills", "projects", "certifications", "languages", "volunteer"].filter((k) => c[k].length).length / 7 * 70; return Math.round(n); };
  route("career-profile", { auth: true, title: "Career profile" }, () => {
    const c = S.career, g = c.general, pct = completeness(c);
    return shell("career-profile", `<div class="page narrow"><div class="ph"><div><h1>Career Profile</h1><p>Manage your career data and public profile</p></div><a class="btn" href="#career-edit">${I("pencil", "sm")} Edit Profile</a></div>
      <div class="card pad row between"><div><h2 style="font-size:20px">${esc(g.firstName)} ${esc(g.lastName)}</h2><p class="hint" style="font-size:15px">${esc(g.title)}</p><p class="hint">${esc(g.email)} · ${esc(g.location)}</p></div><div style="text-align:center"><div class="ring" style="--p:${pct}" data-v="${pct}%"></div><small class="hint">Complete</small></div></div>
      <div class="card pad stack"><b style="font-size:16px">Profile Visibility &amp; Sharing</b><div class="row between"><span class="row">Public Profile ${c.isPublic ? `<span class="badge solid">Visible</span>` : `<span class="badge">Hidden</span>`}</span><label class="switch"><input type="checkbox" data-action="toggle-public" ${c.isPublic ? "checked" : ""} aria-label="Public profile"><span></span></label></div>
        <p class="hint">${c.isPublic ? "Anyone with your profile link can view your career data." : "Your profile is private. Turn it on to share a link."}</p>
        <div class="row"><button class="btn ghost" data-action="copy-profile">${I("copy", "sm")} Copy Profile Link</button><a class="btn ghost" href="#p">${I("ext", "sm")} View Public Profile</a></div></div>
      <div class="card pad stack"><b style="font-size:16px">Profile Sections</b><div class="sections">${SECS.map(([k, t, ic]) => { const n = k === "general" ? null : c[k].length; return `<button class="sec" data-go="career-edit" data-open="${k}"><span class="ic ${n === 0 ? "off" : ""}">${I(ic, "sm")}</span><b>${t}</b>${n === null ? `<span style="color:var(--teal)">${I("check", "sm")}</span>` : n ? `<span class="badge teal">${n} ${n === 1 ? "entry" : "entries"}</span>` : `<span class="hint">Empty</span>`}</button>`; }).join("")}</div></div></div>`);
  });
  const careerForm = (d, open, withAi = true) => SECS.map(([k, t, ic]) => `<div class="acc ${open === k ? "open" : ""}" data-sec="${k}"><button type="button" data-action="acc">${I(ic, "sm")} ${t}${k !== "general" ? `<span class="badge">${d[k].length}</span>` : ""}<span class="chev">${I("down", "sm")}</span></button><div class="body">
      ${k === "general" ? `<div class="grid-3">${fld("First Name", inp("g.firstName", "", d.general.firstName), true)}${fld("Middle Name", inp("g.middleName", "", d.general.middleName))}${fld("Last Name", inp("g.lastName", "", d.general.lastName), true)}</div>
        <div class="grid-2">${fld("Email", inp("g.email", "", d.general.email, "email"))}${fld("Phone", inp("g.phone", "", d.general.phone, "tel"))}</div>${fld("Professional Title", inp("g.title", "", d.general.title))}${fld("Location", inp("g.location", "", d.general.location))}
        <div class="field"><div class="row between"><label for="g.summary">Professional Summary</label>${withAi ? `<button type="button" class="btn ghost sm" data-action="ai-suggest">${I("sparkle", "sm")} AI Suggest (${aiLeft()})</button>` : ""}</div><textarea class="input" name="g.summary" id="g.summary">${esc(d.general.summary)}</textarea></div>`
      : `${d[k].map((e, i) => `<div class="entry"><div class="eh"><span>${esc(e[FIELDS[k][0][0]] || "New entry")}</span><button type="button" class="icon-btn" data-action="entry-del" data-sec="${k}" data-i="${i}" aria-label="Remove entry">${I("trash", "sm")}</button></div>
          <div class="grid-2">${FIELDS[k].map(([f, l, , ta]) => ta ? `<div class="field" style="grid-column:1/-1"><label>${l}</label><textarea class="input" name="${k}.${i}.${f}" style="min-height:80px">${esc(e[f] || "")}</textarea></div>` : fld(l, inp(`${k}.${i}.${f}`, "", e[f] || ""))).join("")}</div>${k === "work" ? `<label class="check"><input type="checkbox" name="${k}.${i}.current" ${e.current ? "checked" : ""}> I currently work here</label>` : ""}</div>`).join("")}
        <button type="button" class="btn soft" data-action="entry-add" data-sec="${k}">${I("plus", "sm")} Add ${t.replace(/s$/, "").toLowerCase()}</button>`}</div></div>`).join("");
  const aiLeft = () => { const p = CREDENZA_PLANS.find((x) => x.id === S.plan.id); return p.ai == null ? "∞" : Math.max(0, p.ai - S.plan.aiUsed); };
  function readCareerForm(form, d) {
    for (const el of form.elements) {
      if (!el.name) continue;
      const parts = el.name.split(".");
      if (parts[0] === "g") d.general[parts[1]] = el.value;
      else if (FIELDS[parts[0]] && d[parts[0]][+parts[1]]) d[parts[0]][+parts[1]][parts[2]] = el.type === "checkbox" ? el.checked : el.value;
    }
    return d;
  }
  const pruneEmpty = (d) => { for (const k of Object.keys(FIELDS)) d[k] = d[k].filter((e) => String(e[FIELDS[k][0][0]] || "").trim()); return d; };
  route("career-edit", { auth: true, title: "Edit career profile" }, () => {
    if (!T.careerDraft) T.careerDraft = JSON.parse(JSON.stringify(S.career));
    return shell("career-profile", `<div class="page narrow"><div class="row between"><div class="row"><button class="back" data-action="career-cancel">${I("arrowL", "sm")} Back</button><b>Edit Career Profile</b></div><button class="btn" form="careerForm" type="submit">${I("check", "sm")} Save</button></div>
      <form id="careerForm" class="stack" data-form="career" novalidate>${careerForm(T.careerDraft, T.careerOpen || "general")}<button class="btn lg" type="submit">Save profile</button></form></div>`);
  });
  route("p", { title: "Public profile" }, () => {
    const c = S.career, g = c.general;
    const top = `<div class="pub-top"><a href="#home"><b>Credenza</b></a>${S.session ? `<a class="btn sm ghost" href="#career-profile">Back to my profile</a>` : `<a href="#login">Sign in</a>`}</div>`;
    if (!c.isPublic) return top + `<div class="pub"><div class="card center-card">${ILLO.lock()}<h1>This profile is private</h1><p class="hint">The owner has turned off public sharing.</p></div></div>`;
    const sec = (ic, t, items) => items ? `<div class="card"><h2><span class="ic">${I(ic, "sm")}</span>${t}</h2>${items}</div>` : "";
    return top + `<div class="pub"><div class="card pub-hero"><span class="verified-pill">${I("shieldCheck", "sm")} Verified on Credenza</span><h1 style="font-size:30px">${esc(g.firstName)} ${esc(g.lastName)}</h1><p class="hint" style="font-size:15px">${esc(g.title)}</p><div class="row hint" style="font-size:13px">${I("mail", "sm")} ${esc(g.email)} ${I("phone", "sm")} ${esc(g.phone)} ${I("pin", "sm")} ${esc(g.location)}</div><p>${esc(g.summary)}</p></div>
      ${sec("grad", "Education", c.educations.map((e) => `<div class="item"><div class="r"><b>${esc(e.institution)}</b><span>${esc(e.start)} to ${esc(e.end || "Present")}</span></div><span>${esc(e.degree)} in ${esc(e.field)}</span></div>`).join(""))}
      ${sec("brief", "Work Experience", c.work.map((e) => `<div class="item"><div class="r"><b>${esc(e.role)}</b><span>${esc(e.start)} to ${e.current || !e.end ? "Present" : esc(e.end)}</span></div><span>${esc(e.company)} · ${esc(e.location)}</span><p>${esc(e.description)}</p></div>`).join(""))}
      ${sec("heart", "Volunteer Experience", c.volunteer.map((e) => `<div class="item"><b>${esc(e.role)}, ${esc(e.organization)}</b><p>${esc(e.description || "")}</p></div>`).join(""))}
      ${sec("wrench", "Skills", c.skills.map((s) => `<div class="item"><b>${esc(s.category)}</b><div class="chips">${String(s.skills).split(",").map((x) => `<span class="chip">${esc(x.trim())}</span>`).join("")}</div></div>`).join(""))}
      ${sec("folderCode", "Projects", c.projects.map((p) => `<div class="item"><b>${esc(p.name)}</b>${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.url)}</a>` : ""}<p>${esc(p.description)}</p></div>`).join(""))}
      ${sec("award", "Certifications", c.certifications.map((p) => `<div class="item"><div class="r"><b>${esc(p.name)}</b><span>${esc(p.date)}</span></div><span>${esc(p.issuer)}</span></div>`).join(""))}
      ${sec("globe", "Languages", c.languages.map((p) => `<div class="item"><div class="r"><b>${esc(p.language)}</b><span>${esc(p.proficiency)}</span></div></div>`).join(""))}
      <div class="card"><h2><span class="ic">${I("shieldCheck", "sm")}</span>Verified credentials</h2>${akowe().map((x) => `<div class="item"><div class="r"><b>${esc(x.name)}</b><span class="badge soft-green">Akowe Verified</span></div><span>${esc(x.issuedBy)} · ${fmtDate(x.issued)}</span></div>`).join("")}</div></div>`;
  });

  /* ---------------- resumes ---------------- */
  route("resumes", { auth: true, title: "Resumes" }, () => shell("resumes", `<div class="page"><div class="ph"><div><h1>Resumes</h1><p>Create and manage your resumes</p></div><button class="btn" data-action="new-resume">${I("plus")} New Resume</button></div>
    ${S.resumes.length ? `<div class="cards">${S.resumes.map((r) => `<div class="rcard" data-go="resume-${r.id}" role="link" tabindex="0"><div class="thumb">${ILLO.empty("resume")}</div><div class="row between"><b>${esc(r.title)}</b><button class="icon-btn" data-action="resume-del" data-id="${r.id}" aria-label="Delete ${esc(r.title)}">${I("trash", "sm")}</button></div><div class="row hint" style="font-size:12px">${I("clock", "sm")} ${fmtDate(r.updatedAt)} <span class="badge">${esc(r.template.toUpperCase())}</span></div></div>`).join("")}</div>`
      : `<div class="card empty-state">${ILLO.empty("resume")}<b>No resumes yet</b><p>Start from your career profile and tailor it for each application.</p><button class="btn" data-action="new-resume">${I("plus")} New Resume</button></div>`}
    <div class="notice teal row between"><span>${I("sparkle", "sm")} You are on the <b>${esc(CREDENZA_PLANS.find((p) => p.id === S.plan.id).name)}</b> plan. ${aiLeft()} AI suggestions left.</span><a class="btn sm" href="#pricing">See plans</a></div></div>`));
  const COLORS = ["#1e293b", "#008081", "#7c3aed", "#b91c1c", "#0f766e", "#1d4ed8"];
  route("resume", { auth: true, param: true, title: "Resume builder" }, (id) => {
    const r = S.resumes.find((x) => x.id === id);
    if (!r) return shell("resumes", notFoundCard("Resume not found", "resumes"));
    if (!r.data) r.data = JSON.parse(JSON.stringify(S.career));
    return shell("resumes", `<div class="page wide"><div class="rb-top"><div class="row"><a class="back" href="#resumes">${I("arrowL", "sm")} Back</a><input class="input" style="min-height:38px;width:240px;font-weight:600" value="${esc(r.title)}" data-action="resume-title" aria-label="Resume title"></div>
      <div class="row"><div class="seg" role="group" aria-label="Template"><button class="${r.template === "classic" ? "on" : ""}" style="width:auto;padding:0 12px" data-action="tpl" data-v="classic">Classic</button><button class="${r.template === "modern" ? "on" : ""}" style="width:auto;padding:0 12px" data-action="tpl" data-v="modern">Modern</button></div>
        <div class="color-dots" aria-label="Accent colour">${COLORS.map((c) => `<button style="background:${c}" class="${r.color === c ? "on" : ""}" data-action="rcolor" data-v="${c}" aria-label="Colour ${c}"></button>`).join("")}</div>
        <button class="btn ghost sm" data-action="reset-from-profile">${I("refresh", "sm")} Reset from Profile</button><button class="btn ghost sm" data-action="resume-download">${I("download", "sm")} Download PDF</button><button class="btn sm" data-action="resume-save">Save</button></div></div>
      <div class="rb-grid"><form class="stack" data-form="resume" data-id="${r.id}" novalidate>${careerForm(r.data, T.resumeOpen || "general")}</form><div id="paper">${paper(r)}</div></div></div>`);
  });
  routes["resume"].after = () => {};
  function paper(r) {
    const d = pruneEmpty(JSON.parse(JSON.stringify(r.data))), g = d.general;
    const sec = (t, html) => (html ? `<h4>${t}</h4>${html}` : "");
    const edu = d.educations.map((e) => `<div class="ln"><b>${esc(e.institution)}</b><span>${esc(e.start)} to ${esc(e.end || "Present")}</span></div><p>${esc(e.degree)} in ${esc(e.field)}</p>`).join("");
    const work = d.work.map((e) => `<div class="ln"><b>${esc(e.company)} | ${esc(e.role)}</b><span>${esc(e.start)} to ${e.current || !e.end ? "Present" : esc(e.end)}</span></div><p><i>${esc(e.location)}</i></p>${e.description ? `<ul><li>${esc(e.description)}</li></ul>` : ""}`).join("");
    const vol = d.volunteer.map((e) => `<p><b>${esc(e.role)}</b>, ${esc(e.organization)}</p>`).join("");
    const proj = d.projects.map((p) => `<p><b>${esc(p.name)}</b>${p.url ? ` · ${esc(p.url)}` : ""}</p><p>${esc(p.description)}</p>`).join("");
    const sk = d.skills.map((s) => `<p><b>${esc(s.category)}:</b> ${esc(s.skills)}</p>`).join("");
    const cert = d.certifications.map((c) => `<div class="ln"><span><b>${esc(c.name)}</b> · ${esc(c.issuer)}</span><span>${esc(c.date)}</span></div>`).join("");
    const lang = d.languages.map((l) => `${esc(l.language)} (${esc(l.proficiency)})`).join(", ");
    if (r.template === "modern") return `<div class="paper modern"><div class="side" style="background:${esc(r.color)}"><div><h2 style="color:#fff;text-align:left;font-size:20px">${esc(g.firstName)}<br>${esc(g.lastName)}</h2><p style="opacity:.85">${esc(g.title)}</p></div><div><h4>CONTACT</h4><p>${esc(g.email)}</p><p>${esc(g.phone)}</p><p>${esc(g.location)}</p></div>${sec("SKILLS", sk)}${sec("LANGUAGES", lang ? `<p>${lang}</p>` : "")}${sec("CERTIFICATIONS", d.certifications.map((c) => `<p>${esc(c.name)}, ${esc(c.date)}</p>`).join(""))}</div>
      <div class="main"><div><h4 style="color:${esc(r.color)}">PROFILE</h4><p>${esc(g.summary)}</p></div>${sec("EXPERIENCE", work)}${sec("EDUCATION", edu)}${sec("PROJECTS", proj)}${sec("VOLUNTEER", vol)}</div></div>`;
    return `<div class="paper"><h2>${esc((g.firstName + " " + g.lastName).toUpperCase())}</h2><div class="contact">${esc(g.email)} | ${esc(g.phone)} | ${esc(g.location)}</div><p style="margin-top:8px">${esc(g.summary)}</p>
      ${sec("EDUCATION", edu)}${sec("WORK EXPERIENCE", work)}${sec("VOLUNTEER EXPERIENCE", vol)}${sec("PROJECTS", proj)}${sec("SKILLS/TECHNOLOGIES", sk)}${sec("CERTIFICATIONS", cert)}${sec("LANGUAGES", lang ? `<p>${lang}</p>` : "")}</div>`;
  }

  /* ---------------- public pages: GITEX + guest WAEC ---------------- */
  route("gitex", { title: "GITEX Nigeria" }, () => `<header class="gx-head"><img src="assets/akowe.png" alt="akowe.app" style="height:46px"><span>×</span><img src="assets/gitex.png" alt="GITEX Nigeria"></header>
    <div class="gx" id="gx">${T.gitex ? `<div class="awesome"><span style="letter-spacing:.2em;font-size:12px">AKOWE ISSUANCE · GITEX NIGERIA</span><h2>Certificate of Awesomeness</h2><span>proudly presented to</span><div class="nm">${esc(T.gitex.first)} ${esc(T.gitex.last)}</div><span>for visiting the Akowe stand and experiencing the future of trusted digital credentials.</span></div>
      <p class="hint">A copy was sent to ${esc(T.gitex.email)} in the live event app.</p><div class="row" style="justify-content:center"><button class="btn ghost" data-action="gitex-again">Get another</button><a class="btn" href="#signup">Create a Credenza wallet</a></div>`
      : `<h1>Get your Certificate of Awesomeness</h1><p>Experience the power of Akowe Issuance firsthand. Fill in your details below and receive a personalized, themed certificate to commemorate your visit to our stand.</p><p>Be part of the future of trusted digital credentials, start here!</p>
      <form data-form="gitex" novalidate>${fld("Firstname", inp("first", "Enter firstname"), true, "first")}${fld("Lastname", inp("last", "Enter lastname"), true, "last")}${fld("Email address", inp("email", "Enter email address", "", "email"), true, "email")}<button class="btn lg block" type="submit">Submit</button></form>`}</div>`);
  route("waec-certificate", { title: "WAEC certificate" }, () => `<div class="pub-top"><a href="#home"><img src="assets/logo.png" alt="Akowe Credenza" style="width:120px"></a>${S.session ? `<a class="btn sm ghost" href="#dashboard">Dashboard</a>` : `<a href="#login">Sign in</a>`}</div>
    <div class="pub" style="max-width:860px"><div class="row" style="gap:14px"><img src="assets/waec.webp" alt="" style="width:60px"><div><h1 style="font-size:26px">Request your WAEC/GCE Certificate</h1><p class="hint">No account needed. We will email you updates on your request.</p></div></div>${certForm(true)}</div>`);
  route("waec-guest-done", { title: "Request received" }, () => `<div class="pub-top"><a href="#home"><img src="assets/logo.png" alt="Akowe Credenza" style="width:120px"></a></div><div class="pub"><div class="card center-card">${ILLO.trophy()}<h1>Request received</h1><p class="hint">Reference <b>${esc(T.certReq?.ref || "")}</b>. Expect a call within 72 hours to confirm your identity. Updates go to ${esc(T.certReq?.email || "your email")}.</p><a class="btn" href="#signup">Create a wallet to track it</a></div></div>`);
  route("notfound", {}, () => `<main class="auth solo"><div class="auth-main"><div class="card center-card view">${ILLO.lost()}<h1>Page not found</h1><p class="hint">That link doesn't match any Credenza screen.</p><a class="btn lg" href="#${S.session ? "dashboard" : "home"}">Return home</a></div></div></main>`);

  /* ---------------- widgets ---------------- */
  const COUNTRIES = ["Nigeria", "Ghana", "Kenya", "South Africa", "Sierra Leone", "Liberia", "The Gambia", "Cameroon", "Rwanda", "Uganda", "Tanzania", "Egypt", "United Kingdom", "Ireland", "United States", "Canada", "United Arab Emirates", "India", "Germany", "France", "Switzerland", "Luxembourg"];
  function bindWidgets(root) {
    $$(".combo", root).forEach((cb) => {
      const input = cb.querySelector("input"), list = cb.querySelector(".combo-list");
      const src = cb.dataset.src === "country" ? COUNTRIES : window.CREDENZA_INSTITUTIONS || [];
      let idx = -1;
      const draw = () => {
        const q = input.value.trim().toLowerCase();
        const hits = (q ? src.filter((s) => s.toLowerCase().includes(q)) : src).slice(0, 40);
        idx = -1;
        list.innerHTML = hits.length ? hits.map((h) => `<button type="button" role="option">${esc(h)}</button>`).join("") : `<div class="empty">No match. We'll search for "${esc(input.value)}" as typed.</div>`;
      };
      input.addEventListener("focus", () => { draw(); cb.classList.add("open"); input.setAttribute("aria-expanded", "true"); });
      input.addEventListener("input", () => { draw(); cb.classList.add("open"); });
      input.addEventListener("blur", () => setTimeout(() => { cb.classList.remove("open"); input.setAttribute("aria-expanded", "false"); }, 150));
      input.addEventListener("keydown", (e) => {
        const opts = $$("button", list); if (!opts.length) return;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); idx = (idx + (e.key === "ArrowDown" ? 1 : -1) + opts.length) % opts.length; opts.forEach((o, i) => o.classList.toggle("active", i === idx)); opts[idx].scrollIntoView({ block: "nearest" }); }
        if (e.key === "Enter" && idx >= 0) { e.preventDefault(); input.value = opts[idx].textContent; cb.classList.remove("open"); }
      });
      list.addEventListener("mousedown", (e) => { const b = e.target.closest("button"); if (b) { e.preventDefault(); input.value = b.textContent; cb.classList.remove("open"); setErr(cb.closest("form"), input.name, ""); } });
    });
    $$(".otp", root).forEach((box) => {
      const ins = $$("input", box);
      ins.forEach((inp, i) => {
        inp.addEventListener("input", () => { inp.value = inp.value.replace(/\D/g, "").slice(-1); if (inp.value && ins[i + 1]) ins[i + 1].focus(); });
        inp.addEventListener("keydown", (e) => { if (e.key === "Backspace" && !inp.value && ins[i - 1]) ins[i - 1].focus(); });
        inp.addEventListener("paste", (e) => { const t = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6); if (t) { e.preventDefault(); t.split("").forEach((d, j) => { if (ins[j]) ins[j].value = d; }); (ins[t.length] || ins[5]).focus(); } });
      });
    });
    $$("[data-enable]", root).forEach((cbx) => { const t = $(cbx.dataset.enable, root.ownerDocument ? root : document) || $(cbx.dataset.enable); const sync = () => { if (t) t.disabled = !cbx.checked; }; cbx.addEventListener("change", sync); sync(); });
    $$("[data-enable-len]", root).forEach((inp) => { const t = $(inp.dataset.target); inp.addEventListener("input", () => { inp.value = inp.value.replace(/\D/g, ""); if (t) t.disabled = inp.value.length !== +inp.dataset.enableLen; }); });
  }

  /* ---------------- helpers for flows ---------------- */
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const pwOk = (v) => v.length >= 8 && /\d/.test(v) && /[^A-Za-z0-9]/.test(v);
  function login() { S.session = { at: new Date().toISOString() }; S.user.lastLogin = new Date().toISOString(); save(); const r = T.redirect; T.redirect = null; go(r && r !== "login" ? r : "dashboard"); }
  function busy(btn, label = "Please wait") { if (!btn) return () => {}; const old = btn.innerHTML; btn.disabled = true; btn.innerHTML = `<span class="spinner"></span> ${label}`; return () => { btn.disabled = false; btn.innerHTML = old; }; }
  const normalize = (s) => String(s || "").toLowerCase().replace(/^the\s+/, "").replace(/[.,/]/g, "").replace(/\s+/g, " ").trim();
  function addCredential(c) { c.id = c.id || uid("c").replace(/[^a-z0-9]/g, ""); c.addedAt = new Date().toISOString(); S.credentials.push(c); save(); return c; }
  const refNo = (p) => p + "-" + Math.random().toString(36).slice(2, 8).toUpperCase();

  /* ---------------- forms ---------------- */
  const FORMS = {
    login(f) {
      const d = formData(f); clearErrs(f); let ok = true;
      if (!emailOk(d.email)) { setErr(f, "email", "Enter a valid email address"); ok = false; }
      if (!d.password) { setErr(f, "password", "Enter your password"); ok = false; }
      if (!ok) return;
      const done = busy(f.querySelector("[type=submit]"), "Signing in");
      setTimeout(() => { done(); if (d.email.trim().toLowerCase() !== S.user.email.toLowerCase() || d.password !== S.user.password) { setErr(f, "form", "Invalid email or password."); return; } toast("Signed in", `Welcome back, ${S.user.firstName}.`); login(); }, 700);
    },
    signup(f) {
      const d = formData(f); clearErrs(f); let ok = true;
      if (!d.firstName.trim()) { setErr(f, "firstName", "First name is required"); ok = false; }
      if (!d.lastName.trim()) { setErr(f, "lastName", "Last name is required"); ok = false; }
      if (!d.country.trim()) { setErr(f, "country", "Pick your country"); ok = false; }
      if (!emailOk(d.email)) { setErr(f, "email", "Enter a valid email address"); ok = false; }
      if (!pwOk(d.password)) { setErr(f, "password", "Use 8+ characters with a number and a symbol"); ok = false; }
      if (d.password !== d.confirm) { setErr(f, "confirm", "Passwords don't match"); ok = false; }
      if (!ok) return;
      S.pendingSignup = { firstName: d.firstName.trim(), middleName: d.middleName.trim(), lastName: d.lastName.trim(), email: d.email.trim(), password: d.password, country: d.country.trim() };
      save(); toast("Check your email", "We sent you a 6 digit code."); go("verify-otp");
    },
    otp(f) {
      const code = $$(".otp input", f).map((i) => i.value).join(""); clearErrs(f);
      if (code.length < 6) { setErr(f, "otp", "Enter all 6 digits"); return; }
      if (code !== "123456") { setErr(f, "otp", "That code is not correct. Try 123456 in this demo."); return; }
      if (S.pendingSignup) {
        const p = S.pendingSignup; Object.assign(S.user, { firstName: p.firstName, middleName: p.middleName, lastName: p.lastName, email: p.email, password: p.password, country: p.country, ninVerified: false });
        Object.assign(S.career.general, { firstName: p.firstName, middleName: p.middleName, lastName: p.lastName, email: p.email });
        S.credentials.forEach((c) => { if (c.provider === "akowe") c.holder = `${p.firstName} ${p.lastName}`; });
        S.pendingSignup = null; save(); toast("Email verified", "Sign in to open your wallet."); party(120); go("login");
      } else { toast("Email verified"); go(S.session ? "dashboard" : "login"); }
    },
    forgot(f) { const d = formData(f); clearErrs(f); if (!emailOk(d.email)) { setErr(f, "email", "Enter a valid email address"); return; } toast("Reset link sent", `If ${d.email} has an account, a link is on its way. This demo opens the reset page next.`); go("reset-password"); },
    reset(f) { const d = formData(f); clearErrs(f); if (!pwOk(d.password)) { setErr(f, "password", "Use 8+ characters with a number and a symbol"); return; } if (d.password !== d.confirm) { setErr(f, "confirm", "Passwords don't match"); return; } S.user.password = d.password; save(); toast("Password updated", "Sign in with your new password."); go("login"); },
    claim(f) {
      const d = formData(f); clearErrs(f); let ok = true;
      if (!d.nameChanged) { setErr(f, "nameChanged", "Select an option"); ok = false; }
      if (!d.firstName.trim()) { setErr(f, "firstName", "Required"); ok = false; }
      if (!d.lastName.trim()) { setErr(f, "lastName", "Required"); ok = false; }
      if (!d.institution.trim()) { setErr(f, "institution", "Pick or type your institution"); ok = false; }
      if (d.nameChanged === "yes") {
        if (!d.curFirst.trim()) { setErr(f, "curFirst", "Required"); ok = false; }
        if (!d.curLast.trim()) { setErr(f, "curLast", "Required"); ok = false; }
        if (!f.evidence.files.length) { setErr(f, "evidence", "Attach your evidence"); ok = false; }
      }
      if (!ok) { f.querySelector(".invalid")?.focus(); return; }
      if (d.nameChanged === "yes") { const done = busy(f.querySelector("[type=submit]"), "Submitting"); setTimeout(() => { done(); go("claim-name-change-success"); }, 900); return; }
      const search = { ...d }; delete search.evidence;
      T.claim = { search, loading: true, results: [], open: null };
      go("claim-results");
      setTimeout(() => {
        const fn = normalize(d.firstName), ln = normalize(d.lastName), inst = normalize(d.institution);
        const hits = CREDENZA_DIRECTORY.filter((r) => { const n = normalize(r.name); return n.includes(ln) && n.includes(fn) && (normalize(r.institution) === inst || normalize(r.institution).includes(inst) || inst.includes(normalize(r.institution))) && (!d.graduationYear || r.year === d.graduationYear); });
        if (!hits.length) { T.claim = null; go("claim-not-found"); return; }
        T.claim.loading = false; T.claim.results = hits; T.claim.open = hits[0].id; render();
      }, 1100);
    },
    nin(f) {
      const d = formData(f); clearErrs(f);
      if (!/^\d{11}$/.test(d.nin)) { setErr(f, "nin", "NIN must be 11 digits"); return; }
      const done = busy(f.querySelector("[type=submit]"), "Verifying with NIMC");
      setTimeout(() => { done(); S.user.ninVerified = true; save(); modalClose = null; closeModal(); toast("Identity verified", "92% name match with your NIN record."); party(90); go("claim-success"); }, 1400);
    },
    dbprog(f) {
      const d = formData(f); clearErrs(f); let ok = true;
      ["hasYearbook", "willing"].forEach((k) => { if (!d[k]) { setErr(f, k, "Select an option"); ok = false; } });
      if (!/^\+?\d[\d\s]{9,}$/.test(d.whatsapp)) { setErr(f, "whatsapp", "Enter a WhatsApp number with country code"); ok = false; }
      if (!ok) return; toast("Thanks for joining", "Our data team will reach out on WhatsApp."); go("dashboard");
    },
    waec(f) {
      const d = formData(f); clearErrs(f); let ok = true;
      if (!d.year) { setErr(f, "year", "Select the exam year"); ok = false; }
      if (!d.remember) { setErr(f, "remember", "Select Yes or No"); ok = false; }
      if (d.remember === "yes") { if (!/^\d{10}$/.test(d.examNumber)) { setErr(f, "examNumber", "Exam number is 10 digits"); ok = false; } if (!d.examType) { setErr(f, "examType", "Select the exam type"); ok = false; } }
      if (d.remember === "no") { ["rSurname", "rFirst", "rDob", "rType", "rSchool"].forEach((k) => { if (!String(d[k] || "").trim()) { setErr(f, k, "Required"); ok = false; } }); }
      if (!ok) return; T.waec = d; go("waec-payment");
    },
    certreq(f) {
      const d = formData(f); clearErrs(f); let ok = true; const guest = f.dataset.guest === "1";
      const need = ["year", "examType", "firstName", "lastName", "nameChanged", "gender", "dob", "country", "email", "phone", "address"];
      need.forEach((k) => { if (!String(d[k] || "").trim()) { setErr(f, k, "Required"); ok = false; } });
      if (d.method === "with" && !/^\d{10}$/.test(d.examNumber)) { setErr(f, "examNumber", "Exam number is 10 digits"); ok = false; }
      if (!/^\d{11}$/.test(d.nin)) { setErr(f, "nin", "NIN must be 11 digits"); ok = false; }
      if (d.email && !emailOk(d.email)) { setErr(f, "email", "Enter a valid email"); ok = false; }
      if (!ok) { f.querySelector(".invalid")?.focus(); toast("Check the form", "Some required fields are missing.", "error"); return; }
      T.certReq = { ...d, guest, price: CREDENZA_PRICES.waecCertificate + (d.method === "with" ? 0 : 2500) };
      go("waec-cert-confirm");
    },
    profile(f) { const d = formData(f); clearErrs(f); if (!d.firstName.trim()) { setErr(f, "firstName", "Required"); return; } if (!d.lastName.trim()) { setErr(f, "lastName", "Required"); return; } Object.assign(S.user, { firstName: d.firstName.trim(), lastName: d.lastName.trim(), middleName: d.middleName.trim() }); save(); toast("Profile updated"); render(); },
    career(f) { readCareerForm(f, T.careerDraft); S.career = pruneEmpty(T.careerDraft); T.careerDraft = null; save(); toast("Career profile saved"); go("career-profile"); },
    resume(f) { resumeSave(true); },
    gitex(f) { const d = formData(f); clearErrs(f); let ok = true; if (!d.first.trim()) { setErr(f, "first", "Required"); ok = false; } if (!d.last.trim()) { setErr(f, "last", "Required"); ok = false; } if (!emailOk(d.email)) { setErr(f, "email", "Enter a valid email"); ok = false; } if (!ok) return; T.gitex = d; party(220); render(); },
    folder(f) {
      const d = formData(f); clearErrs(f); if (!d.name.trim()) { setErr(f, "name", "Give the folder a name"); return; }
      if (f.dataset.id) { const x = S.folders.find((y) => y.id === f.dataset.id); Object.assign(x, { name: d.name.trim(), description: d.description, color: d.color }); toast("Folder updated"); }
      else { S.folders.push({ id: uid("f").replace(/[^a-z0-9]/g, ""), name: d.name.trim(), description: d.description, color: d.color || "#008081" }); toast("Folder created", d.name); T.credTab = "folders"; }
      save(); closeModal(); render();
    },
    upload(f) {
      const d = formData(f); clearErrs(f); let ok = true;
      if (!d.name.trim()) { setErr(f, "name", "Name the credential"); ok = false; }
      if (!d.issuedBy.trim()) { setErr(f, "issuedBy", "Who issued it?"); ok = false; }
      const file = f.file.files[0]; if (!file) { setErr(f, "file", "Choose a file"); ok = false; }
      if (!ok) return;
      const finish = (image) => { const c = addCredential({ provider: "upload", name: d.name.trim(), institution: d.issuedBy.trim(), issuedBy: d.issuedBy.trim(), issued: d.issued || new Date().toISOString().slice(0, 10), folderId: d.folderId || null, status: "PENDING", fileName: file.name, image, holder: fullName() }); closeModal(); toast("Credential uploaded", "It shows as pending until verified."); go("cert-" + c.id); };
      if (file.type.startsWith("image/") && file.size < 600000) { const rd = new FileReader(); rd.onload = () => finish(rd.result); rd.readAsDataURL(file); } else finish(null);
    },
    chpw(f) { const d = formData(f); clearErrs(f); if (d.current !== S.user.password) { setErr(f, "current", "Current password is wrong"); return; } if (!pwOk(d.password)) { setErr(f, "password", "Use 8+ characters with a number and a symbol"); return; } if (d.password !== d.confirm) { setErr(f, "confirm", "Passwords don't match"); return; } S.user.password = d.password; save(); closeModal(); toast("Password changed"); },
    delacct(f) { const d = formData(f); clearErrs(f); if (d.confirm !== "DELETE") { setErr(f, "confirm", "Type DELETE to confirm"); return; } closeModal(); S = window.CREDENZA_SEED(); save(); toast("Account deleted", "The demo has been reset."); go("home"); },
    appotp(f) { const code = $$(".otp input", f).map((i) => i.value).join(""); clearErrs(f); if (code.length < 6) { setErr(f, "otp", "Enter all 6 digits"); return; } const a = S.applications.find((x) => x.id === f.dataset.id); a.status = "OTP_SUBMITTED"; save(); closeModal(); toast("OTP submitted", "We'll finish the request with WAEC."); render(); },
    share(f) { const d = formData(f); clearErrs(f); if (d.email && !emailOk(d.email)) { setErr(f, "email", "Enter a valid email"); return; } closeModal(); toast("Share link ready", d.email ? `In the live app, ${d.email} gets an email with the link.` : "Link copied settings saved."); },
    support(f) { const d = formData(f); if (!d.msg.trim()) return; T.chat.push({ me: true, t: d.msg.trim() }); T.chat.push({ me: false, t: "Thanks! A Credenza support agent will reply here during working hours (8am to 6pm WAT). For WAEC requests, include your reference number." }); drawChat(); },
  };
  document.addEventListener("submit", (e) => { const f = e.target.closest("form[data-form]"); if (!f) return; e.preventDefault(); FORMS[f.dataset.form]?.(f); });

  /* ---------------- actions ---------------- */
  const credById = (id) => S.credentials.find((c) => c.id === id);
  const folderOptions = (cur) => `<option value="">Not filed</option>${S.folders.map((f) => `<option value="${f.id}" ${cur === f.id ? "selected" : ""}>${esc(f.name)}</option>`).join("")}`;
  function resumeSave(silent) {
    const f = $('form[data-form="resume"]'); if (!f) return;
    const r = S.resumes.find((x) => x.id === f.dataset.id); readCareerForm(f, r.data); r.updatedAt = new Date().toISOString(); save(); if (!silent) toast("Resume saved");
  }
  function drawChat() {
    let c = $("#chat");
    if (!T.chatOpen) { c?.remove(); return; }
    if (!c) { c = document.createElement("div"); c.id = "chat"; c.className = "chat"; document.body.appendChild(c); }
    c.innerHTML = `<div class="chh"><b>Credenza Support</b><button class="icon-btn" style="color:#fff" data-action="support-close" aria-label="Close chat">${I("x")}</button></div><div class="chb">${[{ me: false, t: `Hi ${S.user.firstName}, how can we help today?` }, ...T.chat].map((m) => `<div class="msg ${m.me ? "me" : ""}">${esc(m.t)}</div>`).join("")}</div><form data-form="support"><input class="input" name="msg" placeholder="Type a message" autocomplete="off" aria-label="Message"><button class="btn" aria-label="Send">${I("send", "sm")}</button></form>`;
    const b = c.querySelector(".chb"); b.scrollTop = b.scrollHeight; c.querySelector("input").focus();
  }
  const ACTIONS = {
    "close-modal": () => closeModal(),
    back: () => history.back(),
    burger: () => document.body.classList.toggle("nav-open"),
    avatar: (el) => { const m = $("#avatarMenu"); m.classList.toggle("open"); },
    logout: () => { S.session = null; save(); toast("Signed out"); go("login"); },
    "reset-demo": () => { modal(`${mHead("refresh", "Reset demo data?")}<p class="hint">This clears everything you changed in this browser and restores the sample account.</p><div class="foot"><button class="btn ghost" data-action="close-modal">Cancel</button><button class="btn danger" data-action="reset-confirm">Reset</button></div>`); },
    "reset-confirm": () => { closeModal(); S = window.CREDENZA_SEED(); S.session = { at: new Date().toISOString() }; save(); toast("Demo reset"); go("dashboard"); },
    "toggle-pw": (el) => { const i = el.parentElement.querySelector("input"); const show = i.type === "password"; i.type = show ? "text" : "password"; el.innerHTML = I(show ? "eyeOff" : "eye"); el.setAttribute("aria-label", show ? "Hide password" : "Show password"); },
    resend: () => toast("Code resent", "Use 123456 in this demo."),
    support: () => { T.chatOpen = true; drawChat(); },
    "support-close": () => { T.chatOpen = false; drawChat(); },
    "cred-tab": (el) => { T.credTab = el.dataset.tab; if (parse().name !== "credentials") go("credentials"); else render(); },
    "cred-view": (el) => { T.credView = el.dataset.v; render(); },
    "create-folder": () => folderModal(),
    "rename-folder": (el) => folderModal(S.folders.find((f) => f.id === el.dataset.id)),
    "folder-menu": (el) => { const f = S.folders.find((x) => x.id === el.dataset.id); modal(`${mHead("folder", f.name)}<div class="stack"><button class="btn ghost" data-action="rename-folder" data-id="${f.id}">${I("pencil", "sm")} Rename or recolour</button><button class="btn ghost" style="color:var(--red)" data-action="delete-folder" data-id="${f.id}">${I("trash", "sm")} Delete folder</button><p class="hint">Deleting a folder keeps its credentials. They move to Unfiled.</p></div>`); },
    "delete-folder": (el) => { const id = el.dataset.id; S.credentials.forEach((c) => { if (c.folderId === id) c.folderId = null; }); S.folders = S.folders.filter((f) => f.id !== id); save(); closeModal(); toast("Folder deleted"); go("credentials"); },
    upload: (el) => modal(`${mHead("upload", "Upload a credential")}<form class="stack" data-form="upload" novalidate>${fld("Credential name", inp("name", "e.g. NYSC Certificate"), true, "name")}${fld("Issued by", inp("issuedBy", "e.g. NYSC"), true, "issuedBy")}<div class="grid-2">${fld("Issue date", inp("issued", "", "", "date"))}${fld("Folder", `<select class="input" name="folderId">${folderOptions(el.dataset.folder || "")}</select>`)}</div>${fld("File", `<input class="input" type="file" name="file" accept="image/*,.pdf">`, true, "file")}<p class="hint">Images and PDFs. Uploads count as external credentials until verified.</p><div class="foot"><button type="button" class="btn ghost" data-action="close-modal">Cancel</button><button class="btn" type="submit">Upload</button></div></form>`),
    "cred-menu": (el) => { const c = credById(el.dataset.id); modal(`${mHead("file", c.name)}<div class="stack"><a class="btn ghost" href="#cert-${c.id}" data-action="close-modal">${I("eye", "sm")} Open</a><button class="btn ghost" data-action="share" data-id="${c.id}">${I("share", "sm")} Share</button><button class="btn ghost" data-action="move" data-id="${c.id}">${I("folder", "sm")} Move to folder</button><button class="btn ghost" style="color:var(--red)" data-action="delete-cred" data-id="${c.id}">${I("trash", "sm")} Remove</button></div>`); },
    share: (el) => { const c = credById(el.dataset.id); const link = `https://credenza.akowe.app/share/${c.id}${Math.random().toString(36).slice(2, 8)}`; modal(`${mHead("share", "Share credential")}<p class="hint">Anyone with this link can view and verify <b>${esc(c.name)}</b>.</p><div class="row" style="flex-wrap:nowrap"><input class="input" readonly value="${link}" id="shareLink" aria-label="Share link"><button class="btn" data-action="copy" data-target="#shareLink">${I("copy", "sm")} Copy</button></div>
      <form class="stack" data-form="share" novalidate>${fld("Send to an email (optional)", inp("email", "recruiter@company.com", "", "email"), false, "email")}<div class="grid-2">${fld("Link expires", `<select class="input" name="exp"><option>In 7 days</option><option>In 30 days</option><option>Never</option></select>`)}${fld("Access", `<select class="input" name="acc"><option>View and verify</option><option>View only</option></select>`)}</div><div class="foot"><button class="btn" type="submit">Done</button></div></form>`); },
    copy: (el) => { const t = $(el.dataset.target); const v = t.value; t.select(); (navigator.clipboard?.writeText(v) || Promise.reject()).then(() => toast("Copied to clipboard")).catch(() => toast("Select the link and copy it", "Your browser blocked automatic copying.")); },
    move: (el) => { const c = credById(el.dataset.id); modal(`${mHead("folder", "Move to folder")}<div class="field"><label for="moveSel">Folder for ${esc(c.name)}</label><select class="input" id="moveSel">${folderOptions(c.folderId)}</select></div><div class="foot"><button class="btn ghost" data-action="close-modal">Cancel</button><button class="btn" data-action="move-confirm" data-id="${c.id}">Move</button></div>`); },
    "move-confirm": (el) => { const c = credById(el.dataset.id); c.folderId = $("#moveSel").value || null; save(); closeModal(); toast("Moved", c.folderId ? "Filed in " + S.folders.find((f) => f.id === c.folderId).name : "Now unfiled"); render(); },
    "delete-cred": (el) => { const c = credById(el.dataset.id); modal(`${mHead("trash", "Remove credential?")}<p class="hint"><b>${esc(c.name)}</b> will be removed from your wallet. ${c.provider === "akowe" ? "You can claim it again from the directory." : ""}</p><div class="foot"><button class="btn ghost" data-action="close-modal">Cancel</button><button class="btn danger" data-action="delete-confirm" data-id="${c.id}">Remove</button></div>`); },
    "delete-confirm": (el) => { S.credentials = S.credentials.filter((c) => c.id !== el.dataset.id); save(); closeModal(); toast("Credential removed"); go("credentials"); },
    download: (el) => { const c = credById(el.dataset.id); toast("Download started", `${c.name}.pdf is generated by Credenza's server in the live app.`); },
    "request-verify": (el) => { const c = credById(el.dataset.id); c.status = "VERIFIED"; save(); toast("Verified", `${c.name} was checked against the issuer record.`); render(); },
    "name-changed": (el) => { $("#nameChangeBox").hidden = el.value !== "yes"; },
    "toggle-result": (el) => { T.claim.open = T.claim.open === el.dataset.id ? null : el.dataset.id; render(); },
    "claim-this": (el) => { T.claim.selected = T.claim.results.find((r) => r.id === el.dataset.id); go(S.user.ninVerified ? "claim-success" : "claim-identity"); },
    "save-claim": (el) => {
      const r = T.claim.selected; const done = busy(el, "Saving");
      setTimeout(() => { done(); const c = addCredential({ provider: "akowe", claimId: r.id, name: `${r.degree} ${r.course}`, institution: r.institution, degree: r.degree, course: r.course, grade: r.grade, issuedBy: r.institution, issued: `${r.year}-07-15`, folderId: null, status: "VERIFIED", holder: title(r.name) }); T.claim = null; toast("Saved to your wallet", c.name); T.credTab = "akowe"; party(); go("cert-" + c.id); }, 900);
    },
    "waec-q": () => { const f = $('form[data-form="waec"]'); const v = f.remember.value; $("#waecYes").hidden = v !== "yes"; $("#waecNo").hidden = v !== "no"; $("#waecGo").hidden = !v; },
    "waec-pay": () => {
      const w = T.waec, retrieval = w.remember === "no";
      paystack(retrieval ? 7500 : CREDENZA_PRICES.waecResult, retrieval ? "Exam number retrieval" : "WAEC result request", () => {
        if (retrieval) { S.applications.push({ id: uid("a").replace(/[^a-z0-9]/g, ""), ref: refNo("RET"), title: `WAEC exam number retrieval (${w.year})`, status: "PROCESSING", amount: 7500, at: new Date().toISOString(), kind: "retrieval", waec: { ...w, examNumber: "42501" + Math.floor(10000 + Math.random() * 89999), examType: w.rType } }); save(); T.waec = null; toast("Payment successful", "Retrieval request submitted."); go("applications"); return; }
        const existing = S.credentials.find((c) => c.provider === "waec" && c.issued?.startsWith(w.year));
        const data = { examNumber: w.examNumber, examType: w.examType, year: w.year, at: new Date().toISOString() };
        if (existing) Object.assign(existing, { status: "VERIFIED", waec: data, name: `WAEC SSCE Result ${w.year}`, addedAt: new Date().toISOString() });
        else addCredential({ provider: "waec", name: `WAEC SSCE Result ${w.year}`, institution: "WAEC", degree: "SSCE", course: w.examType, grade: "9 credits", issuedBy: "WAEC", issued: `${w.year}-08-01`, folderId: null, status: "VERIFIED", waec: data, holder: fullName() });
        save(); T.waec = null; toast("Payment successful", "Your result has been verified."); party(); go("waec-result");
      });
    },
    "cert-method": (el) => { const f = el.closest("form"); $$(".method button", f).forEach((b) => { b.classList.toggle("on", b === el); b.setAttribute("aria-checked", b === el); }); f.method.value = el.dataset.v; $("#certExam").hidden = el.dataset.v !== "with"; const p = $("#certPrice"); if (p) p.textContent = naira(CREDENZA_PRICES.waecCertificate + (el.dataset.v === "with" ? 0 : 2500)); },
    "cert-pay": () => {
      const r = T.certReq;
      paystack(r.price, "WAEC certificate request", () => {
        r.ref = refNo("CRT");
        if (r.guest) { toast("Payment successful"); go("waec-guest-done"); return; }
        S.applications.push({ id: uid("a").replace(/[^a-z0-9]/g, ""), ref: r.ref, title: `WAEC/GCE certificate (${r.examType} ${r.year})`, status: "PROCESSING", amount: r.price, at: new Date().toISOString(), kind: "certificate", waec: { examNumber: r.examNumber || "42501" + Math.floor(10000 + Math.random() * 89999), examType: r.examType, year: r.year } });
        save(); T.certReq = null; toast("Payment successful", "Certificate request submitted."); go("applications");
      }, r.email);
    },
    "refresh-apps": () => { toast("Up to date"); render(); },
    "app-otp": (el) => modal(`${mHead("phone", "Enter the OTP")}<p class="hint">Our representative called and read you a 6 digit code. Enter it to confirm your identity.</p><form data-form="appotp" data-id="${el.dataset.id}" class="stack" novalidate><div class="otp">${[0, 1, 2, 3, 4, 5].map((i) => `<input inputmode="numeric" maxlength="1" aria-label="Digit ${i + 1}">`).join("")}</div><div class="err" data-err="otp" style="text-align:center"></div><p class="hint" style="text-align:center">Any 6 digits work in this demo.</p><button class="btn block" type="submit">Submit OTP</button></form>`),
    "app-complete": (el) => {
      const a = S.applications.find((x) => x.id === el.dataset.id); a.status = "COMPLETED";
      const isCert = a.kind === "certificate";
      const c = addCredential({ provider: "waec", name: isCert ? `WAEC Certificate ${a.waec.year}` : `WAEC SSCE Result ${a.waec.year}`, institution: "WAEC", degree: "SSCE", course: a.waec.examType, grade: "9 credits", issuedBy: "WAEC", issued: `${a.waec.year}-08-01`, status: "VERIFIED", waec: { ...a.waec, at: new Date().toISOString() }, holder: fullName(), folderId: null });
      a.credentialId = c.id; save(); toast("Request completed", `${c.name} is now in your wallet.`); party(); render();
    },
    "inline-edit": (el) => { const k = el.dataset.key; const b = el.closest("b"); b.innerHTML = `<span class="inline-edit"><input class="input" value="${esc(S.user[k])}" aria-label="${k}" id="ie"><button class="btn sm" data-action="inline-save" data-key="${k}">Save</button><button class="btn sm ghost" data-action="inline-cancel">Cancel</button></span>`; $("#ie").focus(); },
    "inline-save": (el) => { const v = $("#ie").value.trim(); if (!v) { toast("Can't be empty", "", "error"); return; } S.user[el.dataset.key] = v; save(); toast("Saved"); render(); },
    "inline-cancel": () => render(),
    "toggle-setting": (el) => { S.user[el.dataset.key] = el.checked; save(); toast(el.checked ? "Turned on" : "Turned off"); },
    "change-password": () => modal(`${mHead("lock", "Change password")}<form class="stack" data-form="chpw" novalidate>${fld("Current password", pw("current"), true, "current")}${fld("New password", pw("password", "", "new-password"), true, "password")}${fld("Confirm new password", pw("confirm", "", "new-password"), true, "confirm")}<div class="foot"><button type="button" class="btn ghost" data-action="close-modal">Cancel</button><button class="btn" type="submit">Update password</button></div></form>`),
    "delete-account": () => modal(`${mHead("trash", "Delete account")}<div class="notice red">This permanently deletes your wallet, credentials and submissions. In this demo it resets the sample data.</div><form class="stack" data-form="delacct" novalidate>${fld("Type DELETE to confirm", inp("confirm", "DELETE"), true, "confirm")}<div class="foot"><button type="button" class="btn ghost" data-action="close-modal">Cancel</button><button class="btn danger" type="submit">Delete Account</button></div></form>`),
    subscribe: (el) => { const p = CREDENZA_PLANS.find((x) => x.id === el.dataset.id); paystack(p.price, `${p.name} plan, ${p.days} days`, () => { S.plan = { id: p.id, aiUsed: 0, downloadsUsed: 0, expires: new Date(Date.now() + p.days * 864e5).toISOString() }; save(); toast(`You're on ${p.name}`, "New limits apply now."); party(); go("settings"); }); },
    "toggle-public": (el) => { S.career.isPublic = el.checked; save(); render(); },
    "copy-profile": () => { const link = "https://credenza.akowe.app/p/" + S.user.id; (navigator.clipboard?.writeText(link) || Promise.reject()).then(() => toast("Profile link copied", link)).catch(() => toast("Your link", link)); },
    acc: (el) => { const a = el.closest(".acc"); a.classList.toggle("open"); const k = a.dataset.sec; if (parse().name === "resume") T.resumeOpen = k; else T.careerOpen = k; },
    "entry-add": (el) => { const k = el.dataset.sec; const { d, form } = editTarget(); readCareerForm(form, d); d[k].push(Object.fromEntries(FIELDS[k].map(([f]) => [f, ""]))); keepOpen(k); render(); },
    "entry-del": (el) => { const k = el.dataset.sec; const { d, form } = editTarget(); readCareerForm(form, d); d[k].splice(+el.dataset.i, 1); keepOpen(k); render(); },
    "career-cancel": () => { T.careerDraft = null; go("career-profile"); },
    "ai-suggest": () => {
      const p = CREDENZA_PLANS.find((x) => x.id === S.plan.id);
      if (p.ai != null && S.plan.aiUsed >= p.ai) { modal(`${mHead("sparkle", "AI suggestions used up")}<p class="hint">You've used all ${p.ai} suggestions on the ${p.name} plan.</p><div class="foot"><button class="btn ghost" data-action="close-modal">Not now</button><a class="btn" href="#pricing" data-action="close-modal">See plans</a></div>`); return; }
      const ta = $('textarea[name="g.summary"]'); const { d } = editTarget();
      const t = d.general.title || "professional";
      const opts = [`${t} with 5+ years turning research into shipped products across EdTech, Fintech and digital credentialing. Leads cross functional teams from discovery to launch and measures success with usage data.`, `Results focused ${t.toLowerCase()} who designs trustworthy products used across Africa, Asia, the UAE and Europe. Known for clear product strategy, usability testing and calm leadership of design and engineering teams.`, `${t} specialising in credentialing and digital identity. Built Credenza, a credential wallet that lets graduates claim, verify and share records in one click.`];
      S.plan.aiUsed++; save();
      modal(`${mHead("sparkle", "AI suggestions")}<p class="hint">Pick one to replace your summary. ${aiLeft()} left on your plan.</p><div class="stack">${opts.map((o, i) => `<button class="sec" style="align-items:flex-start" data-action="ai-pick" data-i="${i}"><span class="ic">${I("sparkle", "sm")}</span><span style="font-size:14px">${esc(o)}</span></button>`).join("")}</div>`);
      T.aiOpts = opts;
    },
    "ai-pick": (el) => { const ta = $('textarea[name="g.summary"]'); if (ta) { ta.value = T.aiOpts[+el.dataset.i]; ta.dispatchEvent(new Event("input", { bubbles: true })); } closeModal(); toast("Summary updated"); },
    "new-resume": () => { const r = { id: uid("r").replace(/[^a-z0-9]/g, ""), title: "Untitled Resume", template: "classic", color: "#1e293b", updatedAt: new Date().toISOString(), data: JSON.parse(JSON.stringify(S.career)) }; S.resumes.push(r); save(); go("resume-" + r.id); },
    "resume-del": (el) => { S.resumes = S.resumes.filter((r) => r.id !== el.dataset.id); save(); toast("Resume deleted"); render(); },
    "resume-save": () => resumeSave(false),
    tpl: (el) => { resumeSave(true); const r = curResume(); r.template = el.dataset.v; save(); render(); },
    rcolor: (el) => { resumeSave(true); const r = curResume(); r.color = el.dataset.v; if (r.template === "classic") r.template = "modern"; save(); render(); },
    "reset-from-profile": () => { const r = curResume(); r.data = JSON.parse(JSON.stringify(S.career)); save(); toast("Reset from career profile"); render(); },
    "resume-download": () => {
      resumeSave(true); const p = CREDENZA_PLANS.find((x) => x.id === S.plan.id);
      if (p.downloads != null && S.plan.downloadsUsed >= p.downloads) { modal(`${mHead("download", "Download limit reached")}<p class="hint">You've used all ${p.downloads} PDF downloads on the ${p.name} plan.</p><div class="foot"><button class="btn ghost" data-action="close-modal">Not now</button><a class="btn" href="#pricing" data-action="close-modal">Upgrade</a></div>`); return; }
      S.plan.downloadsUsed++; save(); toast("PDF download counted", `${S.plan.downloadsUsed} of ${p.downloads ?? "unlimited"} used. The PDF file itself is generated by Credenza's server in the live app.`);
    },
    "gitex-again": () => { T.gitex = null; render(); },
  };
  function folderModal(f) {
    const colors = ["#008081", "#7c3aed", "#0ea5e9", "#f59e0b", "#ef4444", "#16a34a"];
    modal(`${mHead("folder", f ? "Edit folder" : "Create folder")}<form class="stack" data-form="folder" ${f ? `data-id="${f.id}"` : ""} novalidate>${fld("Folder name", inp("name", "e.g. Transcripts", f?.name || ""), true, "name")}${fld("Description", inp("description", "Optional", f?.description || ""))}
      <div class="field"><span class="label">Colour</span><div class="row">${colors.map((c, i) => `<label style="cursor:pointer"><input type="radio" name="color" value="${c}" ${(f ? f.color === c : i === 0) ? "checked" : ""} class="sr"><span style="display:block;width:28px;height:28px;border-radius:50%;background:${c};border:3px solid #fff;box-shadow:0 0 0 1px var(--line)" class="sw"></span></label>`).join("")}</div></div>
      <div class="foot"><button type="button" class="btn ghost" data-action="close-modal">Cancel</button><button class="btn" type="submit">${f ? "Save" : "Create Folder"}</button></div></form>`);
    const sync = () => $$("#modal input[name=color]").forEach((r) => (r.nextElementSibling.style.boxShadow = r.checked ? "0 0 0 2px #008081" : "0 0 0 1px #e2e8f0"));
    $$("#modal input[name=color]").forEach((r) => r.addEventListener("change", sync)); sync();
  }
  const curResume = () => S.resumes.find((x) => x.id === parse().param);
  function editTarget() { if (parse().name === "resume") { const r = curResume(); return { d: r.data, form: $('form[data-form="resume"]') }; } return { d: T.careerDraft, form: $('form[data-form="career"]') }; }
  function keepOpen(k) { if (parse().name === "resume") T.resumeOpen = k; else T.careerOpen = k; }

  document.addEventListener("click", (e) => {
    const sc = e.target.closest("a[data-scroll]");
    if (sc) { e.preventDefault(); document.getElementById(sc.getAttribute("href").slice(1))?.scrollIntoView({ behavior: "smooth" }); return; }
    const a = e.target.closest("[data-action]");
    if (a && a.tagName !== "SELECT" && !(a.tagName === "INPUT" && a.type !== "button")) {
      const fn = ACTIONS[a.dataset.action];
      if (fn) { if (a.tagName === "A") { if (a.dataset.action === "close-modal") { closeModal(); return; } } e.preventDefault(); fn(a, e); return; }
    }
    const g = e.target.closest("[data-go]");
    if (g && !e.target.closest("[data-action]")) {
      if (g.dataset.tab) T.credTab = g.dataset.tab === "external" ? "external" : g.dataset.tab;
      if (g.dataset.go === "credentials" && !g.dataset.tab) T.credTab = "akowe";
      if (g.dataset.open) T.careerOpen = g.dataset.open;
      go(g.dataset.go); return;
    }
    if (!e.target.closest(".who")) $("#avatarMenu")?.classList.remove("open");
    if (e.target.closest("#modal a[href]")) closeModal();
  });
  document.addEventListener("change", (e) => {
    const a = e.target.closest("[data-action]");
    if (!a) return;
    if (a.dataset.action === "cred-filter") { T.credTab = a.value; render(); return; }
    if (["name-changed", "waec-q", "toggle-setting", "toggle-public"].includes(a.dataset.action)) ACTIONS[a.dataset.action](a);
  });
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.dataset.action === "resume-title") { const r = curResume(); r.title = t.value || "Untitled Resume"; save(); return; }
    const f = t.closest('form[data-form="resume"]');
    if (f) { const r = curResume(); readCareerForm(f, r.data); $("#paper").innerHTML = paper(r); clearTimeout(T.rt); T.rt = setTimeout(save, 400); }
    if (t.classList.contains("invalid")) { t.classList.remove("invalid"); const er = t.closest(".field")?.querySelector("[data-err]"); if (er) er.textContent = ""; }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if ($("#modal")) closeModal(); else { $("#avatarMenu")?.classList.remove("open"); document.body.classList.remove("nav-open"); } }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-go][tabindex]")) { e.preventDefault(); e.target.click(); }
  });

  render();
}

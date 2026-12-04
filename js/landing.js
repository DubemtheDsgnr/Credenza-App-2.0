/* Credenza landing page in a clean, grid framed product style.
   Brand palette: primary #008081, secondary #45005D, background #F6FFFF, neutral #60666B, success #008081, error #E44E4E.
   Uses helpers exposed by app.js on window.CZH (icons, escaping, state). */
(function () {
  const H = () => window.CZH;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Data protection and trust marks. Set "logo" to an image path once you have the official file
     and confirmation that Akowe holds that registration or certification. */
  const TRUST = [
    { t: "NDPR", d: "Nigeria Data Protection Regulation", ic: "shieldCheck", logo: "" },
    { t: "NDPA 2023", d: "Nigeria Data Protection Act", ic: "book", logo: "" },
    { t: "Your data rights", d: "Access, correct or delete on request", ic: "lock", logo: "" },
    /* Add { t: "NDPC", d: "Registered with the Nigeria Data Protection Commission", ic: "lock", logo: "assets/trust/ndpc.png" } once registration is confirmed. */
    { t: "NIN check", d: "Identity verified against NIMC records", ic: "fingerprint", logo: "" },
    { t: "Issuer signed", d: "Records signed by the institution", ic: "award", logo: "" },
    { t: "Blockchain", d: "Tamper evident record anchoring", ic: "layers", logo: "" },
  ];
  const FAQ = [
    ["What does Credenza cost?", "Creating a wallet and claiming credentials from the Akowe directory is free. WAEC result and certificate requests, and the Pro and Premium resume plans, are paid services with fees shown before checkout."],
    ["How can an employer confirm a credential is genuine?", "Akowe credentials are issued by the institution and anchored on a blockchain. A share link lets the recipient view the record and its verification status directly."],
    ["My institution is not on the map. What can I do?", "The map shows a selection of institutions in our directory search. If you can't find your school, join the Credential Database Program and our team will contact you."],
    ["Who can see my credentials?", "Only you, unless you create a share link or make your career profile public. Share links can expire and your profile can be made private at any time."],
  ];

  const powered = () => { try { return sessionStorage.getItem("kPowered") === "1"; } catch (e) { return false; } };
  const crest = (s) => `<span class="lg-crest" style="--c:${s.color}">${s.logo ? `<img src="${s.logo}" alt="" loading="lazy">` : `<svg viewBox="0 0 40 46" aria-hidden="true"><path d="M20 1 L38 7 V22 C38 33 30 41 20 45 C10 41 2 33 2 22 V7 Z"/><path class="inner" d="M20 5 L34 10 V22 C34 31 28 37 20 41 C12 37 6 31 6 22 V10 Z"/></svg><b>${s.short}</b>`}</span>`;

  function mapSVG() {
    const N = window.NGA;
    if (!N) return "";
    const { esc } = H();
    const hub = N.hub || { x: 400, y: 330 };
    const hx = hub.x, hy = hub.y;
    return `<svg class="ng-map" viewBox="0 0 ${N.W} ${N.H}" role="img" aria-label="Map of Nigeria showing ${N.schools.length} institutions available in Credenza's directory search">
      <g class="ng-states">${N.states.map((s, i) => `<path class="ng-st" style="--i:${i}" d="${s.d}"><title>${esc(s.name)}</title></path>`).join("")}</g>
      <path class="ng-outline" pathLength="1" d="${N.outline}"/>
      <g class="ng-links">${N.schools.map((s, i) => `<path class="ng-link" style="--i:${i}" pathLength="1" d="M${s.ox} ${s.oy} Q ${(s.ox + hx) / 2} ${Math.min(s.oy, hy) - 70} ${hx} ${hy}"/>`).join("")}</g>
      <g class="ng-hub"><circle cx="${hx}" cy="${hy}" r="30" class="hub-ring"/><circle cx="${hx}" cy="${hy}" r="17" class="hub-core"/><path d="M${hx - 7} ${hy} l5 5 l9 -10" class="hub-check"/></g>
      <g class="ng-true">${N.schools.map((s) => (Math.hypot(s.x - s.ox, s.y - s.oy) > 3 ? `<line x1="${s.ox}" y1="${s.oy}" x2="${s.x}" y2="${s.y}"/><circle cx="${s.ox}" cy="${s.oy}" r="2.5"/>` : "")).join("")}</g>
      <g class="ng-pins">${N.schools.map((s, i) => `<g class="ng-pin" data-i="${i}" style="--i:${i}" transform="translate(${s.x} ${s.y})" tabindex="0" role="button" aria-label="${esc(s.name)}, ${esc(s.city)}">
          <circle class="ping" r="20"/><g class="badge"><circle r="19" class="b-bg" style="fill:${s.color}"/><circle r="15.5" class="b-ring"/><text class="b-txt" y="${s.short.length > 3 ? 3 : 4}" style="font-size:${s.short.length > 3 ? 8.5 : s.short.length > 2 ? 10 : 12}px">${esc(s.short)}</text><image class="b-logo" href="" x="-15" y="-15" width="30" height="30" style="display:none" clip-path="circle(15px)"/></g></g>`).join("")}</g>
    </svg>`;
  }

  /* Hero illustration: a graduate beside an oversized verified certificate, with floating proof chips */
  const heroArt = () => `<svg class="h-art" viewBox="0 0 560 540" role="img" aria-label="Illustration of a graduate holding a phone beside a verified certificate">
    <defs>
      <linearGradient id="haBlob" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9f5f3"/><stop offset="1" stop-color="#efe3f5"/></linearGradient>
      <linearGradient id="haGown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#008081"/><stop offset="1" stop-color="#00595a"/></linearGradient>
      <linearGradient id="haBand" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#008081"/><stop offset="1" stop-color="#45005D"/></linearGradient>
    </defs>
    <path class="ha-blob" fill="url(#haBlob)" d="M300 40c98 6 196 70 220 168 24 99-32 196-118 252-86 57-208 76-300 30C10 444-14 330 20 238 54 146 120 90 186 62c36-15 72-24 114-22z"/>
    <circle cx="470" cy="96" r="6" fill="#45005D" opacity=".5"/><circle cx="62" cy="150" r="4" fill="#008081" opacity=".6"/><circle cx="512" cy="372" r="9" fill="none" stroke="#008081" stroke-width="2" opacity=".5"/>
    <path d="M40 470 Q 280 420 520 470" fill="none" stroke="#bfe0df" stroke-width="2" stroke-dasharray="2 8" stroke-linecap="round"/>
    <ellipse cx="300" cy="488" rx="200" ry="14" fill="#0d1b1e" opacity=".07"/>

    <g class="ha-cert"><g transform="rotate(-5 330 250)">
      <rect x="210" y="110" width="250" height="300" rx="18" fill="#fff" stroke="#d5e6e6"/>
      <rect x="210" y="110" width="250" height="56" rx="18" fill="url(#haBand)"/><rect x="210" y="146" width="250" height="20" fill="url(#haBand)"/>
      <text x="335" y="145" text-anchor="middle" fill="#fff" font-family="Inter,sans-serif" font-size="14" font-weight="700" letter-spacing="2">CERTIFICATE</text>
      <rect x="250" y="190" width="170" height="10" rx="5" fill="#e6efef"/>
      <rect x="275" y="212" width="120" height="14" rx="7" fill="#0d1b1e" opacity=".85"/>
      <rect x="240" y="242" width="190" height="7" rx="3.5" fill="#e6efef"/><rect x="255" y="258" width="160" height="7" rx="3.5" fill="#e6efef"/><rect x="270" y="274" width="130" height="7" rx="3.5" fill="#e6efef"/>
      <path d="M244 360 q14 -18 28 0 t28 0" fill="none" stroke="#60666B" stroke-width="2" stroke-linecap="round"/><rect x="240" y="370" width="70" height="2" fill="#cfdcdc"/>
      <g class="ha-seal"><path d="M392 360 l-10 40 l14 -8 l8 14 l6 -38z M414 360 l10 40 l-14 -8 l-8 14 l-6 -38z" fill="#45005D" opacity=".85"/>
        <circle cx="403" cy="350" r="28" fill="#45005D"/><circle cx="403" cy="350" r="21" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 3"/>
        <path d="M393 351 l7 7 l13 -15" fill="none" stroke="#008081" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>
    </g></g>

    <g class="ha-person">
      <path d="M118 478 l6 -110 h20 l-2 110z M156 478 l-2 -110 h20 l8 110z" fill="#1d2a33"/>
      <path d="M112 482 h34 v-10 h-26z M158 482 h36 l-6 -10 h-30z" fill="#0d1b1e"/>
      <path d="M100 384 C100 300 112 252 150 246 C188 252 202 300 200 384 Z" fill="url(#haGown)"/>
      <path d="M134 250 l16 30 l16 -30" fill="none" stroke="#008081" stroke-width="3" stroke-linejoin="round"/>
      <rect x="140" y="222" width="20" height="28" rx="8" fill="#7a4a2b"/>
      <ellipse cx="150" cy="200" rx="30" ry="33" fill="#8d5a36"/>
      <path d="M121 196 c0 -26 14 -40 30 -40 c18 0 30 14 30 36 c-10 -12 -26 -16 -40 -14 c-8 2 -14 8 -20 18z" fill="#1b1310"/>
      <circle cx="140" cy="203" r="2.6" fill="#1b1310"/><circle cx="162" cy="203" r="2.6" fill="#1b1310"/>
      <path d="M142 216 q9 7 18 0" fill="none" stroke="#1b1310" stroke-width="2.2" stroke-linecap="round"/>
      <g class="ha-cap"><path d="M106 162 l46 -20 l46 20 l-46 20z" fill="#45005D"/><path d="M124 170 v16 c16 10 40 10 56 0 v-16 l-28 12z" fill="#2c0040"/>
        <path d="M152 162 l34 10 v26" fill="none" stroke="#f2c14e" stroke-width="2.5" stroke-linecap="round"/><circle cx="186" cy="200" r="4" fill="#f2c14e"/></g>
      <path d="M194 286 C206 318 220 326 236 318" fill="none" stroke="#006b6c" stroke-width="20" stroke-linecap="round"/>
      <g class="ha-phone" transform="rotate(-8 246 300)"><rect x="226" y="262" width="40" height="72" rx="8" fill="#0d1b1e"/><rect x="230" y="268" width="32" height="60" rx="5" fill="#fff"/>
        <rect x="234" y="274" width="24" height="12" rx="3" fill="#008081"/><rect x="234" y="292" width="24" height="5" rx="2.5" fill="#e6efef"/><rect x="234" y="302" width="18" height="5" rx="2.5" fill="#e6efef"/><circle cx="246" cy="318" r="5" fill="#008081"/></g>
      <circle cx="238" cy="320" r="10" fill="#8d5a36"/>
      <path d="M104 300 C88 330 92 360 110 372" fill="none" stroke="#006b6c" stroke-width="20" stroke-linecap="round"/>
    </g>

    <g class="ha-plant"><path d="M478 478 h44 l-6 -34 h-32z" fill="#45005D"/><path d="M500 444 C496 410 476 398 462 400 C470 414 484 426 500 444 M500 444 C504 404 522 388 538 390 C530 410 516 428 500 444 M500 444 C500 420 500 400 504 380" fill="#008081" stroke="#006b6c" stroke-width="2"/></g>

    <g class="ha-chip c1"><rect x="372" y="54" width="158" height="52" rx="14" fill="#fff" stroke="#d5e6e6"/><circle cx="398" cy="80" r="13" fill="#e3f2f2"/><path d="M392 80 l4 4 l8 -9" fill="none" stroke="#008081" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><text x="420" y="77" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="#0d1b1e">Verified</text><text x="420" y="93" font-family="Inter,sans-serif" font-size="10.5" fill="#60666B">Issuer signature valid</text></g>
    <g class="ha-chip c2"><rect x="28" y="286" width="132" height="50" rx="14" fill="#fff" stroke="#d5e6e6"/><rect x="40" y="298" width="26" height="26" rx="8" fill="#f3e9f7"/><text x="53" y="315" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#45005D">A1</text><text x="76" y="307" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#0d1b1e">WAEC result</text><text x="76" y="322" font-family="Inter,sans-serif" font-size="10.5" fill="#60666B">Mathematics</text></g>
    <g class="ha-chip c3"><rect x="400" y="430" width="0" height="0"/><g transform="translate(26 400)"><rect width="140" height="46" rx="23" fill="#0d1b1e"/><circle cx="23" cy="23" r="12" fill="#008081"/><path d="M18 23 a5 5 0 0 1 10 0 v4 h-10z M20 23 v-3 a3 3 0 0 1 6 0 v3" fill="none" stroke="#fff" stroke-width="1.8"/><text x="44" y="28" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="#fff">NIN matched</text></g></g>
    <g class="ha-chip c4"><g transform="translate(470 210)"><circle r="30" fill="#fff" stroke="#d5e6e6"/><path d="M0 -16 l14 6 v8 c0 10 -6 17 -14 20 c-8 -3 -14 -10 -14 -20 v-8z" fill="#008081"/><path d="M-6 0 l4 4 l8 -9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g></g>
  </svg>`;

  /* Small product mockups used inside bento cards */
  const mockClaim = (I) => `<div class="mk mk-claim"><div class="mk-h">${I("search", "sm")}<span>Tobenna Nwosu · University of Benin · 2018</span></div>
    <div class="mk-res"><span class="mk-av">${I("grad", "sm")}</span><span><b>NWOSU TOBENNA</b><small>BSc Computer Science</small></span><em class="ok">Match</em></div>
    <div class="mk-res dim"><span class="mk-av">${I("grad", "sm")}</span><span><b>NWOSU TOBENNA K.</b><small>BSc Physics</small></span></div>
    <div class="mk-btn">Claim credential</div></div>`;
  const mockSlip = (I) => `<div class="mk mk-slip"><div class="mk-band"><img src="assets/waec.webp" alt=""><b>WAEC · SSCE MAY/JUNE 2012</b></div>${[["English Language", "B3"], ["Mathematics", "A1"], ["Physics", "B2"], ["Economics", "A1"]].map(([s, g]) => `<div class="mk-row"><span>${s}</span><b>${g}</b></div>`).join("")}<div class="mk-stamp">${I("checkCircle", "sm")} Verified result</div></div>`;
  const mockShare = (I) => `<div class="mk mk-share"><div class="mk-url">${I("lock", "sm")}<span>credenza.akowe.app/share/7Kq2xd</span><em>Copy</em></div><div class="mk-kv"><span>Expires</span><b>In 7 days</b></div><div class="mk-kv"><span>Access</span><b>View and verify</b></div><div class="mk-kv"><span>Views</span><b>3</b></div></div>`;
  const mockNin = (I) => `<div class="mk mk-nin"><div class="mk-field"><small>NIN</small><b>•••• ••• 4821</b></div><div class="mk-meter"><i></i></div><div class="mk-kv"><span>Name match</span><b class="g">92%</b></div><div class="mk-stamp">${I("fingerprint", "sm")} Identity verified</div></div>`;
  const mockResume = () => `<div class="mk mk-cv"><b>TOBENNA NWOSU</b><small>Software Engineer · Abuja</small><i style="width:90%"></i><i style="width:70%"></i><h6>EDUCATION</h6><i style="width:80%"></i><i style="width:55%"></i><h6>EXPERIENCE</h6><i style="width:85%"></i><i style="width:65%"></i><i style="width:75%"></i></div>`;

  function render() {
    const { I, esc, S } = H();
    const st = S();
    const go = st.session ? "dashboard" : "signup";
    const N = window.NGA || { schools: [] };
    return `<div class="s">
    <a class="s-banner" href="#waec">${I("sparkle", "sm")} WAEC results can now be verified and stored in your wallet. <span>Learn more ${I("arrowR", "sm")}</span></a>
    <header class="s-nav" id="sNav"><div class="s-wrap s-nav-in">
      <a href="#home" class="s-logo"><img src="assets/logo.png" alt="Akowe Credenza"></a>
      <nav class="s-links" aria-label="Website"><a href="#s-how" data-scroll>How it works</a><a href="#s-products" data-scroll>Features</a><a href="#s-schools" data-scroll>Schools</a><a href="#s-app" data-scroll>Mobile app</a><a href="#s-faq" data-scroll>FAQ</a></nav>
      <div class="s-nav-cta">${st.session ? `<a class="s-btn" href="#dashboard">Dashboard ${I("right", "sm")}</a>` : `<a class="s-btn ghost" href="#login">Sign in</a><a class="s-btn" href="#signup">Get started ${I("right", "sm")}</a>`}</div>
    </div></header>

    <section class="s-hero ${powered() ? "on" : ""}" id="kHero">
      <div class="h-dark">
      <canvas class="s-ribbon" id="sRibbon" aria-hidden="true"></canvas>
      <div class="h-aura" aria-hidden="true"><i></i><i></i><i></i></div>
      ${powered() ? "" : `<div class="k-gate" id="kGate"><div class="kg-in">
          <span class="kg-brand">Akowe Credenza</span>
          <button class="kg-power" id="kPower" aria-label="Power on and verify credentials">
            <svg class="kg-ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" class="kg-track"/><circle cx="60" cy="60" r="54" class="kg-prog" pathLength="1"/></svg>
            <svg class="kg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8"/><path d="M6.6 6.6a8 8 0 1 0 10.8 0"/></svg>
            <svg class="kg-done" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
          </button>
          <p class="kg-title" id="kGateTitle">Tap the power button<br>to verify credentials</p>
          <p class="kg-status" id="kGateStatus" role="status" aria-live="polite">Press to begin</p>
          <div class="kg-load" aria-hidden="true"><div class="kg-bar"><i id="kGateBar"></i></div><span id="kGatePct">0%</span></div>
          <button class="kg-skip" data-kskip>Skip intro</button></div></div>`}
      <div class="hx-in" id="hxIn">
        <div class="hx-decor" aria-hidden="true">
          <div class="hx-d d1" data-depth="18"><span class="hx-cert"><i class="band"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><b class="seal">${I("check", "sm")}</b></span></div>
          <div class="hx-d d2" data-depth="-14"><span class="hx-chip">${I("checkCircle", "sm")}<span><b>Verified</b><small>Issuer signature valid</small></span></span></div>
          <div class="hx-d d3" data-depth="24"><span class="hx-round cap">${I("grad")}</span></div>
          <div class="hx-d d4" data-depth="-20"><span class="hx-chip grade"><em>A1</em><span><b>WAEC result</b><small>Mathematics</small></span></span></div>
          <div class="hx-d d5" data-depth="12"><span class="hx-pill">${I("fingerprint", "sm")} NIN matched</span></div>
          <div class="hx-d d6" data-depth="-10"><span class="hx-round shield">${I("shieldCheck")}</span></div>
        </div>
        <p class="hx-eyebrow"><span class="kd"></span> Digital credential wallet by Akowe</p>
        <h1 class="hx-h1">Your academic records,<br><span class="hl">verified<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M3 14 C 50 4, 120 2, 197 10"/></svg></span> and ready to share.</h1>
        <p class="hx-lead">Keep your degree, WAEC result and certificates in one wallet. Share a single link and employers see they are genuine.</p>
        <div class="hx-ctas"><a class="s-btn lg" href="#${go}">Get started free ${I("right", "sm")}</a><a class="s-btn lg ghost" href="#waec-certificate">${I("award", "sm")} Request WAEC certificate</a></div>
        <div class="h-proof">${["Free to start", "NDPR aligned", "Issuer signed records"].map((t) => `<span>${I("checkCircle", "sm")} ${t}</span>`).join("")}</div>
      </div>
      </div>
    </section>

    <section class="s-logos" aria-label="Institutions you can search on Credenza">
      ${[N.schools.slice(0, 9), N.schools.slice(9)].map((row, r) => `<div class="lg-row ${r ? "rev" : ""}"><div class="lg-track">${[0, 1].map((dup) => row.map((sc) => `<a class="lg-item" href="${sc.url}" target="_blank" rel="noopener" ${dup ? 'aria-hidden="true" tabindex="-1"' : ""} title="Visit the ${esc(sc.name)} website">${crest(sc)}<span class="lg-name">${esc(sc.name)}</span><svg class="lg-ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></a>`).join("")).join("")}</div></div>`).join("")}
    </section>

    <section class="s-sec s-how" id="s-how"><div class="s-wrap">
      <div class="s-center reveal-k"><p class="s-eyebrow">How it works</p><h2 class="s-h2"><span class="dark">Verified credentials in three simple steps.</span></h2></div>
      <ol class="s-steps">${[["fileUser", "Create your free wallet", "Sign up with your email, then confirm who you are with your NIN. It takes about two minutes."], ["search", "Add your credentials", "Find your degree in the Akowe directory and claim it, or request your WAEC result and certificate."], ["shieldCheck", "Share verified proof", "Send one secure link. Employers and schools see the record and that it is genuine, no photocopies needed."]].map(([ic, t, d], i) => `<li class="reveal-k" style="--i:${i}"><span class="st-n">${i + 1}</span><span class="st-i">${I(ic)}</span><b>${t}</b><p>${d}</p></li>`).join("")}</ol>
    </div></section>

    <section class="s-sec" id="s-products"><div class="s-wrap">
      <div class="reveal-k"><p class="s-eyebrow">Features</p><h2 class="s-h2"><span class="dark">Everything you need in one wallet.</span> <span class="tone">Each feature is checked against the institution that issued the record.</span></h2></div>
      <div class="s-bento">
        <article class="s-card c-claim reveal-k"><div class="sc-txt"><h3>Claim records from the Akowe directory</h3><p>Search with the name on your certificate and claim matching records in minutes.</p></div>${mockClaim(I)}<a class="sc-go" href="#${st.session ? "claim" : "signup"}">Claim a credential ${I("arrowR", "sm")}</a></article>
        <article class="s-card c-waec reveal-k"><div class="sc-txt"><h3>Request WAEC results and certificates</h3><p>Verified results land in your wallet. Certificate requests are tracked to completion.</p></div>${mockSlip(I)}<a class="sc-go" href="#waec">WAEC services ${I("arrowR", "sm")}</a></article>
        <article class="s-card c-share reveal-k"><div class="sc-txt"><h3>Share proof in one link</h3><p>Expiring, revocable links replace attachments and forged copies.</p></div>${mockShare(I)}<a class="sc-go" href="#${go}">Share credentials ${I("arrowR", "sm")}</a></article>
        <article class="s-card c-nin reveal-k"><div class="sc-txt"><h3>Verify your identity once</h3><p>Your NIN confirms every claimed record really belongs to you.</p></div>${mockNin(I)}<a class="sc-go" href="#${go}">Verify identity ${I("arrowR", "sm")}</a></article>
        <article class="s-card c-cv reveal-k"><div class="sc-txt"><h3>Build a resume from verified records</h3><p>Classic and modern templates, live preview and optional AI help.</p></div>${mockResume()}<a class="sc-go" href="#${st.session ? "resumes" : "signup"}">Resume builder ${I("arrowR", "sm")}</a></article>
      </div>
    </div></section>

    <section class="s-app" id="s-app"><div class="s-wrap s-appgrid">
      <div class="reveal-k"><p class="s-eyebrow">Credenza mobile app</p><h2 class="s-h2 sm"><span class="dark">Your credentials, in your pocket.</span> <span class="tone">Everything in the web wallet, built for your phone.</span></h2>
        <ul class="s-feat">${[["award", "WAEC Services", "Request, receive and store WAEC results and certificates."], ["search", "Claim Credentials", "Search the public directory and claim your records."], ["file", "Recent Credentials", "See what you opened last, with time stamps."]].map(([ic, t, d], i) => `<li data-el="${i}"><span class="sf-ic">${I(ic, "sm")}</span><span><b>${t}</b><small>${d}</small></span></li>`).join("")}</ul></div>
      <div class="s-appstage ui reveal-k" id="sAppStage" role="img" aria-label="Elements of the Credenza mobile app: greeting, credential counts, WAEC Services, Claim Credentials, recent credentials and the tab bar">
        <div class="s-appglow" aria-hidden="true"></div>
        <div class="ui-col">
          <div class="ui-card ui-hello" style="--f:0"><b>Hello David,</b><small>Manage and access your credentials securely.</small></div>
          <div class="ui-card ui-waec" data-el="0" style="--f:1"><div class="uw-h"><img src="assets/waec.webp" alt=""><b>WAEC Services</b></div><p>Request, receive, and securely store your WAEC results and certificates in one place. Keep your academic credentials safe and always available.</p><span class="ui-btn light">Access WAEC Services</span></div>
          <div class="ui-card ui-recent" data-el="2" style="--f:2"><b class="ui-t">Recent Credentials</b>${[0, 1].map(() => `<div class="ur-row"><span class="ur-ic">${I("file", "sm")}</span><span><b>Bsc Certificate</b><small>Last Viewed: 8th January, 2:00pm WAT</small></span></div>`).join("")}</div>
        </div>
        <div class="ui-col shift">
          <div class="ui-card ui-stats" style="--f:3"><div><span class="us-ic">${I("file", "sm")}</span><small>Total External Credentials</small><b>1</b></div><div><span class="us-dot"></span><small>Verified</small><b>3</b></div></div>
          <div class="ui-card ui-claim" data-el="1" style="--f:4"><b>Claim Credentials</b><p>Search our public directory of verified credentials to verify your academic credentials.</p><span class="ui-btn">Claim Your Credential</span></div>
          <div class="ui-card ui-tabs" style="--f:5"><span class="on">${I("grid", "sm")}<small>Dashboard</small></span><span>${I("file", "sm")}<small>Credentials</small></span><span>${I("gear", "sm")}<small>Settings</small></span></div>
        </div>
      </div>
    </div></section>

    <section class="s-purple" id="s-schools"><div class="s-wrap">
      <div class="s-phead reveal-k"><p class="s-eyebrow light">Schools on Credenza</p><h2 class="s-h2 light">Making every Nigerian credential verifiable.</h2><a class="s-btn white" href="#${st.session ? "claim" : "signup"}">Search for your record ${I("right", "sm")}</a></div>
      <div class="k-mapgrid">
        <div class="k-mapwrap reveal-k" id="kMap">${mapSVG()}<div class="k-tip" id="kTip" role="status" aria-live="polite"><span class="kt-badge"></span><div><b></b><small></small></div></div></div>
        <aside class="k-schools reveal-k"><h3>Find your school</h3><p>A selection of the institutions you can search on Credenza. Hover or tap a school to see it on the map.</p>
          <div class="k-slist">${N.schools.map((s, i) => `<div class="k-srow"><button class="k-school" data-i="${i}">${s.logo ? `<span class="ks-b has-logo"><img src="${s.logo}" alt="" loading="lazy"></span>` : `<span class="ks-b" style="background:${s.color}">${esc(s.short)}</span>`}<span><b>${esc(s.name)}</b><small>${esc(s.city)}</small></span></button><a class="k-site" href="${s.url}" target="_blank" rel="noopener" aria-label="Visit the ${esc(s.name)} website">${esc(s.url.replace(/^https?:\/\/(www\.)?/, ""))} <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></a></div>`).join("")}</div></aside>
      </div>
    </div></section>

    <section class="s-sec s-burst-sec"><div class="s-wrap">
      <h2 class="s-h2 reveal-k"><span class="dark">Built for every stage of the academic journey.</span> <span class="tone">From secondary school results to postgraduate degrees, one record that follows you.</span></h2>
      <div class="s-aud">${[["grad", "Graduates and job seekers", "Keep every certificate in one verified wallet and apply with proof employers can check.", "Create your wallet", `#${go}`], ["school", "Schools and institutions", "Digitise archived graduation lists and stop answering verification requests by hand.", "Join the Database Program", `#${st.session ? "claim-database-program" : "signup"}`], ["brief", "Employers and admissions", "Open a share link and see the record and its verification status in seconds.", "How verification works", "#s-security"]].map(([ic, t, d, c, h]) => `<a class="s-audc reveal-k" href="${h}" ${h.startsWith("#s-") ? "data-scroll" : ""}><span class="sa-ic">${I(ic)}</span><b>${t}</b><p>${d}</p><span class="sa-go">${c} ${I("right", "sm")}</span></a>`).join("")}</div>
      <div class="s-stats reveal-k">${[[`${N.schools.length}`, "Featured institutions on the map"], ["3", "Credential types: degrees, WAEC, certificates"], ["1 link", "To share and verify a record"]].map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join("")}</div>
    </div></section>

    <section class="s-sec s-security" id="s-security"><div class="s-wrap s-secgrid">
      <div class="reveal-k"><h2 class="s-h2 sm"><span class="dark">Security and privacy by default.</span> <span class="tone">Your records are visible only to you until you choose to share them.</span></h2>
        <div class="s-trust">${TRUST.map((b) => `<div class="st-item">${b.logo ? `<img src="${b.logo}" alt="${esc(b.t)}">` : `<span class="st-ic">${I(b.ic, "sm")}</span>`}<span><b>${esc(b.t)}</b><small>${esc(b.d)}</small></span></div>`).join("")}</div></div>
      <div class="s-verify reveal-k" id="sVerify" aria-label="Animation: a recipient opens a share link and the credential is verified" role="img">
        <div class="sv-url">${I("lock", "sm")}<span class="typed" data-text="credenza.akowe.app/share/7Kq2xd"></span></div>
        <div class="sv-card"><div class="sv-top"><span class="mk-av">${I("grad", "sm")}</span><div><b>Bachelor of Science</b><small>Computer Science · University of Benin</small></div></div>
          <div class="sv-rows"><span><small>Holder</small>Tobenna Nwosu</span><span><small>Class</small>Second Class Upper</span><span><small>Issued</small>November 2018</span></div>
          <div class="sv-check"><span class="spin"></span>Checking issuer record</div><div class="sv-ok">${I("shieldCheck", "sm")} Verified by Akowe · issuer signature valid</div></div>
      </div>
    </div></section>

    <section class="s-sec s-faqsec" id="s-faq"><div class="s-wrap s-faq">
      <h2 class="s-h2 sm reveal-k"><span class="dark">Questions?</span> <span class="tone">We have answers.</span></h2>
      <div class="s-acc reveal-k">${FAQ.map(([q, a], i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
    </div></section>

    <section class="s-cta"><div class="s-cta-band reveal-k"><div class="cta-grid">
      <div class="cta-copy">
        <p class="cta-kicker"><span class="kd"></span> Get started today</p>
        <h2 class="s-cta-h">Your certificates, <span>verified</span> and ready to share.</h2>
        <p class="cta-sub">Create a free wallet in about two minutes. Claim your degree, add your WAEC result and send proof to anyone with one link.</p>
        <div class="s-ctas"><a class="s-btn lg mint" href="#${go}">Create your free wallet ${I("right", "sm")}</a><a class="s-btn lg line" href="#waec-certificate">${I("award", "sm")} Request WAEC certificate</a></div>
        <ul class="cta-ticks">${["No payment details needed", "Web and mobile app", "NDPR aligned"].map((t) => `<li>${I("checkCircle", "sm")} ${t}</li>`).join("")}</ul>
      </div>
      <div class="cta-art" aria-hidden="true">
        <div class="ca-ring"></div>
        <div class="ca-card ca-waec"><div class="cw-h"><img src="assets/waec.webp" alt=""><span><b>WAEC SSCE</b><small>May/June 2012</small></span></div>${[["English Language", "B3"], ["Mathematics", "A1"], ["Physics", "B2"]].map(([a, g]) => `<div class="cw-r"><span>${a}</span><b>${g}</b></div>`).join("")}</div>
        <div class="ca-card ca-degree"><div class="cd-band"><span>${I("grad", "sm")}</span><b>University of Benin</b></div>
          <div class="cd-body"><small>Bachelor of Science</small><b>Computer Science</b><div class="cd-kv"><span><small>Holder</small>Tobenna Nwosu</span><span><small>Class</small>Second Class Upper</span></div>
          <div class="cd-foot"><span class="cd-ok">${I("shieldCheck", "sm")} Verified by issuer</span><span class="cd-seal">${I("check", "sm")}</span></div></div></div>
        <div class="ca-chip ca-link">${I("lock", "sm")}<span>credenza.akowe.app/s/7Kq2xd</span><em>Copied</em></div>
        <div class="ca-chip ca-nin">${I("fingerprint", "sm")} NIN matched</div>
      </div>
    </div></div></section>

    <footer class="s-foot"><div class="s-wrap">
      <form class="s-news" id="kNews" novalidate><div><b>Get product updates</b><small>New features and WAEC service news, once a month at most.</small></div><div class="kn-row"><input class="input" type="email" name="email" placeholder="you@example.com" aria-label="Email address" autocomplete="email"><button class="s-btn mint" type="submit">Subscribe</button></div><p class="kn-msg" role="status" aria-live="polite"></p></form>
      <div class="sf-top"><div><img src="assets/logo.png" alt="Akowe Credenza" class="sf-logo"><p>Part of the Akowe platform for credentialing and digital identity. Credenza adheres to NDPR standards for data security and privacy.</p></div>
        <div><b>Products</b><a href="#${go}">Credential wallet</a><a href="#${st.session ? "claim" : "signup"}">Claim a credential</a><a href="#waec">WAEC services</a><a href="#${st.session ? "resumes" : "signup"}">Resume builder</a></div>
        <div><b>Company</b><a href="#s-schools" data-scroll>Schools</a><a href="#s-app" data-scroll>Mobile app</a><a href="#gitex">GITEX Nigeria</a></div>
        <div><b>Support</b><a href="#s-faq" data-scroll>FAQ</a><a href="#waec-certificate">WAEC certificate</a><a href="mailto:dpo@akowe.app">dpo@akowe.app</a></div>
        <div><b>Legal</b><a href="#terms">Terms and conditions</a><a href="#privacy">Privacy policy</a></div></div>
      <div class="sf-bot"><span>© ${new Date().getFullYear()} Credenza. All rights reserved.</span><span>An Akowe product</span></div>
    </div></footer>
    </div>`;
  }

  let cleanup = null;
  function after() {
    if (cleanup) cleanup();
    let reduce = false; try { reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
    const offs = [], timers = [];
    const on = (t, ev, fn, o) => { if (!t) return; t.addEventListener(ev, fn, o); offs.push(() => t.removeEventListener(ev, fn, o)); };
    const count = (el) => { if (el.dataset.done) return; el.dataset.done = 1; const to = +el.dataset.kcount; if (reduce) { el.textContent = to.toLocaleString(); return; } const t0 = performance.now(); const st = (t) => { const k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))).toLocaleString(); if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); };
    const typeIn = (el) => { if (!el) return; const txt = el.dataset.text; if (reduce) { el.textContent = txt; return; } let i = 0; el.textContent = ""; const iv = setInterval(() => { el.textContent = txt.slice(0, ++i); if (i >= txt.length) clearInterval(iv); }, 40); offs.push(() => clearInterval(iv)); };

    /* gradient ribbon (hero) and radiating burst (audiences) */
    const COLS = [[0, 128, 129], [0, 128, 129], [30, 72, 112], [69, 0, 93], [69, 0, 93]];
    const mix = (k) => { const p = k * (COLS.length - 1), i = Math.min(COLS.length - 2, Math.floor(p)), f = p - i; return COLS[i].map((c, j) => Math.round(c + (COLS[i + 1][j] - c) * f)); };
    const canvasLoop = (cv, draw) => {
      if (!cv) return;
      const ctx = cv.getContext("2d"); let W = 0, Hh = 0, raf = 0, t = 0;
      const size = () => { const r = cv.getBoundingClientRect(); W = cv.width = Math.max(1, r.width * devicePixelRatio); Hh = cv.height = Math.max(1, r.height * devicePixelRatio); };
      size(); on(window, "resize", size);
      const tick = () => { t += 0.004; ctx.clearRect(0, 0, W, Hh); draw(ctx, W, Hh, t); if (!reduce) raf = requestAnimationFrame(tick); };
      tick(); offs.push(() => cancelAnimationFrame(raf));
    };
    canvasLoop($("#sRibbon"), (ctx, W, Hh, t) => {
      const n = 70, d = devicePixelRatio;
      ctx.save(); ctx.translate(W * .62, -Hh * .08); ctx.rotate(.42);
      for (let i = 0; i < n; i++) {
        const k = i / (n - 1), [r, g, b] = mix(k);
        ctx.strokeStyle = `rgba(${r},${g},${b},${.55 - Math.abs(k - .5) * .5})`; ctx.lineWidth = 1.4 * d;
        ctx.beginPath();
        let first = true;
        for (let x = -W * .3; x <= W * 1.1; x += 12 * d) {
          const y = i * 4.2 * d + Math.sin(x / (260 * d) + t * 3 + k * 2.2) * 60 * d + Math.sin(x / (120 * d) - t * 2 + i * .05) * 18 * d;
          if (first) { ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    });
    canvasLoop($("#sBurst"), (ctx, W, Hh, t) => {
      const cx = W / 2, cy = Hh, n = 180, d = devicePixelRatio;
      for (let i = 0; i < n; i++) {
        const a = Math.PI + (i / (n - 1)) * Math.PI;
        const len = Hh * (.55 + .4 * Math.abs(Math.sin(i * 12.9898 + t * 2.2)));
        const [r, g, b] = mix(Math.abs(Math.sin(i * .37)) * .95);
        const ex = cx + Math.cos(a) * len, ey = cy + Math.sin(a) * len;
        const grd = ctx.createLinearGradient(cx, cy, ex, ey);
        grd.addColorStop(0, `rgba(${r},${g},${b},0)`); grd.addColorStop(.4, `rgba(${r},${g},${b},.55)`); grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.strokeStyle = grd; ctx.lineWidth = (i % 9 === 0 ? 2 : 1) * d;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
      }
    });

    /* reveal on scroll */
    const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; const t = e.target; t.classList.add("k-in"); io.unobserve(t);
      $$("[data-kcount]", t).forEach(count);
      if (t.id === "kMap") startMap();
      if (t.id === "sVerify") playVerify(t);
    }), { threshold: .15 }) : null;
    $$(".reveal-k").forEach((el) => (io ? io.observe(el) : el.classList.add("k-in")));

    /* nav */
    const nav = $("#sNav");
    const onScroll = () => nav?.classList.toggle("solid", scrollY > 30);
    on(window, "scroll", onScroll, { passive: true }); onScroll();

    /* power on intro */
    const heroEl = $("#kHero"), gate = $("#kGate");
    const heroCounts = () => $$("#kHero [data-kcount]").forEach(count);
    const powerOn = (instant) => {
      if (!heroEl || heroEl.classList.contains("on")) return;
      try { sessionStorage.setItem("kPowered", "1"); } catch (e) {}
      const finish = () => { heroEl.classList.add("on"); heroEl.classList.remove("booting"); document.documentElement.classList.remove("gate-lock"); heroCounts(); timers.push(setTimeout(() => gate && gate.remove(), 1100)); };
      if (instant || reduce) { finish(); return; }
      heroEl.classList.add("booting");
      const bar = $("#kGateBar"), pct = $("#kGatePct"), t0 = performance.now(), D = 2100;
      const fill = (t) => { const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3); if (bar) bar.style.transform = `scaleX(${e})`; if (pct) pct.textContent = Math.round(e * 100) + "%"; if (k < 1 && heroEl.classList.contains("booting")) requestAnimationFrame(fill); };
      requestAnimationFrame(fill);
      const stEl = $("#kGateStatus"), ttl = $("#kGateTitle");
      ["Connecting to the Akowe directory", "Checking issuer signatures", "Credentials verified"].forEach((t, i) => timers.push(setTimeout(() => { if (stEl) stEl.textContent = t; if (i === 2) { heroEl.classList.add("verified"); if (ttl) ttl.textContent = "Welcome to Credenza"; } }, 250 + i * 650)));
      timers.push(setTimeout(finish, 2300));
    };
    if (gate) {
      document.documentElement.classList.add("gate-lock"); scrollTo(0, 0);
      offs.push(() => document.documentElement.classList.remove("gate-lock"));
      on($("#kPower"), "click", () => powerOn(false));
      on(gate, "click", (e) => { if (e.target.closest("[data-kskip]")) powerOn(true); });
      timers.push(setTimeout(() => { const b = $("#kPower"); if (b && scrollY < 50) b.focus({ preventScroll: true }); }, 400));
    } else heroCounts();


    /* hero decor follows the pointer a little */
    const hx = $("#hxIn");
    if (hx && !reduce) {
      on(hx, "pointermove", (e) => { const r = hx.getBoundingClientRect(); const dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
        $$(".hx-d", hx).forEach((d) => { const k = +d.dataset.depth; d.style.translate = `${dx * k}px ${dy * k}px`; }); });
    }

    /* animated web app: claim, verify, share, then loop */
    const app = $("#sApp"), steps = $("#apSteps");
    let demoStarted = false;
    function startDemo() {
      if (!app || demoStarted) return; demoStarted = true;
      const cur = $(".ap-cursor", app), stat = (k) => $(`[data-ap="${k}"]`, app);
      const T = (ms, fn) => timers.push(setTimeout(fn, ms));
      const phase = (n) => { app.dataset.phase = n; $$("li", steps).forEach((li) => li.classList.toggle("on", +li.dataset.p === n)); $$("li", steps).forEach((li) => li.classList.toggle("done", +li.dataset.p < n)); };
      const move = (sel) => { const t = $(sel, app); if (!t || !cur) return; const b = app.getBoundingClientRect(), r = t.getBoundingClientRect(); cur.style.transform = `translate(${r.left - b.left + r.width * .55}px, ${r.top - b.top + r.height * .55}px)`; };
      const click = (sel) => { cur.classList.remove("tap"); void cur.offsetWidth; cur.classList.add("tap"); const t = $(sel, app); if (t) { t.classList.add("pressed"); T(220, () => t.classList.remove("pressed")); } };
      const type = (el, ms) => { const txt = el.dataset.text; let i = 0; el.textContent = ""; const step = Math.max(25, ms / txt.length); const iv = setInterval(() => { el.textContent = txt.slice(0, ++i); if (i >= txt.length) clearInterval(iv); }, step); offs.push(() => clearInterval(iv)); };
      const bump = (el, to) => { const from = +el.textContent; const t0 = performance.now(); const f = (t) => { const k = Math.min(1, (t - t0) / 700); el.textContent = Math.round(from + (to - from) * k); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); el.classList.add("up"); T(900, () => el.classList.remove("up")); };
      const reset = () => { app.className = "s-browser ap"; stat("a").textContent = 3; stat("v").textContent = 5; $(".ap-type", app).textContent = ""; $(".ap-ltype", app).textContent = ""; $(".ap-copy", app).textContent = "Copy"; phase(0); };
      if (reduce) { reset(); app.classList.add("x-added"); stat("a").textContent = 4; stat("v").textContent = 6; phase(3); return; }
      const run = () => {
        reset();
        cur.style.transform = `translate(${app.offsetWidth * .55}px, ${app.offsetHeight * .6}px)`;
        T(600, () => move(".ap-claim"));
        T(1600, () => { click(".ap-claim"); phase(1); });
        T(1900, () => app.classList.add("x-modal"));
        T(2400, () => type($(".ap-type", app), 1100));
        T(3700, () => app.classList.add("x-results"));
        T(4300, () => move(".ap-go"));
        T(5200, () => { click(".ap-go"); app.classList.add("x-checking"); phase(2); });
        T(6800, () => { app.classList.remove("x-checking"); app.classList.add("x-verified"); });
        T(7800, () => { app.classList.remove("x-modal", "x-results", "x-verified"); app.classList.add("x-added", "x-toast"); bump(stat("a"), 4); bump(stat("v"), 6); });
        T(9300, () => { app.classList.remove("x-toast"); move(".ap-sharebtn"); });
        T(10300, () => { click(".ap-sharebtn"); const sb = $(".ap-sharebtn", app), pp = $(".ap-pop", app); if (sb && pp) { const ar = app.getBoundingClientRect(), r = sb.getBoundingClientRect(); pp.style.top = (r.bottom - ar.top + 10) + "px"; } app.classList.add("x-pop"); phase(3); type($(".ap-ltype", app), 900); });
        T(11500, () => move(".ap-copy"));
        T(12300, () => { click(".ap-copy"); $(".ap-copy", app).textContent = "Copied"; app.classList.add("x-copied"); });
        T(14000, () => app.classList.remove("x-pop"));
        T(15200, () => app.classList.add("x-fade"));
        T(15800, run);
      };
      run();
    }
    if (heroEl && heroEl.classList.contains("on")) T0(startDemo); else { const mo = new MutationObserver(() => { if (heroEl.classList.contains("on")) { mo.disconnect(); T0(startDemo); } }); if (heroEl) { mo.observe(heroEl, { attributes: true, attributeFilter: ["class"] }); offs.push(() => mo.disconnect()); } }
    function T0(fn) { timers.push(setTimeout(fn, reduce ? 0 : 1500)); }

    /* logo grid cycles through featured schools */
    const N = window.NGA;
    const grid = $("#sLogoGrid");
    if (grid && N && !reduce) {
      let next = 6, slot = 0;
      const iv = setInterval(() => {
        const cell = $(`[data-slot="${slot}"]`, grid); if (!cell) return;
        const sc = N.schools[next % N.schools.length];
        cell.classList.add("out");
        timers.push(setTimeout(() => { cell.innerHTML = `<span class="lg-item">${crest(sc)}<span class="lg-name">${H().esc(sc.name.replace(/,.*$/, ""))}</span></span>`; cell.classList.remove("out"); }, 400));
        next++; slot = (slot + 1) % 6;
      }, 1800);
      offs.push(() => clearInterval(iv));
    }

    /* app section focus */
    const stage = $("#sAppStage");
    const focusEl = (n) => { $$(".s-feat li").forEach((x) => x.classList.toggle("on", x.dataset.el === n)); $$(".ui-card[data-el]", stage || document).forEach((c) => c.classList.toggle("on", c.dataset.el === n)); };
    on($(".s-feat"), "pointerover", (e) => { const li = e.target.closest("li"); if (li) focusEl(li.dataset.el); });
    on(stage, "pointerover", (e) => { const c = e.target.closest(".ui-card[data-el]"); if (c) focusEl(c.dataset.el); });
    if (stage && !reduce) { let k = 0; const iv = setInterval(() => { if (stage.matches(":hover") || $(".s-feat")?.matches(":hover")) return; focusEl(String(k++ % 3)); }, 2600); offs.push(() => clearInterval(iv)); }

    /* verification demo */
    function playVerify(el) {
      const run = () => { el.dataset.state = "typing"; typeIn($(".typed", el)); if (reduce) { el.dataset.state = "ok"; return; } timers.push(setTimeout(() => (el.dataset.state = "checking"), 1500), setTimeout(() => (el.dataset.state = "ok"), 3200)); };
      run(); if (!reduce) { const iv = setInterval(run, 9000); offs.push(() => clearInterval(iv)); }
    }

    /* newsletter (kept in this browser only) */
    const news = $("#kNews");
    on(news, "submit", (e) => { e.preventDefault(); const v = news.email.value.trim(); const msg = $(".kn-msg", news); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { msg.textContent = "Enter a valid email address."; msg.className = "kn-msg err"; return; } msg.textContent = `Thanks. ${v} is on the list.`; msg.className = "kn-msg ok"; news.reset(); });

    /* map */
    let mapStarted = false, cycle = null;
    function startMap() {
      if (mapStarted) return; mapStarted = true;
      const wrap = $("#kMap"); if (!wrap || !N) return;
      wrap.classList.add("play");
      const tip = $("#kTip");
      /* optional real logos: add a file to assets/schools/ and set that school's "logo" path in js/nigeria.js */
      N.schools.forEach((s, i) => { if (!s.logo) return; const img = new Image(); img.onload = () => { const el = $(`.ng-pin[data-i="${i}"] .b-logo`); if (el) { el.setAttribute("href", img.src); el.style.display = ""; const pin = el.closest(".ng-pin"); pin.classList.add("has-logo"); }  }; img.src = s.logo; });
      const show = (i, sticky) => {
        const s = N.schools[i]; if (!s || !tip) return;
        $$(".ng-pin").forEach((p) => p.classList.toggle("hot", +p.dataset.i === i));
        $$(".k-school").forEach((b) => b.classList.toggle("hot", +b.dataset.i === i));
        tip.querySelector("b").textContent = s.name; tip.querySelector("small").textContent = `${s.city} · searchable on Credenza`;
        const kb = tip.querySelector(".kt-badge"); kb.classList.toggle("has-logo", !!s.logo); if (s.logo) { kb.innerHTML = `<img src="${s.logo}" alt="">`; } else { kb.textContent = s.short; kb.style.background = s.color; }
        const pin = $(`.ng-pin[data-i="${i}"]`), r = wrap.getBoundingClientRect(), pr = pin.getBoundingClientRect();
        const x = pr.left - r.left + pr.width / 2, y = pr.top - r.top;
        const tw = tip.offsetWidth || 230; tip.style.left = Math.max(tw / 2 + 10, Math.min(r.width - tw / 2 - 10, x)) + "px"; tip.style.top = Math.max(80, y) + "px";
        tip.classList.add("on");
        if (sticky) { clearInterval(cycle); cycle = null; }
      };
      timers.push(setTimeout(() => { show(0); if (!reduce) { let i = 1; cycle = setInterval(() => { show(i % N.schools.length); i++; }, 2600); } }, reduce ? 0 : 3200));
      on(wrap, "pointerover", (e) => { const p = e.target.closest(".ng-pin"); if (p) show(+p.dataset.i, true); });
      on(wrap, "focusin", (e) => { const p = e.target.closest(".ng-pin"); if (p) show(+p.dataset.i, true); });
      const list = $(".k-slist");
      ["pointerover", "focusin", "click"].forEach((ev) => on(list, ev, (e) => { const b = e.target.closest(".k-school"); if (b) show(+b.dataset.i, true); }));
      offs.push(() => clearInterval(cycle));
    }
    if (!io) { $$("[data-kcount]").forEach(count); startMap(); }

    cleanup = () => { offs.forEach((f) => f()); timers.forEach(clearTimeout); cleanup = null; };
  }
  window.LANDING = { render, after, cleanup: () => cleanup && cleanup() };
})();

/* Credenza landing page: layout and motion inspired by modern fintech sites.
   Uses helpers exposed by app.js on window.CZH (icons, escaping, state). */
(function () {
  const H = () => window.CZH;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const TABS = {
    graduates: { t: "Graduates and job seekers", d: "Keep every certificate you've earned in one verified wallet, and share proof with employers and schools in a single link.", f: ["Claim records from the Akowe directory", "Request and store WAEC results", "Share expiring verification links", "Build a resume from verified records"], card: [["BSc Industrial Mathematics", "Covenant University", "Verified"], ["WAEC SSCE 2014", "9 subjects", "Verified"], ["Share link", "Opened by recruiter", "Live"]] },
    institutions: { t: "Schools and institutions", d: "Issue tamper proof records your graduates can carry for life, and cut the cost of answering verification requests by hand.", f: ["Digitise archived graduation lists", "Issue records anchored on a blockchain", "Join the Credential Database Program", "Reduce manual verification requests"], card: [["Class of 2019 list", "1,248 records", "Imported"], ["Yearbook digitisation", "Faculty of Science", "In progress"], ["Verification requests", "This month", "Automated"]] },
    employers: { t: "Employers and admissions teams", d: "Confirm a candidate's qualifications in seconds. Open the link, see the record, and see its verification status against the issuer.", f: ["One click verification, no account needed", "Issuer checked on every view", "Expiring and revocable access", "Fewer forged certificates in your pipeline"], card: [["Candidate: A. Okafor", "BA English, UI 2020", "Verified"], ["Candidate: E. Eze", "BEng, UNN 2017", "Verified"], ["Candidate: T. Adeyemi", "BSc Economics, UNILAG", "Checking"]] },
  };
  const SERVICES = {
    Wallet: [["file", "Credential wallet", "Degrees, transcripts and certificates in folders you control."], ["folder", "Folders", "Group records by school, level or purpose."], ["upload", "External uploads", "Add certificates from other issuers for verification."], ["shieldCheck", "Status at a glance", "Every record shows whether it is verified or pending."]],
    Claim: [["search", "Directory search", "Search records by the name on your certificate."], ["fingerprint", "NIN identity check", "Confirm the record is yours against NIMC data."], ["pencil", "Name changes", "Submit evidence if your name changed after graduation."], ["layers", "Database Program", "Help digitise records for schools not yet listed."]],
    WAEC: [["award", "Result requests", "Request your verified WAEC or GCE result."], ["search", "Exam number retrieval", "Forgot your number? We can retrieve it."], ["scroll", "Certificate requests", "Request your certificate and track it to completion."], ["clock", "Application Center", "Follow each request from payment to OTP to done."]],
    Sharing: [["share", "Secure links", "Share a record with anyone, no attachments needed."], ["clock", "Expiry controls", "Links expire after 7 days, 30 days, or never."], ["eye", "View only access", "Choose whether recipients can verify or just view."], ["lock", "Revocable", "Turn off access whenever you want."]],
    Career: [["fileUser", "Career profile", "Education, experience, skills and projects in one place."], ["globe", "Public profile", "A shareable profile backed by verified credentials."], ["scroll", "Resume builder", "Classic and modern templates with live preview."], ["sparkle", "AI suggestions", "Optional help writing a stronger summary."]],
  };
  /* Data protection and trust marks. Set "logo" to an image path once you have the official file
     and confirmation that Akowe holds that registration or certification. */
  const TRUST = [
    { t: "NDPR", d: "Nigeria Data Protection Regulation", ic: "shieldCheck", logo: "" },
    { t: "NDPA 2023", d: "Nigeria Data Protection Act", ic: "book", logo: "" },
    { t: "Your data rights", d: "Access, correct or delete on request", ic: "lock", logo: "" },
    /* Add { t: "NDPC", d: "Registered with the Nigeria Data Protection Commission", logo: "assets/trust/ndpc.png" } once registration is confirmed. */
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
  const crest = (s) => `<span class="lg-crest" style="--c:${s.color}">${s.logo ? `<img src="${s.logo}" alt="" loading="lazy">` : `<svg viewBox="0 0 40 46" aria-hidden="true"><path d="M20 1 L38 7 V22 C38 33 30 41 20 45 C10 41 2 33 2 22 V7 Z"/><path class="in" d="M20 5 L34 10 V22 C34 31 28 37 20 41 C12 37 6 31 6 22 V10 Z"/></svg><b>${s.short}</b>`}</span>`;
  function mapSVG() {
    const N = window.NGA;
    if (!N) return "";
    const { esc } = H();
    const hub = N.hub || { x: 400, y: 330 };
    const hx = hub.x, hy = hub.y;
    return `<svg class="ng-map" viewBox="0 0 ${N.W} ${N.H}" role="img" aria-label="Map of Nigeria showing ${N.schools.length} institutions available in Credenza's directory search">
      <defs><filter id="ngShadow" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#003b3b" flood-opacity=".35"/></filter></defs>
      <g class="ng-states" filter="url(#ngShadow)">${N.states.map((s, i) => `<path class="ng-st" style="--i:${i}" d="${s.d}"><title>${esc(s.name)}</title></path>`).join("")}</g>
      <path class="ng-outline" pathLength="1" d="${N.outline}"/>
      <g class="ng-links">${N.schools.map((s, i) => `<path class="ng-link" style="--i:${i}" pathLength="1" d="M${s.ox} ${s.oy} Q ${(s.ox + hx) / 2} ${Math.min(s.oy, hy) - 70} ${hx} ${hy}"/>`).join("")}</g>
      <g class="ng-hub"><circle cx="${hx}" cy="${hy}" r="30" class="hub-ring"/><circle cx="${hx}" cy="${hy}" r="17" class="hub-core"/><path d="M${hx - 7} ${hy} l5 5 l9 -10" class="hub-check"/></g>
      <g class="ng-true">${N.schools.map((s) => (Math.hypot(s.x - s.ox, s.y - s.oy) > 3 ? `<line x1="${s.ox}" y1="${s.oy}" x2="${s.x}" y2="${s.y}"/><circle cx="${s.ox}" cy="${s.oy}" r="2.5"/>` : "")).join("")}</g>
      <g class="ng-pins">${N.schools.map((s, i) => `<g class="ng-pin" data-i="${i}" style="--i:${i}" transform="translate(${s.x} ${s.y})" tabindex="0" role="button" aria-label="${esc(s.name)}, ${esc(s.city)}">
          <circle class="ping" r="20"/><g class="badge"><circle r="19" class="b-bg" style="fill:${s.color}"/><circle r="15.5" class="b-ring"/><text class="b-txt" y="${s.short.length > 3 ? 3 : 4}" style="font-size:${s.short.length > 3 ? 8.5 : s.short.length > 2 ? 10 : 12}px">${esc(s.short)}</text><image class="b-logo" href="" x="-15" y="-15" width="30" height="30" style="display:none" clip-path="circle(15px)"/></g></g>`).join("")}</g>
    </svg>`;
  }

  function render() {
    const { I, esc, S } = H();
    const st = S();
    const go = st.session ? "dashboard" : "signup";
    const N = window.NGA || { schools: [] };
    const tab = (k, on) => `<button class="k-tab ${on ? "on" : ""}" role="tab" aria-selected="${on}" data-ktab="${k}">${esc(TABS[k].t.split(" ")[0])}</button>`;
    return `<div class="k">
    <div class="k-progress" id="kProgress" aria-hidden="true"></div>
    <header class="k-nav" id="kNav"><div class="k-nav-in">
      <a href="#home" class="k-logo"><img src="assets/logo.png" alt="Akowe Credenza"></a>
      <nav aria-label="Website"><a href="#k-wallet" data-scroll>Product</a><a href="#k-app" data-scroll>Mobile app</a><a href="#k-schools" data-scroll>Schools</a><a href="#k-services" data-scroll>Services</a><a href="#k-security" data-scroll>Security</a><a href="#k-faq" data-scroll>FAQ</a></nav>
      <div class="k-nav-cta">${st.session ? `<a class="k-btn sm" href="#dashboard">Dashboard</a>` : `<a class="k-link" href="#login">Log in</a><a class="k-btn sm ghost" href="#signup">Sign up</a><a class="k-btn sm" href="#waec-certificate">Request WAEC</a>`}</div></div></header>

    <section class="k-hero ${powered() ? "on" : ""}" id="kHero">
      <canvas class="k-stars" id="kStars" aria-hidden="true"></canvas><div class="k-spot" aria-hidden="true"></div>
      ${powered() ? "" : `<div class="k-gate" id="kGate">
        <div class="kg-in">
          <span class="kg-brand">Akowe Credenza</span>
          <button class="kg-power" id="kPower" aria-label="Power on and verify credentials">
            <svg class="kg-ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" class="kg-track"/><circle cx="60" cy="60" r="54" class="kg-prog" pathLength="1"/></svg>
            <svg class="kg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8"/><path d="M6.6 6.6a8 8 0 1 0 10.8 0"/></svg>
            <svg class="kg-done" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
          </button>
          <p class="kg-title" id="kGateTitle">Tap the power button<br>to verify credentials</p>
          <p class="kg-status" id="kGateStatus" role="status" aria-live="polite">Press to begin</p>
          <button class="kg-skip" data-kskip>Skip intro</button>
        </div>
      </div>`}
      <div class="k-hero-in">
        <a class="k-chip" href="#k-schools" data-scroll><span class="dot"></span>New: find your school on the map ${I("arrowR", "sm")}</a>
        <h1 class="k-h1"><span class="w">The</span> <span class="w">home</span> <span class="w">for</span> <span class="w">verified</span><br><span class="w">academic</span> <span class="w grad">credentials</span></h1>
        <p class="k-sub">Store, claim and share degrees, WAEC results and certificates on the web and on your phone. Employers and institutions confirm authenticity in a single click.</p>
        <div class="k-ctas"><a class="k-btn lg light" href="#${go}">Get started ${I("arrowR", "sm")}</a><a class="k-btn lg outline" href="#k-app" data-scroll>See the mobile app</a></div>
      </div>
      <div class="k-stage">
        <div class="k-console" aria-label="Sample Credenza wallet overview on the web" role="img">
          <div class="kc-top"><div><small>CREDENTIALS VERIFIED · SAMPLE DATA</small><b><span data-kcount="1284">0</span></b></div><div class="kc-pill">${I("cal", "sm")} Last 12 months</div></div>
          <div class="kc-tiles">${[["grad", "Degrees", 642], ["award", "WAEC results", 388], ["scroll", "Certificates", 191], ["file", "Transcripts", 63]].map(([ic, t, n]) => `<div><span class="kc-ic">${I(ic, "sm")}</span><small>${t}</small><b data-kcount="${n}">0</b></div>`).join("")}</div>
          <div class="kc-chart"><svg viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="kcg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#12b5b0" stop-opacity=".45"/><stop offset="1" stop-color="#12b5b0" stop-opacity="0"/></linearGradient></defs><path class="kc-area" d="M0 100 C60 92 90 70 140 74 S230 40 290 52 S380 20 440 30 S540 8 600 12 V120 H0Z" fill="url(#kcg)"/><path class="kc-line" pathLength="1" d="M0 100 C60 92 90 70 140 74 S230 40 290 52 S380 20 440 30 S540 8 600 12"/></svg></div>
        </div>
        <figure class="k-phone p1"><img src="assets/app/dashboard-1.webp" alt="Credenza mobile app dashboard with WAEC Services and recent credentials" width="880" height="1912"></figure>
        <figure class="k-phone p2"><img src="assets/app/dashboard-2.webp" alt="Credenza mobile app dashboard with a Claim Credentials card" width="880" height="1912"></figure>
      </div>
    </section>

    <section class="k-logos" aria-label="Institutions and data protection standards">
      <p class="k-logos-h">Search records from institutions across Nigeria, protected to national data standards</p>
      <div class="lg-row" aria-label="Featured institutions"><div class="lg-track">${[0, 1].map((dup) => N.schools.map((sc) => `<span class="lg-item" ${dup ? 'aria-hidden="true"' : ""}>${crest(sc)}<span class="lg-name">${esc(sc.name)}</span></span>`).join("")).join("")}</div></div>
      <div class="lg-row rev" aria-label="Data protection and trust standards"><div class="lg-track">${[0, 1, 2].map((dup) => TRUST.map((b) => `<span class="lg-item trust" ${dup ? 'aria-hidden="true"' : ""}>${b.logo ? `<img class="lg-tlogo" src="${b.logo}" alt="${esc(b.t)}" loading="lazy">` : `<span class="lg-shield">${I(b.ic, "sm")}</span>`}<span class="lg-tt"><b>${esc(b.t)}</b><small>${esc(b.d)}</small></span></span>`).join("")).join("")}</div></div>
    </section>

    <section class="k-sec" id="k-wallet"><div class="k-in">
      <div class="k-head c reveal-k"><h2 class="k-h2">One wallet for every<br>academic journey</h2><p>Whether you're a graduate, a school or an employer, Credenza gives you the same trusted record, from the same source.</p></div>
      <div class="k-tabs reveal-k" role="tablist" aria-label="Audiences"><span class="k-tab-ind" aria-hidden="true"></span>${Object.keys(TABS).map((k, i) => tab(k, i === 0)).join("")}</div>
      <div class="k-split reveal-k" id="kTabBody">${tabBody("graduates")}</div>
    </div></section>

    <section class="k-app" id="k-app"><div class="k-in k-appgrid">
      <div class="reveal-k"><span class="k-eyebrow light">Credenza mobile app</span><h2 class="k-h2 light">Your credentials,<br>in your pocket</h2><p>Everything from the web wallet, built for your phone. Check your verified records, request WAEC services and claim credentials from anywhere.</p>
        <ul class="k-appfeat">${[["award", "WAEC Services", "Request, receive and store WAEC results and certificates."], ["search", "Claim Credentials", "Search the public directory and claim your records."], ["file", "Recent Credentials", "See what you opened last, with time stamps."]].map(([ic, t, d], i) => `<li data-shot="${i === 1 ? 2 : 1}"><span class="kf-ic">${I(ic, "sm")}</span><span><b>${t}</b><small>${d}</small></span></li>`).join("")}</ul></div>
      <div class="k-appstage reveal-k">
        <div class="k-appglow" aria-hidden="true"></div>
        <figure class="k-phone big a1"><img src="assets/app/dashboard-1.webp" alt="Credenza mobile app: Hello David dashboard with WAEC Services card and recent credentials" width="880" height="1912" loading="lazy"></figure>
        <figure class="k-phone big a2"><img src="assets/app/dashboard-2.webp" alt="Credenza mobile app: dashboard showing the Claim Credentials card" width="880" height="1912" loading="lazy"></figure>
        <span class="k-callout c1">${I("check", "sm")} Verified records at a glance</span>
        <span class="k-callout c2">${I("award", "sm")} WAEC in one tap</span>
      </div>
    </div></section>

    <section class="k-sec k-verify" id="k-verify"><div class="k-in">
      <div class="k-vhead reveal-k"><div><h2 class="k-h2 xl">Verify anywhere,<br>trust everywhere</h2></div><div><p>Your record travels with you. Send a link to an employer in Lagos or an admissions office abroad, and they see it checked against the issuing institution the moment they open it.</p><a class="k-btn" href="#${go}">Create your wallet ${I("arrowR", "sm")}</a></div></div>
      <div class="k-routes reveal-k" aria-label="Examples of credentials being verified by recipients" role="img">
        <svg class="k-road" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true"><path id="kRoad" d="M-20 240 C 200 240 260 80 470 90 S 760 250 930 170 S 1120 40 1220 60"/><path class="dash" d="M-20 240 C 200 240 260 80 470 90 S 760 250 930 170 S 1120 40 1220 60"/></svg>
        <span class="k-runner r1"></span><span class="k-runner r2"></span><span class="k-runner r3"></span>
        ${[["Covenant University", "Employer, Lagos", "BSc Degree", "c1"], ["University of Ibadan", "Graduate school, London", "BA English", "c2"], ["WAEC", "Admissions, Accra", "SSCE Result", "c3"]].map(([a, b, c, k]) => `<div class="k-route ${k}"><div class="kr-top"><small>${c}</small><span class="kr-ok">${I("check", "sm")} Verified</span></div><b>${a} ${I("arrowR", "sm")} ${b}</b><small class="kr-sub">Issuer check passed</small></div>`).join("")}
      </div>
      <div class="k-stats reveal-k">
        <div><b><span data-kcount="${(window.CREDENZA_INSTITUTIONS || []).length}">0</span>+</b><span>Institutions in<br>directory search</span></div>
        <div><b><span data-kcount="${N.schools.length}">0</span></b><span>Featured institutions<br>on the map</span></div>
        <div><b>1</b><span>Link to share<br>and verify</span></div>
        <div><b>NDPR</b><span>Data protection<br>standard</span></div>
      </div>
    </div></section>

    <section class="k-mission" id="k-schools"><div class="k-in">
      <h2 class="k-mega reveal-k">On a mission to make every Nigerian credential verifiable.</h2>
      <div class="k-mapgrid">
        <div class="k-mapwrap reveal-k" id="kMap">${mapSVG()}<div class="k-tip" id="kTip" role="status" aria-live="polite"><span class="kt-badge"></span><div><b></b><small></small></div></div></div>
        <aside class="k-schools reveal-k"><span class="k-eyebrow">Institutions on the map</span><h3>Find your school</h3><p>A selection of the ${(window.CREDENZA_INSTITUTIONS || []).length}+ institutions you can search on Credenza. Hover or tap a school to see it on the map.</p>
          <div class="k-slist">${N.schools.map((s, i) => `<button class="k-school" data-i="${i}"><span class="ks-b" style="background:${s.color}">${esc(s.short)}</span><span><b>${esc(s.name)}</b><small>${esc(s.city)}</small></span></button>`).join("")}</div>
          <a class="k-btn dark" href="#${st.session ? "claim" : "signup"}">Search for your record ${I("arrowR", "sm")}</a></aside>
      </div>
    </div></section>

    <section class="k-sec" id="k-services"><div class="k-in">
      <div class="k-head split reveal-k"><h2 class="k-h2 xl">Multiple services.<br>One wallet.</h2><p>Each service works on its own and works better together: claim a degree, add your WAEC result, then share both from the same profile.</p></div>
      <div class="k-tabs pills reveal-k" role="tablist" aria-label="Services"><span class="k-tab-ind" aria-hidden="true"></span>${Object.keys(SERVICES).map((k, i) => `<button class="k-tab ${i === 0 ? "on" : ""}" role="tab" aria-selected="${i === 0}" data-ksvc="${k}">${k}</button>`).join("")}</div>
      <div class="k-grid4 reveal-k" id="kSvcBody">${svcBody("Wallet")}</div>
    </div></section>

    <section class="k-dark" id="k-security"><div class="k-in k-secgrid">
      <div class="reveal-k"><span class="k-eyebrow light">Security and privacy</span><h2 class="k-h2 light">Protection you can rely on</h2><p>Your records are only visible to you until you choose to share. Every share link can expire, and every view is checked against the issuing institution.</p>
        <div class="k-badges">${[["lock", "NDPR compliant"], ["fingerprint", "NIN identity checks"], ["shieldCheck", "Issuer signed records"], ["clock", "Expiring links"]].map(([ic, t]) => `<span>${I(ic, "sm")}${t}</span>`).join("")}</div></div>
      <div class="k-shareui reveal-k" aria-label="Sample share link settings" role="img">
        <div class="ks-h"><span class="mf">${I("share", "sm")}</span><div><b>Share credential</b><small>BSc Industrial Mathematics</small></div></div>
        <div class="ks-link">${I("lock", "sm")}<span>credenza.akowe.app/share/7Kq2xd</span><em>Copy</em></div>
        <div class="ks-row"><span>Link expires</span><b>In 7 days</b></div>
        <div class="ks-row"><span>Access</span><b>View and verify</b></div>
        <div class="ks-row"><span>Views</span><b><span data-kcount="3">0</span> · last 2h ago</b></div>
        <div class="ks-toggle"><span>Allow access</span><i class="on"></i></div>
      </div>
    </div></section>

    <section class="k-sec" id="k-faq"><div class="k-in k-faq">
      <div class="reveal-k"><h2 class="k-h2">Questions,<br>answered</h2><p class="k-muted">Can't find what you need? Contact support from your dashboard.</p></div>
      <div class="k-acc reveal-k">${FAQ.map(([q, a], i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
    </div></section>

    <section class="k-cta"><div class="k-in"><div class="k-cta-card reveal-k"><div class="k-cta-glow" aria-hidden="true"></div>
      <h2 class="k-h2 light">Let's make your credentials<br>work for you</h2><p>Create a free wallet in minutes and claim your verified records from the Akowe directory.</p>
      <div class="k-ctas"><a class="k-btn lg light" href="#${go}">Get started ${I("arrowR", "sm")}</a><a class="k-btn lg outline" href="#login">Log in</a></div></div>
      <form class="k-news reveal-k" id="kNews" novalidate><div><b>Stay in the loop</b><p class="k-muted">Product updates and new institutions, once a month.</p></div><div class="kn-row"><input class="input" type="email" name="email" placeholder="you@example.com" aria-label="Email address" autocomplete="email"><button class="k-btn" type="submit">Subscribe</button></div><p class="kn-msg" role="status" aria-live="polite"></p></form>
      <div class="k-res">${[["book", "Help centre", "Guides for claiming and sharing", "#k-faq"], ["shieldCheck", "Verify a credential", "Open a shared link to check it", "#k-verify"], ["award", "WAEC certificate", "Request without an account", "#waec-certificate"], ["mail", "Data protection", "dpo@akowe.app", "mailto:dpo@akowe.app"]].map(([ic, t, d, h]) => `<a class="k-rc reveal-k" href="${h}" ${h.startsWith("#k-") ? "data-scroll" : ""}><span class="kr-ic">${I(ic, "sm")}</span><b>${t}</b><small>${d}</small><span class="kr-go">${I("arrowR", "sm")}</span></a>`).join("")}</div>
    </div></section>

    <footer class="k-foot"><div class="k-in">
      <div class="kf-top"><div><img src="assets/logo.png" alt="Akowe Credenza" class="kf-logo"><p>Part of the Akowe platform for credentialing and digital identity. Credenza adheres to NDPR standards for data security and privacy.</p></div>
        <div><b>Product</b><a href="#signup">Create account</a><a href="#login">Log in</a><a href="#k-services" data-scroll>Services</a><a href="#k-schools" data-scroll>Schools</a></div>
        <div><b>Services</b><a href="#waec-certificate">WAEC certificate</a><a href="#${st.session ? "claim" : "signup"}">Claim a credential</a><a href="#gitex">GITEX Nigeria</a></div>
        <div><b>Legal</b><a href="#terms">Terms and conditions</a><a href="#privacy">Privacy policy</a><a href="mailto:dpo@akowe.app">dpo@akowe.app</a></div></div>
      <div class="kf-bot"><span>© ${new Date().getFullYear()} Credenza. All rights reserved.</span><span>An Akowe product</span></div>
    </div></footer>
    </div>`;
  }
  function tabBody(k) {
    const { I, esc } = H();
    const t = TABS[k];
    return `<div class="k-visual"><div class="kv-blob" aria-hidden="true"></div><div class="kv-cards">${t.card.map(([a, b, c], i) => `<div class="kv-card" style="--d:${i}"><span class="mf">${I(["file", "award", "share"][i], "sm")}</span><span><b>${esc(a)}</b><small>${esc(b)}</small></span><em class="${/Checking|progress/.test(c) ? "warn" : ""}">${esc(c)}</em></div>`).join("")}</div></div>
      <div class="k-panel"><h3>${esc(t.t)}</h3><p>${esc(t.d)}</p><ul>${t.f.map((x, i) => `<li style="--d:${i}">${I("checkCircle", "sm")}${esc(x)}</li>`).join("")}</ul></div>`;
  }
  function svcBody(k) {
    const { I, esc } = H();
    return SERVICES[k].map(([ic, t, d], i) => `<div class="k-tile" style="--d:${i}"><span class="kt-ic">${I(ic)}</span><b>${esc(t)}</b><p>${esc(d)}</p></div>`).join("");
  }

  let cleanup = null;
  function after() {
    if (cleanup) cleanup();
    let reduce = false; try { reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
    const offs = [];
    const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); offs.push(() => t.removeEventListener(ev, fn, o)); };
    const timers = [];

    /* counters */
    const count = (el) => { const to = +el.dataset.kcount; if (reduce) { el.textContent = to.toLocaleString(); return; } const t0 = performance.now(); const st = (t) => { const k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))).toLocaleString(); if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); };

    /* reveal on scroll */
    const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; e.target.classList.add("in"); io.unobserve(e.target); $$("[data-kcount]", e.target).forEach(count); if (e.target.id === "kMap" || e.target.contains($("#kMap"))) startMap(); }), { threshold: .15 }) : null;
    $$(".reveal-k").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
    if (!io) { $$("[data-kcount]").forEach(count); startMap(); }

    /* nav + progress */
    const nav = $("#kNav"), bar = $("#kProgress");
    const onScroll = () => { const h = document.documentElement; nav?.classList.toggle("solid", h.scrollTop > 40); if (bar) bar.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; };
    on(window, "scroll", onScroll, { passive: true }); onScroll();

    /* starfield */
    const cv = $("#kStars");
    if (cv && !reduce) {
      const ctx = cv.getContext("2d"); let W, Hh, stars, raf;
      const size = () => { const r = cv.getBoundingClientRect(); W = cv.width = r.width * devicePixelRatio; Hh = cv.height = r.height * devicePixelRatio; stars = Array.from({ length: Math.round(r.width / 6) }, () => ({ x: Math.random() * W, y: Math.random() * Hh, r: Math.random() * 1.3 * devicePixelRatio + .2, a: Math.random(), s: Math.random() * .015 + .004, v: Math.random() * .12 + .02 })); };
      size(); on(window, "resize", size);
      const tick = () => { ctx.clearRect(0, 0, W, Hh); for (const s of stars) { s.a += s.s; s.y -= s.v; if (s.y < 0) s.y = Hh; const o = .25 + Math.abs(Math.sin(s.a)) * .75; ctx.fillStyle = `rgba(190,245,240,${o})`; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.3); ctx.fill(); } raf = requestAnimationFrame(tick); };
      tick(); offs.push(() => cancelAnimationFrame(raf));
    }
    /* spotlight follows pointer in hero */
    const hero = $("#kHero");
    if (hero && !reduce) on(hero, "pointermove", (e) => { const r = hero.getBoundingClientRect(); hero.style.setProperty("--sx", ((e.clientX - r.left) / r.width) * 100 + "%"); hero.style.setProperty("--sy", ((e.clientY - r.top) / r.height) * 100 + "%"); });

    /* power on intro */
    const heroEl = $("#kHero"), gate = $("#kGate");
    const revealConsole = () => { $$("#kHero [data-kcount]").forEach(count); };
    const powerOn = (instant) => {
      if (!heroEl || heroEl.classList.contains("on")) return;
      try { sessionStorage.setItem("kPowered", "1"); } catch (e) {}
      const finish = () => { heroEl.classList.add("on"); heroEl.classList.remove("booting"); revealConsole(); timers.push(setTimeout(() => gate && gate.remove(), 1100)); };
      if (instant || reduce) { finish(); return; }
      heroEl.classList.add("booting");
      const st = $("#kGateStatus"), ttl = $("#kGateTitle");
      const steps = ["Connecting to the Akowe directory", "Checking issuer signatures", "Credentials verified"];
      steps.forEach((t, i) => timers.push(setTimeout(() => { if (st) st.textContent = t; if (i === 2) { heroEl.classList.add("verified"); if (ttl) ttl.innerHTML = "Welcome to Credenza"; } }, 250 + i * 650)));
      timers.push(setTimeout(finish, 2300));
    };
    if (gate) {
      on($("#kPower"), "click", () => powerOn(false));
      on(gate, "click", (e) => { if (e.target.closest("[data-kskip]")) powerOn(true); });
      on(document, "keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && document.activeElement === document.body && !heroEl.classList.contains("on")) { e.preventDefault(); powerOn(false); } });
      timers.push(setTimeout(() => { const b = $("#kPower"); if (b && scrollY < 50) b.focus({ preventScroll: true }); }, 400));
    } else revealConsole();
    /* phones in the app section swap focus when a feature is hovered */
    const appStage = $(".k-appstage");
    if (appStage) on($(".k-appfeat"), "pointerover", (e) => { const li = e.target.closest("li"); if (!li) return; appStage.dataset.focus = li.dataset.shot; $$(".k-appfeat li").forEach((x) => x.classList.toggle("on", x === li)); });

    /* tabs with sliding indicator */
    const wireTabs = (sel, attr, bodySel, fn) => {
      const wrap = $(sel); if (!wrap) return;
      const ind = $(".k-tab-ind", wrap);
      const place = () => { const b = $(".k-tab.on", wrap); if (b && ind) { ind.style.width = b.offsetWidth + "px"; ind.style.transform = `translateX(${b.offsetLeft}px)`; } };
      place(); on(window, "resize", place); timers.push(setTimeout(place, 400));
      on(wrap, "click", (e) => { const b = e.target.closest(".k-tab"); if (!b) return; $$(".k-tab", wrap).forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); }); place(); const body = $(bodySel); body.classList.remove("swap"); void body.offsetWidth; body.innerHTML = fn(b.getAttribute(attr)); body.classList.add("swap"); });
    };
    wireTabs("#k-wallet .k-tabs", "data-ktab", "#kTabBody", tabBody);
    wireTabs("#k-services .k-tabs", "data-ksvc", "#kSvcBody", svcBody);

    /* newsletter (kept in this browser only) */
    const news = $("#kNews");
    if (news) on(news, "submit", (e) => { e.preventDefault(); const v = news.email.value.trim(); const msg = $(".kn-msg", news); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { msg.textContent = "Enter a valid email address."; msg.className = "kn-msg err"; return; } msg.textContent = `Thanks. ${v} is on the list.`; msg.className = "kn-msg ok"; news.reset(); });

    /* map */
    let mapStarted = false, cycle = null;
    function startMap() {
      if (mapStarted) return; mapStarted = true;
      const wrap = $("#kMap"); if (!wrap) return;
      wrap.classList.add("play");
      const N = window.NGA, tip = $("#kTip");
      /* optional real logos: add a file to assets/schools/ and set that school's "logo" path in js/nigeria.js */
      N.schools.forEach((s, i) => { if (!s.logo) return; const img = new Image(); img.onload = () => { const el = $(`.ng-pin[data-i="${i}"] .b-logo`); if (el) { el.setAttribute("href", img.src); el.style.display = ""; } }; img.src = s.logo; });
      const show = (i, sticky) => {
        const s = N.schools[i]; if (!s || !tip) return;
        $$(".ng-pin").forEach((p) => p.classList.toggle("hot", +p.dataset.i === i));
        $$(".k-school").forEach((b) => b.classList.toggle("hot", +b.dataset.i === i));
        tip.querySelector("b").textContent = s.name; tip.querySelector("small").textContent = `${s.city} · searchable on Credenza`;
        const kb = tip.querySelector(".kt-badge"); kb.textContent = s.short; kb.style.background = s.color;
        const pin = $(`.ng-pin[data-i="${i}"]`), r = wrap.getBoundingClientRect(), pr = pin.getBoundingClientRect();
        let x = pr.left - r.left + pr.width / 2, y = pr.top - r.top;
        const tw = tip.offsetWidth || 230; tip.style.left = Math.max(tw / 2 + 10, Math.min(r.width - tw / 2 - 10, x)) + "px"; tip.style.top = Math.max(80, y) + "px";
        tip.classList.add("on");
        if (sticky) { clearInterval(cycle); cycle = null; }
      };
      const auto = () => { let i = 0; cycle = setInterval(() => { show(i % N.schools.length); i++; }, 2600); };
      timers.push(setTimeout(() => { show(0); if (!reduce) auto(); }, reduce ? 0 : 3200));
      on(wrap, "pointerover", (e) => { const p = e.target.closest(".ng-pin"); if (p) show(+p.dataset.i, true); });
      on(wrap, "focusin", (e) => { const p = e.target.closest(".ng-pin"); if (p) show(+p.dataset.i, true); });
      const list = $(".k-slist");
      if (list) { on(list, "pointerover", (e) => { const b = e.target.closest(".k-school"); if (b) show(+b.dataset.i, true); }); on(list, "focusin", (e) => { const b = e.target.closest(".k-school"); if (b) show(+b.dataset.i, true); }); on(list, "click", (e) => { const b = e.target.closest(".k-school"); if (b) show(+b.dataset.i, true); }); }
      offs.push(() => clearInterval(cycle));
    }

    cleanup = () => { offs.forEach((f) => f()); timers.forEach(clearTimeout); cleanup = null; };
  }
  window.LANDING = { render, after, cleanup: () => cleanup && cleanup() };
})();

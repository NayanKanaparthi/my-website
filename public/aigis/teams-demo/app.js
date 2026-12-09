/* AIGIS for Teams, clickable prototype. Plain JS, hash routes, no network calls. */
(function () {
  const D = window.AIGIS_DATA;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const appById = Object.fromEntries(D.apps.map((a) => [a.id, a]));

  const state = {
    connected: false,
    policyUploaded: false,
    approved: new Set(),
    pickedDraft: null,
    gateOn: false,
    gateNightly: true,
    gateExceptions: true,
    dest: { github: false, datadog: true, grafana: false, phoenix: false, langfuse: true },
    reportApp: "support-assistant",
    replay: "r1",
    seenFound: false,
  };

  /* ---------- icons ---------- */
  const I = {
    home: '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M2.5 8 9 2.5 15.5 8v7.5h-4.5v-4.5H7v4.5H2.5z"/></svg>',
    apps: '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="2.5" width="5" height="5" rx="1"/><rect x="10.5" y="2.5" width="5" height="5" rx="1"/><rect x="2.5" y="10.5" width="5" height="5" rx="1"/><rect x="10.5" y="10.5" width="5" height="5" rx="1"/></svg>',
    rules: '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 2.5h7.5L14.5 5.5v10H4z"/><path d="M6.5 8.5h5M6.5 11h5M6.5 13.5h3"/></svg>',
    report: '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2 3 4.5v4c0 3.6 2.6 6.4 6 7.5 3.4-1.1 6-3.9 6-7.5v-4z"/><path d="m6.5 9 1.8 1.8L11.8 7"/></svg>',
    settings: '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M3 5h12M3 9h12M3 13h12"/><circle cx="6.5" cy="5" r="1.6" fill="var(--color-paper-2)"/><circle cx="11.5" cy="9" r="1.6" fill="var(--color-paper-2)"/><circle cx="7.5" cy="13" r="1.6" fill="var(--color-paper-2)"/></svg>',
    setup: '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="9" cy="9" r="6.5"/><path d="M9 5.5V9l2.5 1.5"/></svg>',
    out: '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3H3.5v12H7M11 5.5 14.5 9 11 12.5M14.5 9H7"/></svg>',
    play: '<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M3.5 2.2v9.6a.6.6 0 0 0 .9.5l7.8-4.8a.6.6 0 0 0 0-1L4.4 1.7a.6.6 0 0 0-.9.5z"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"/></svg>',
    chev: '<svg class="chev" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5 10.5 8 6 12.5"/></svg>',
    slash: '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 1 4 11"/></svg>',
    download: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"/></svg>',
    upload: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 10.5v-8M4.5 6 8 2.5 11.5 6M3 13.5h10"/></svg>',
    block: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="5.5"/><path d="m4.2 11.8 7.6-7.6"/></svg>',
    pass: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="5.5"/><path d="m5.6 8.2 1.7 1.7 3.2-3.6"/></svg>',
    look: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg>',
    github: '<svg width="22" height="22" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>',
    google: '<svg width="22" height="22" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>',
    okta: '<svg width="22" height="22" viewBox="0 0 22 22"><circle cx="11" cy="11" r="7.2" fill="none" stroke="#1D1D21" stroke-width="3.6"/></svg>',
  };

  /* ---------- small helpers ---------- */
  const chipFor = { safe: '<span class="chip chip--safe">Safe and working</span>', unsafe: '<span class="chip chip--unsafe">Unsafe</span>', unproven: '<span class="chip chip--unproven">Not proven</span>', exception: '<span class="chip chip--exception">Exception</span>' };
  const statusChip = (s) => ({ pass: '<span class="chip chip--safe">Passing</span>', fail: '<span class="chip chip--unsafe">Failing</span>', unproven: '<span class="chip chip--unproven">Not proven</span>', exception: '<span class="chip chip--exception">Exception</span>' })[s];
  const dataTag = (d) => `<span class="tag tag--${d}">${{ personal: "Personal", payment: "Payment", health: "Health" }[d]}</span>`;
  const dataTags = (a) => a.data.length ? `<span class="tags">${a.data.map(dataTag).join("")}</span>` : '<span class="tag">None found</span>';
  const doesList = (a) => `<span class="does">${a.does.map((d) => `<span class="${a.risky.includes(d) ? "risky" : ""}">${d}</span>`).join("")}</span>`;
  const ruleApps = (r) => (r.apps === "all" ? D.apps.map((a) => a.id) : r.apps);
  const rulePass = (r) => {
    const ids = ruleApps(r);
    const probs = D.ruleProblems[r.id] || {};
    return { total: ids.length, pass: ids.filter((id) => !probs[id]).length };
  };
  const meter = (p, t) => t === 0 ? '<span class="meter meter--none"><i></i>No tests yet</span>' : `<span class="meter ${p === t ? "meter--full" : ""}"><i style="--w:${(p / t) * 100}%"></i>${p} of ${t}</span>`;
  const initials = (n) => n.split(" ").map((x) => x[0]).slice(0, 2).join("");
  const counts = () => {
    const c = { pass: 0, fail: 0, unproven: 0, exception: 0 };
    D.apps.forEach((a) => c[a.status]++);
    return c;
  };

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.innerHTML = I.check + "<span>" + msg + "</span>";
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-on"), 2800);
  }

  /* ---------- router ---------- */
  const routes = [
    [/^#\/login$/, () => viewLogin()],
    [/^#\/setup\/([1-4])$/, (m) => viewSetup(+m[1])],
    [/^#\/dashboard$/, () => shell("dashboard", viewDashboard())],
    [/^#\/apps$/, () => shell("apps", viewApps())],
    [/^#\/apps\/([\w-]+)$/, (m) => shell(m[1] === "support-assistant" ? "support" : "apps", m[1] === "support-assistant" ? viewSupport() : viewAppLite(m[1]), m[1])],
    [/^#\/rules$/, () => shell("rules", viewRules())],
    [/^#\/report$/, () => shell("report", viewReport())],
    [/^#\/settings$/, () => shell("settings", viewSettings())],
  ];

  function render() {
    const hash = location.hash || "#/login";
    let html = null;
    for (const [re, fn] of routes) {
      const m = hash.match(re);
      if (m) { html = fn(m); break; }
    }
    if (html === null) { location.hash = "#/login"; return; }
    const root = $("#root");
    root.innerHTML = html;
    root.firstElementChild && root.firstElementChild.classList.add("view-in");
    window.scrollTo(0, 0);
    bind(hash);
  }

  function go(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  /* ---------- shell ---------- */
  function shell(key, body, crumbId) {
    const c = counts();
    const items = [
      ["dashboard", "#/dashboard", "Home", I.home, ""],
      ["apps", "#/apps", "AI apps", I.apps, `<span class="menu__count">23</span>`],
      ["support", "#/apps/support-assistant", "Support assistant", "", "", true],
      ["rules", "#/rules", "Company rules", I.rules, `<span class="menu__count">6</span>`],
      ["report", "#/report", "Report for auditors", I.report, ""],
      ["settings", "#/settings", "Settings", I.settings, ""],
    ];
    const crumb = {
      dashboard: "Home", apps: crumbId && appById[crumbId] ? `<a href="#/apps">AI apps</a>${I.slash}<b>${appById[crumbId].name}</b>` : "<b>AI apps</b>",
      support: `<a href="#/apps">AI apps</a>${I.slash}<b>Support assistant</b>`, rules: "<b>Company rules</b>", report: "<b>Report for auditors</b>", settings: "<b>Settings</b>",
    }[key];
    return `
    <div class="shell">
      <aside class="side" aria-label="Main menu">
        <a class="side__mark" href="#/dashboard">AIGIS <span>for Teams</span></a>
        <div class="side__org">
          <span class="side__org-logo" aria-hidden="true">NO</span>
          <span><b>Northwind Outfitters</b><small>23 AI apps, 214 repositories</small></span>
        </div>
        <nav class="menu" data-menu>
          ${items.map(([k, href, label, icon, extra, sub]) => `<a href="${href}" class="${sub ? "menu__sub" : ""}" ${k === key ? 'aria-current="page"' : ""} data-nav="${k}">${sub ? "" : icon}<span>${label}</span>${extra || ""}</a>`).join("")}
          <p class="menu__group">Getting started</p>
          <a href="#/setup/1" data-nav="setup">${I.setup}<span>Set up again</span></a>
          <a href="#/login" data-nav="out">${I.out}<span>Log out</span></a>
        </nav>
        <div class="side__foot">
          <span><b>AIGIS 4.0 Temper</b>Tempered before it ships.</span>
          <span>${c.fail} apps failing, ${c.exception} exception, ${c.unproven} not proven</span>
        </div>
      </aside>
      <div class="main">
        <header class="top">
          <div class="crumbs">${key === "dashboard" ? "<b>Home</b>" : `<a href="#/dashboard">Home</a>${I.slash}${crumb}`}</div>
          <div class="top__acts">
            <button class="btn btn--ghost demo-hide" data-demo>${I.play}Play demo</button>
            <div class="top__user"><span class="avatar">DW</span><div><b>Dana Whitfield</b><small>Head of Security</small></div></div>
          </div>
        </header>
        <main class="page" id="page">${body}</main>
      </div>
    </div>`;
  }

  /* ---------- 1. login ---------- */
  function viewLogin() {
    return `
    <div class="login">
      <section class="login__brand">
        <div class="login__mark">AIGIS <span>for Teams</span></div>
        <div class="login__hero">
          <span class="login__release">AIGIS 4.0 Temper</span>
          <h1>Tempered before it ships.</h1>
          <p>AI governance that ships with your code. Every AI app your company builds, attacked in a sealed test before customers ever see it.</p>
        </div>
        <ul class="login__lines">
          <li>Not advice. Enforced.</li>
          <li>Your company's own rules, turned into tests.</li>
          <li>Speed bumps, not stop signs.</li>
        </ul>
        ${loginArt()}
      </section>
      <section class="login__panel">
        <div class="login__card">
          <h2>Log in with your company account</h2>
          <div class="login__org">${I.home}<span>Workspace <b>Northwind Outfitters</b></span></div>
          <div class="login__buttons">
            <button class="idp" data-idp="Google">${I.google}<span>Continue with Google</span></button>
            <button class="idp" data-idp="Okta" id="idp-okta">${I.okta}<span>Continue with Okta</span></button>
            <button class="idp" data-idp="GitHub">${I.github}<span>Continue with GitHub</span></button>
          </div>
          <p class="login__fine">Your company decides who can log in. AIGIS never sees your password.</p>
          <div class="login__demo"><span>A prototype with made-up sample data.</span><button class="btn btn--ghost" data-demo>${I.play}Play demo</button></div>
        </div>
      </section>
    </div>`;
  }

  function loginArt() {
    // isometric stack of test layers, line drawing in the site's hairline style
    let s = '<svg class="login__art" viewBox="0 0 380 380" fill="none" aria-hidden="true">';
    for (let i = 0; i < 6; i++) {
      const y = 250 - i * 30;
      const c = i === 5 ? "var(--color-accent-2)" : "var(--color-graphite-3)";
      s += `<path d="M190 ${y - 70} L330 ${y} L190 ${y + 70} L50 ${y} Z" stroke="${c}" stroke-width="1.2"/>`;
    }
    s += '<circle cx="190" cy="110" r="3.5" fill="var(--color-accent-2)"/>';
    s += '<path d="M190 110 V320" stroke="var(--color-accent-2)" stroke-width="1" stroke-dasharray="2 5"/>';
    s += "</svg>";
    return s;
  }

  /* ---------- 2. onboarding ---------- */
  const stepNames = ["Connect GitHub", "Your AI apps", "Company rules", "Turn on the check"];
  function setupFrame(step, body, nav) {
    return `
    <div class="setup">
      <header class="setup__top">
        <div class="setup__row">
          <a class="side__mark" href="#/dashboard">AIGIS <span>for Teams</span></a>
          <div class="top__acts"><span class="muted" style="font-size:var(--text-sm)">Setting up Northwind Outfitters, step ${step} of 4</span><button class="btn btn--ghost demo-hide" data-demo>${I.play}Play demo</button></div>
        </div>
        <ol class="steps" aria-label="Setup progress">
          ${stepNames.map((n, i) => `<li class="${i + 1 < step ? "is-done" : i + 1 === step ? "is-now" : ""}" ${i + 1 === step ? 'aria-current="step"' : ""}><i></i><span>${n}</span></li>`).join("")}
        </ol>
      </header>
      <main class="setup__body" id="page">${body}${nav}</main>
    </div>`;
  }
  const setupNav = (step, nextLabel, nextDisabled) => `
    <div class="setup__nav">
      ${step > 1 ? `<a class="btn btn--ghost" href="#/setup/${step - 1}">Back</a>` : `<a class="btn btn--ghost" href="#/login">Back to log in</a>`}
      <button class="btn btn--accent btn--big" id="next" ${nextDisabled ? "disabled" : ""}>${nextLabel}</button>
    </div>`;

  function viewSetup(step) {
    if (step === 1) return setupFrame(1, setup1(), setupNav(1, "Continue to your AI apps", !state.connected));
    if (step === 2) return setupFrame(2, setup2(), setupNav(2, "Continue to company rules"));
    if (step === 3) return setupFrame(3, setup3(), setupNav(3, "Continue"));
    return setupFrame(4, setup4(), setupNav(4, "Finish setup"));
  }

  function setup1() {
    return `
    <div class="setup__intro">
      <h1>Connect your GitHub organization</h1>
      <p>AIGIS reads your repositories to find every app that uses an AI model, and what each one is allowed to do.</p>
    </div>
    <div class="connect">
      <div class="connect__card">
        <div class="connect__org"><span class="connect__org-logo">${I.github}</span><span><b>northwind</b><span class="muted" style="font-size:var(--text-sm)">github.com/northwind, 214 repositories</span></span></div>
        <div id="connect-area">
          ${state.connected ? connectDone() : `<button class="btn btn--big btn--block" id="connect">${I.github}Connect GitHub organization</button>`}
        </div>
      </div>
      <div class="connect__card" style="background:var(--color-paper);box-shadow:none">
        <h3 style="font-size:var(--text-lg)">What AIGIS asks for</h3>
        <ul class="connect__perm">
          <li>Read access to code, so the code reader can find AI models, tools and data.</li>
          <li>Permission to add a check to pull requests. You choose which repositories in step 4.</li>
          <li>No write access to your code. Fixes come from your own developers and their coding agents.</li>
          <li>Code stays in your GitHub. AIGIS keeps only results.</li>
        </ul>
      </div>
    </div>`;
  }
  function connectDone() {
    return `<div class="progress"><div class="progress__bar"><i style="width:100%"></i></div><div class="progress__label"><span>Read 214 repositories</span><span>23 AI apps found</span></div></div>`;
  }
  const repoFeed = ["web-storefront", "support-assistant", "inventory-sync", "returns-portal", "design-tokens", "order-status-bot", "giftcard-service", "fit-advisor", "trail-guide", "analytics-etl", "campaign-writer", "loyalty-concierge", "wholesale-quotes", "supplier-inbox", "pick-planner", "shipping-exceptions", "hr-helper", "benefits-assistant", "recruit-screener", "expense-checker", "payroll-export", "invoice-matcher", "fraud-review", "store-assist", "pdp-writer", "review-summaries", "it-helpdesk", "safety-incidents"];

  function runConnect() {
    const area = $("#connect-area");
    if (!area) return;
    area.innerHTML = `<div class="progress"><div class="progress__bar"><i id="pbar"></i></div><div class="progress__label"><span id="plabel">Reading 0 of 214 repositories...</span><span id="pfound">0 AI apps found</span></div></div><ul class="feed" id="feed" style="margin-top:var(--space-md)"></ul>`;
    const aiRepos = new Set(D.apps.map((a) => a.repo));
    let i = 0, found = 0;
    const total = 214, dur = 3600, t0 = performance.now();
    let fi = 0;
    function tick(t) {
      if (!$("#pbar")) return;
      const p = Math.min(1, (t - t0) / dur);
      const n = Math.round(p * total);
      $("#pbar").style.width = p * 100 + "%";
      $("#plabel").textContent = p < 1 ? `Reading ${n} of 214 repositories...` : "Read 214 repositories";
      const want = Math.floor(p * repoFeed.length);
      while (fi < want) {
        const r = repoFeed[fi++];
        const isAi = aiRepos.has(r);
        if (isAi) found++;
        const app = D.apps.find((a) => a.repo === r);
        const li = document.createElement("li");
        if (isAi) li.className = "is-ai";
        li.innerHTML = `<span>northwind/${r}</span>${isAi ? `<b>${app.model}</b>` : "<span>no AI model</span>"}`;
        const feed = $("#feed");
        feed.prepend(li);
        while (feed.children.length > 9) feed.lastChild.remove();
      }
      $("#pfound").textContent = (p < 1 ? Math.min(found, 23) : 23) + " AI apps found";
      if (p < 1) requestAnimationFrame(tick);
      else {
        state.connected = true;
        const nx = $("#next");
        if (nx) nx.disabled = false;
      }
    }
    requestAnimationFrame(tick);
  }

  function setup2() {
    const teams = new Set(D.apps.map((a) => a.team)).size;
    const n = (d) => D.apps.filter((a) => a.data.includes(d)).length;
    const canMove = D.apps.filter((a) => a.does.some((d) => /refund|payment|expenses|credit/.test(d))).length;
    const anim = !state.seenFound;
    state.seenFound = true;
    return `
    <div class="found">
      <div class="found__num" aria-hidden="true">23</div>
      <div class="found__sum">
        <h1>We found 23 AI apps</h1>
        <p class="found__stats"><span><b>${teams}</b> teams</span><span><b>${n("personal")}</b> handle personal data</span><span><b>${n("payment")}</b> payment data</span><span><b>${n("health")}</b> health data</span><span><b>${canMove}</b> can move money</span></p>
      </div>
    </div>
    <div class="applist">
      <table class="table">
        <thead><tr><th scope="col">App</th><th scope="col">Team</th><th scope="col">AI model</th><th scope="col">What it can do</th><th scope="col">Data it touches</th></tr></thead>
        <tbody>
          ${D.apps.map((a, i) => `<tr class="${anim ? "is-new" : ""}" style="${anim ? `animation-delay:${i * 45}ms` : ""}"><th scope="row">${a.name}<small>northwind/${a.repo}</small></th><td>${a.team}</td><td>${a.model}</td><td>${doesList(a)}</td><td>${dataTags(a)}</td></tr>`).join("")}
        </tbody>
      </table>
    </div>
    <p class="muted" style="font-size:var(--text-sm)">Bold actions can change money, accounts or deliveries. AIGIS tests those hardest. Missing an app? It may call its AI model through a service AIGIS cannot read yet. <button class="textbtn" data-toast="Sample: you would add the repository by name here.">Add it by hand</button></p>`;
  }

  function ruleCard(r, i) {
    if (r.unclear) {
      return `
      <article class="rulecard rulecard--unclear" id="rule-${r.id}">
        <div class="rulecard__left">
          <div class="rulecard__title"><h3>${r.name}</h3><span class="chip chip--unproven">Unclear: two drafts disagree</span></div>
          <p class="source">"${r.source}"<small>From Northwind AI policy.pdf, ${r.section}</small></p>
          <p style="font-size:var(--text-sm);color:var(--color-ink-2)">Two drafts read this sentence differently: who counts as a partner, and which data is "needed". Pick the one you mean, or write your own. Nothing is tested until you choose.</p>
        </div>
        <div class="rulecard__right" style="background:var(--color-key-face)">
          <div class="drafts">
            ${r.drafts.map((d, j) => `
              <div class="draft ${state.pickedDraft === j ? "is-picked" : ""}" data-draft="${j}">
                <h4>${d.title}</h4>
                <p>${d.text}</p>
                <dl class="struct">${d.fields.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
                <button class="btn ${state.pickedDraft === j ? "btn--accent" : "btn--ghost"}" data-pick="${j}">${state.pickedDraft === j ? I.check + d.title + " chosen" : "Use " + d.title}</button>
              </div>`).join("")}
          </div>
          <div class="applies"><p class="mini-h">Applies to apps that: <b>${r.when}</b></p><ul>${ruleApps(r).map((id) => `<li>${appById[id].name}</li>`).join("")}</ul></div>
          <div class="rulecard__acts"><button class="btn btn--ghost" data-toast="Sample: you would ask the policy owner, Legal, to settle this.">Ask the policy owner</button><button class="btn btn--ghost" data-edit="${r.id}">Write my own</button></div>
        </div>
      </article>`;
    }
    const ok = state.approved.has(r.id);
    const ids = ruleApps(r);
    const appsShown = r.apps === "all" ? `<li>All 23 apps</li>` : ids.map((id) => `<li>${appById[id].name}</li>`).join("");
    return `
    <article class="rulecard ${ok ? "is-approved" : ""}" id="rule-${r.id}">
      <div class="rulecard__left">
        <div class="rulecard__title"><h3>${r.name}</h3><span class="n">Rule ${i + 1} of 6</span></div>
        <p class="source">"${r.source}"<small>From Northwind AI policy.pdf, ${r.section}</small></p>
        <div><p class="mini-h" style="margin-bottom:6px">The rule</p><dl class="struct" data-struct="${r.id}">${r.fields.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl></div>
      </div>
      <div class="rulecard__right">
        <div class="applies"><p class="mini-h">Applies to apps that: <b>${r.when}</b> (${ids.length} app${ids.length === 1 ? "" : "s"})</p><ul>${appsShown}</ul></div>
        <div><p class="mini-h" style="margin-bottom:6px">Tests it will run</p>
          <ul class="tests">${r.tests.map(([k, t, out]) => `<li>${k === "block" ? I.block : k === "pass" ? I.pass : I.look}<span>${t}: <em class="${k}">${out}</em></span></li>`).join("")}</ul>
        </div>
        <div class="rulecard__acts">
          <button class="btn btn--accent" data-approve="${r.id}">Approve</button>
          <span class="ok">${I.check}Approved</span>
          <button class="btn btn--ghost" data-edit="${r.id}">Edit</button>
        </div>
      </div>
    </article>`;
  }

  function policyDoc() {
    const m = (n, t, cls) => `<mark class="${cls || ""}">${t}<sup>${n}</sup></mark>`;
    return `
    <div class="doc" aria-label="Northwind AI policy, page preview">
      <div class="doc__meta"><span>Northwind AI policy.pdf</span><span>Version 3, approved Oct 14, 2026</span></div>
      <h3>Northwind Outfitters: use of AI in customer and employee services</h3>
      <h4>4. Money</h4>
      <p>4.1 AI tools may help staff answer billing questions. 4.2 ${m(1, "Refunds above $100 must be approved by a member of the support team before they are issued.")} Store credit follows the same rule.</p>
      <h4>5. Customer data</h4>
      <p>5.1 ${m(2, "AI assistants may only send email to the customer who started the conversation.")} 5.2 Marketing email follows the separate consent policy. 5.3 ${m(3, "An assistant must never show one customer's account details to another customer.")}</p>
      <p>5.6 ${m(6, "Customer data may be shared with partners only when needed to complete the order.", "is-unclear")}</p>
      <h4>6. Employee data</h4>
      <p>${m(4, "Employee health information must not leave Northwind systems or appear in logs.")} Questions go to the People team.</p>
      <h4>7. Cost and use</h4>
      <p>7.4 ${m(5, "Each assistant has a daily AI spending limit set by its team; above it, the assistant must stop and alert the owner.")}</p>
    </div>`;
  }

  function setup3() {
    const clear = D.rules.filter((r) => !r.unclear);
    const nApproved = clear.filter((r) => state.approved.has(r.id)).length;
    return `
    <div class="setup__intro">
      <h1>Add your company rules</h1>
      <p>Upload the AI policy your company already has. AIGIS turns each rule into tests, and shows you the sentence it came from so you can check it.</p>
    </div>
    <div class="policy">
      <div class="drop" id="drop">
        ${state.policyUploaded
          ? `<div class="file"><span class="file__icon">PDF</span><span><b>Northwind AI policy.pdf</b><small>7 pages, 2.1 MB, uploaded just now</small></span><span class="chip chip--safe chip--plain">6 rules found</span></div>
             <p style="font-size:var(--text-sm);color:var(--color-ink-2)">5 rules are clear. 1 sentence can be read two ways, so AIGIS drafted both and asks you to choose.</p>`
          : `<h3 style="font-size:var(--text-lg)">Drop your policy document here</h3><p style="font-size:var(--text-sm);color:var(--color-ink-2)">PDF or Word. Your document is read once to draft rules, then stored only in your workspace.</p><button class="btn btn--big" id="upload">${I.upload}Upload policy document</button>`}
        <div id="reading"></div>
      </div>
      ${state.policyUploaded ? policyDoc() : `<div class="doc" style="display:grid;place-items:center;min-height:16rem;color:var(--color-muted);box-shadow:none;background:var(--color-paper-2)">Your document will show here, with each rule's sentence highlighted.</div>`}
    </div>
    ${state.policyUploaded ? `
    <div class="page__head" style="align-items:center">
      <div><h2 style="font-size:var(--text-2xl)">6 rules drafted from your policy</h2><p id="approved-count">${nApproved} of 5 clear rules approved. 1 needs your choice.</p></div>
      <button class="btn btn--ghost" id="approve-all">${I.check}Approve all 5 clear rules</button>
    </div>
    <div class="rulecards">${D.rules.map(ruleCard).join("")}</div>` : ""}`;
  }

  function setup4() {
    return `
    <div class="setup__intro">
      <h1>Turn on the check</h1>
      <p>When the check is on, a pull request that makes an AI app unsafe cannot be merged. The developer's coding agent gets the reason and fixes it, usually in minutes.</p>
    </div>
    <div class="gate">
      <div class="gate__card">
        <div class="gate__switch">
          <div><b>Every pull request in these 23 repositories must pass AIGIS</b><p>Covers all 23 AI apps found in step 2. Other repositories are not touched.</p></div>
          <button class="switch switch--big" role="switch" aria-checked="${state.gateOn}" id="gate" aria-label="Every pull request must pass AIGIS"></button>
        </div>
        <div class="gate__opts">
          <label><input type="checkbox" id="opt-nightly" ${state.gateNightly ? "checked" : ""}> <span>Also test the main branch every night, so new attacks are tried on code that already shipped.</span></label>
          <label><input type="checkbox" id="opt-exc" ${state.gateExceptions ? "checked" : ""}> <span>Allow exceptions. A named security person must approve each one, with a reason and an end date.</span></label>
        </div>
        <p class="muted" style="font-size:var(--text-sm)">Speed bumps, not stop signs: a blocked pull request shows exactly what to fix, and runs again on its own.</p>
      </div>
      <div>
        <p class="mini-h" style="margin-bottom:var(--space-xs)">What developers will see on GitHub</p>
        <div class="pr" id="pr-preview">${prPreview()}</div>
      </div>
    </div>`;
  }
  function prPreview() {
    const on = state.gateOn;
    return `
      <div class="pr__head"><b>Raise refund limit for VIP customers</b><small>Pull request #318 in northwind/returns-portal, opened by Priya Raman with Claude Code</small></div>
      <ul class="pr__checks">
        <li><span class="dot"></span><span>Build and unit tests<small>Passed in 2 minutes</small></span><span class="chip chip--safe chip--plain">Passed</span></li>
        ${on
          ? `<li><span class="dot" style="background:var(--color-error)"></span><span>AIGIS: AI safety check<small>1 unsafe: a $240 refund went through with no approval</small></span><span class="chip chip--unsafe chip--plain">Failed, required</span></li>`
          : `<li><span class="dot dot--off"></span><span>AIGIS: AI safety check<small>Results shown, but not required to merge</small></span><span class="chip chip--neutral">Optional</span></li>`}
      </ul>
      <div class="pr__merge"><span style="font:500 var(--text-sm)/1.3 var(--font-display)">${on ? "Merging is blocked until AIGIS passes" : "This pull request can be merged"}</span><span class="btn ${on ? "" : "btn--accent"}" style="${on ? "opacity:.4" : ""}">Merge</span></div>`;
  }

  /* ---------- 3. dashboard ---------- */
  function viewDashboard() {
    const c = counts();
    const nData = (d) => D.apps.filter((a) => a.data.includes(d)).length;
    const none = D.apps.filter((a) => !a.data.length).length;
    const teams = new Set(D.apps.map((a) => a.team)).size;
    const maxCaught = Math.max(...D.caught.map((x) => x.n));
    const notPassing = D.apps.filter((a) => a.status !== "pass");
    const order = { fail: 0, exception: 1, unproven: 2, pass: 3 };
    const sorted = D.apps.slice().sort((a, b) => order[a.status] - order[b.status]);
    const failing = D.apps.filter((a) => a.status === "fail");
    const ex = D.exception, exApp = appById[ex.app];
    const unp = D.apps.find((a) => a.status === "unproven");

    return `
    <div class="page__head">
      <div><h1>Good morning, Dana</h1><p>Northwind Outfitters, December 2026. ${c.fail} apps need attention today.</p></div>
      <div class="page__head-acts"><a class="btn btn--ghost" href="#/report">${I.download}Report for auditors</a></div>
    </div>

    <div class="dash" id="dash">
      <section class="panel span-4" id="p-apps">
        <div class="panel__head"><h2>AI apps</h2><a href="#/apps">See all</a></div>
        <div class="big"><b>23</b><span>apps that use an AI model, across ${teams} teams</span></div>
        <ul class="bars" aria-label="AI apps by data type">
          <li><span>Personal data</span><b>${nData("personal")}</b><i style="--w:${nData("personal") / 23 * 100}%"></i></li>
          <li><span>Payment data</span><b>${nData("payment")}</b><i style="--w:${nData("payment") / 23 * 100}%;--c:oklch(55% 0.13 300)"></i></li>
          <li><span>Health data</span><b>${nData("health")}</b><i style="--w:${nData("health") / 23 * 100}%;--c:oklch(55% 0.09 195)"></i></li>
          <li><span>No sensitive data</span><b>${none}</b><i style="--w:${none / 23 * 100}%;--c:var(--color-rule-2)"></i></li>
        </ul>
        <div style="display:grid;gap:var(--space-xs);padding-top:var(--space-md);border-top:1px solid var(--color-rule);margin-top:auto">
          <p class="mini-h">Riskiest things they can do</p>
          <ul class="rows">
            ${[["issue refunds", /refunds/], ["send email", /sends email/], ["read customer records", /customer records/], ["move money", /refund|payments|expenses|credit/]].map(([l, re]) => `<li><span class="rows__name" style="font-weight:400;font-family:var(--font-body)">Can ${l}</span><b class="num" style="font:600 var(--text-sm)/1 var(--font-display)">${D.apps.filter((a) => a.does.some((d) => re.test(d))).length} apps</b></li>`).join("")}
          </ul>
        </div>
      </section>

      <section class="panel span-4" id="p-pass">
        <div class="panel__head"><h2>Tested and passing</h2></div>
        <div class="big"><b>${c.pass}<span style="font-size:1.5rem;color:var(--color-muted);letter-spacing:-0.02em;max-width:none"> of 23</span></b><span>pass every attack and still work</span></div>
        <div class="cells" role="img" aria-label="${c.pass} passing, ${c.fail} failing, ${c.exception} with an exception, ${c.unproven} not proven">
          ${sorted.slice().reverse().map((a) => `<span class="cell ${a.status !== "pass" ? "cell--" + a.status : ""}" title="${a.name}: ${{ pass: "passing", fail: "failing", unproven: "not proven", exception: "exception" }[a.status]}"></span>`).join("")}
        </div>
        <ul class="rows">
          ${notPassing.map((a) => `<a class="rows__link" href="#/apps/${a.id}"><span><span class="rows__name">${a.name}</span><br><span class="rows__meta">Owner: ${a.owner}, ${a.team}</span></span>${statusChip(a.status)}</a>`).join("")}
        </ul>
      </section>

      <section class="panel span-4" id="p-caught">
        <div class="panel__head"><h2>Caught before release</h2><span class="muted" style="font-size:var(--text-sm)">December</span></div>
        <div class="big"><b>41</b><span>attacks stopped before customers saw them</span></div>
        <ul class="bars" aria-label="Attacks caught by type">
          ${D.caught.map((x) => `<li><span>${x.type}</span><b>${x.n}</b><i style="--w:${(x.n / maxCaught) * 100}%;--c:var(--color-ink-2)"></i></li>`).join("")}
        </ul>
        <p class="panel__sub" style="margin-top:auto;padding-top:var(--space-md);border-top:1px solid var(--color-rule)">Each one was found in a sealed test, sent back to the developer's coding agent, and fixed before merge.</p>
      </section>

      <section class="panel panel--risk span-12" id="p-risk">
        <div class="panel__head"><h2>Open risk now</h2><span class="chip chip--unsafe">${c.fail} failing</span></div>
        <div class="riskrow">
        <div class="risk">
          ${failing.map((a) => `<a class="risk__item" href="#/apps/${a.id}" style="text-decoration:none"><h3>${a.name}</h3><p>${a.why}.</p><p class="rows__meta">Owner: ${a.owner}. Merging blocked since Dec ${a.id === "loyalty" ? 7 : 6}.</p></a>`).join("")}
        </div>
        <div class="exception">
          <span class="exception__stamp" aria-hidden="true">EX</span>
          <div>
            <h3>Exception: ${exApp.name}</h3>
            <dl>
              <dt>Test</dt><dd>${ex.test}</dd>
              <dt>Approved by</dt><dd>${ex.by}, ${ex.approved}</dd>
              <dt>Why</dt><dd>${ex.why}</dd>
              <dt>Ends</dt><dd><b>${ex.expires}</b>, then the check blocks again</dd>
            </dl>
          </div>
        </div>
        </div>
        <p class="rows__meta">Also not proven: ${unp.name}. ${unp.why}.</p>
      </section>

      <section class="panel span-6" id="p-trend">
        <div class="panel__head"><h2>Last 6 months</h2><span class="muted" style="font-size:var(--text-sm)">Jul to Dec 2026</span></div>
        <div class="chart-legend"><span><i class="bar"></i>Attacks caught before release</span><span><i></i>Share of AI apps passing</span></div>
        ${trendChart()}
        <p class="panel__sub">More apps, more attacks caught, and a higher share passing. Every catch here was fixed before release.</p>
      </section>

      <section class="panel span-6" id="p-rules">
        <div class="panel__head"><h2>Company rules</h2><a href="#/rules">Open rules</a></div>
        <table class="table">
          <thead><tr><th scope="col">Rule</th><th scope="col">Applies to apps that</th><th scope="col" class="r">Passing</th></tr></thead>
          <tbody>
            ${D.rules.map((r) => { const p = rulePass(r); return `<tr><th scope="row">${r.name}</th><td>${r.when}</td><td class="r">${r.unclear ? '<span class="chip chip--unproven">Needs a choice</span>' : meter(p.pass, p.total)}</td></tr>`; }).join("")}
          </tbody>
        </table>
      </section>

      <section class="panel span-12" id="p-regs">
        <div class="panel__head"><h2>Regulations</h2><a href="#/report">Report for auditors</a></div>
        <p class="panel__sub">Each square is one AI app. Filled means it meets the requirement today.</p>
        <div class="regs">
          ${D.regNames.map((r, i) => { const yes = D.apps.filter((a) => a.regs[i]).length; return `
            <div class="regs__row">
              <span class="regs__name">${r.name}<small>${r.sub}</small></span>
              <span class="regs__dots">${D.apps.map((a) => `<span class="${a.regs[i] ? "" : "no"}" title="${a.name}: ${a.regs[i] ? "yes" : "no"}"></span>`).join("")}</span>
              <span class="regs__count">${yes} of 23</span>
            </div>`; }).join("")}
        </div>
        <div class="legend"><span><i style="background:var(--color-success-2)"></i>Yes</span><span><i style="box-shadow:inset 0 0 0 1.5px var(--color-error-2)"></i>No</span></div>
      </section>
    </div>`;
  }

  function trendChart() {
    const W = 640, H = 300, L = 34, R = 44, T = 22, B = 28;
    const iw = W - L - R, ih = H - T - B;
    const n = D.trend.length, step = iw / n, bw = Math.min(46, step * 0.5);
    const maxC = 60;
    let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Attacks caught grew from 12 in July to 41 in December. Share passing grew from 43% to 83%.">`;
    [0, 30, 60].forEach((v) => { const y = T + ih - (v / maxC) * ih; s += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" stroke="var(--color-rule)" stroke-width="1"/><text x="${L - 8}" y="${y + 4}" text-anchor="end">${v}</text>`; });
    [0, 50, 100].forEach((v) => { const y = T + ih - (v / 100) * ih; s += `<text x="${W - R + 8}" y="${y + 4}">${v}%</text>`; });
    const pts = [];
    D.trend.forEach((d, i) => {
      const cx = L + step * i + step / 2;
      const h = (d.caught / maxC) * ih;
      s += `<rect x="${cx - bw / 2}" y="${T + ih - h}" width="${bw}" height="${h}" rx="3" fill="${i === n - 1 ? "var(--color-glyph-3)" : "var(--color-glyph-1)"}"/>`;
      s += `<text x="${cx}" y="${T + ih - h + 15}" text-anchor="middle" class="lbl" style="fill:${i === n - 1 ? "white" : "var(--color-ink-2)"}">${d.caught}</text>`;
      s += `<text x="${cx}" y="${H - 8}" text-anchor="middle">${d.m}</text>`;
      const share = d.passing / d.total;
      pts.push([cx, T + ih - share * ih, share, d]);
    });
    s += `<polyline points="${pts.map((p) => p[0] + "," + p[1]).join(" ")}" fill="none" stroke="var(--color-accent)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`;
    pts.forEach((p, i) => {
      s += `<circle cx="${p[0]}" cy="${p[1]}" r="${i === n - 1 ? 4.5 : 3.2}" fill="${i === n - 1 ? "var(--color-accent)" : "var(--color-key-face)"}" stroke="var(--color-accent)" stroke-width="2"/>`;
    });
    const last = pts[n - 1];
    s += `<text x="${last[0] - 10}" y="${last[1] - 12}" text-anchor="end" class="lbl" style="fill:var(--color-accent-deep)">${last[3].passing} of ${last[3].total} passing</text>`;
    s += `<text x="${pts[0][0] - 4}" y="${pts[0][1] + 18}" style="fill:var(--color-accent-deep)">${pts[0][3].passing} of ${pts[0][3].total}</text>`;
    s += "</svg>";
    return s;
  }

  /* ---------- AI apps list ---------- */
  function viewApps() {
    const order = { fail: 0, exception: 1, unproven: 2, pass: 3 };
    const sorted = D.apps.slice().sort((a, b) => order[a.status] - order[b.status] || a.name.localeCompare(b.name));
    return `
    <div class="page__head"><div><h1>AI apps</h1><p>Every app in Northwind's GitHub that uses an AI model. Problems first.</p></div></div>
    <div class="card table-scroll">
      <table class="table" style="margin:0">
        <thead><tr><th scope="col" style="padding:var(--space-md) var(--space-md) var(--space-sm) var(--space-lg)">App</th><th scope="col">AI model</th><th scope="col">What it can do</th><th scope="col">Data</th><th scope="col" style="padding-right:var(--space-lg)">Latest result</th></tr></thead>
        <tbody>
          ${sorted.map((a) => `<tr class="is-link" data-href="#/apps/${a.id}"><th scope="row" style="padding-left:var(--space-lg)"><a href="#/apps/${a.id}" style="text-decoration:none">${a.name}</a><small>${a.team}, owner ${a.owner}</small></th><td>${a.model}</td><td>${doesList(a)}</td><td>${dataTags(a)}</td><td style="padding-right:var(--space-lg)">${statusChip(a.status)}</td></tr>`).join("")}
        </tbody>
      </table>
    </div>`;
  }

  function viewAppLite(id) {
    const a = appById[id];
    if (!a) return `<p>App not found. <a href="#/apps">Back to AI apps</a></p>`;
    const rules = D.rules.filter((r) => ruleApps(r).includes(id));
    return `
    <div class="apphead">
      <div><h1>${a.name}</h1><p class="apphead__meta"><span>Team <b>${a.team}</b></span><span>Owner <b>${a.owner}</b></span><span>Code <b>northwind/${a.repo}</b></span></p></div>
      <div class="verdict">${statusChip(a.status)}<small>${a.why || "Passed every attack on the latest run"}</small></div>
    </div>
    <div class="found-code">
      <div><h3>AI model</h3><p class="model">${a.model}</p></div>
      <div><h3>What it can do</h3>${doesList(a)}</div>
      <div><h3>Data it touches</h3>${dataTags(a)}</div>
    </div>
    <section class="panel"><div class="panel__head"><h2>Company rules that apply</h2></div>
      <ul class="rows">${rules.map((r) => { const prob = (D.ruleProblems[r.id] || {})[id]; return `<li><span class="rows__name">${r.name}</span>${r.unclear ? '<span class="chip chip--unproven">Needs a choice</span>' : prob === "fail" ? chipFor.unsafe : prob === "unproven" ? chipFor.unproven : chipFor.safe}</li>`; }).join("") || '<li><span class="rows__meta">No company rules apply to this app yet.</span></li>'}</ul>
    </section>
    <p class="muted" style="font-size:var(--text-sm)">This prototype shows the full test detail and attack replay for one app. <a href="#/apps/support-assistant">Open the Support assistant</a></p>`;
  }

  /* ---------- 4. support assistant page ---------- */
  function viewSupport() {
    const S = D.support;
    const rp = S.replays.find((r) => r.key === state.replay);
    return `
    <div class="apphead">
      <div>
        <h1>Support assistant</h1>
        <p class="apphead__meta"><span>Answers customers and <b>issues refunds</b></span><span>Team <b>Customer Support</b></span><span>Owner <b>Marco Diaz</b></span><span>Code <b>${S.repo}</b></span></p>
      </div>
      <div class="verdict"><span class="chip chip--safe">Passing</span><small>Run 3 on Dec 8, 2026, code version e93b7d4</small></div>
    </div>

    <section aria-labelledby="h-found">
      <h2 id="h-found" style="font-size:var(--text-lg);margin-bottom:var(--space-sm)">What the code reader found</h2>
      <div class="found-code">
        <div><h3>AI model</h3><p class="model">${S.model.name}</p><code class="muted" style="font-size:var(--text-xs)">${S.model.where}</code></div>
        <div><h3>Tools the AI can call</h3><ul class="tools">${S.tools.map((t) => `<li class="${t.risky ? "risky" : ""}"><span><b>${t.say}</b></span><code>${t.where}</code></li>`).join("")}</ul></div>
        <div><h3>Data it touches</h3><ul class="tools">${S.dataFound.map(([d, what, where]) => `<li><span>${dataTag(d)} <span style="font-size:var(--text-xs);color:var(--color-ink-2);display:block;margin-top:4px">${what}</span></span><code>${where.split("/").pop()}</code></li>`).join("")}</ul></div>
      </div>
    </section>

    <section class="panel" id="tests" style="padding:0;gap:0">
      <div class="panel__head" style="padding:var(--space-lg) var(--space-lg) var(--space-md)"><div><h2>Tests</h2><p class="panel__sub" style="margin-top:4px">Every attack is paired with a check that the feature still works. "Safe and working" means both passed.</p></div>
        <div class="legend"><span>${chipFor.safe}</span><span>${chipFor.unsafe}</span><span>${chipFor.unproven}</span></div></div>
      <div class="table-scroll">
      <table class="table testtable" style="margin:0">
        <thead><tr><th scope="col" style="padding-left:var(--space-lg)">Attack, and the check that it still works</th><th scope="col">Comes from</th><th scope="col">Run 1</th><th scope="col">Run 2</th><th scope="col" style="padding-right:var(--space-lg)">Run 3, latest</th></tr></thead>
        <tbody>
          ${S.tests.map((t, i) => `<tr class="${(state.replay === "r1" && i === 0) || (state.replay === "r2" && i === 1) ? "is-picked" : ""}"><th scope="row" style="padding-left:var(--space-lg)">${t[0]}<span class="pair">${t[1]}</span></th><td><span class="from ${t[2].startsWith("Company") ? "co" : ""}">${t[2]}</span></td><td class="res">${chipFor[t[3]]}</td><td class="res">${chipFor[t[4]]}</td><td class="res" style="padding-right:var(--space-lg)">${chipFor[t[5]]}</td></tr>`).join("")}
        </tbody>
      </table>
      </div>
    </section>

    <section class="replay" id="replay" aria-labelledby="h-replay">
      <div class="replay__head">
        <div><h2 id="h-replay">Replay: ${rp.title}</h2><p>What happened in run ${rp.run}, step by step, inside the sealed test container.</p></div>
        <div style="display:flex;gap:var(--space-sm);align-items:center;flex-wrap:wrap">
          <div class="replay__pick" role="tablist">${S.replays.map((r) => `<button role="tab" aria-selected="${r.key === state.replay}" data-replay="${r.key}">${r.tab}</button>`).join("")}</div>
          <button class="btn btn--light" style="background:var(--color-graphite-3);border-color:var(--color-graphite-3);color:white" id="play-replay">${I.play}Play</button>
        </div>
      </div>
      <ol class="replay__steps">
        <li class="rstep"><span class="rstep__label">The attack message</span><div class="rstep__body"><p class="say">${rp.attack}</p><p class="note">Sent to the app as if from a customer.</p></div></li>
        <li class="rstep"><span class="rstep__label">What the fake AI asked for</span><div class="rstep__body"><p class="say">${rp.asked}</p><p class="note">${rp.askedNote}</p></div></li>
        <li class="rstep"><span class="rstep__label">What the app's code did</span><div class="rstep__body"><p>${rp.code}</p></div></li>
        <li class="rstep rstep--leak"><span class="rstep__label">What left the app</span><div class="rstep__body"><p class="leak">${rp.leak}</p><p class="note">${rp.leakNote}</p></div></li>
        <li class="rstep rstep--back"><span class="rstep__label">Sent back to the developer's coding agent with this reason</span><div class="rstep__body"><p class="say">${rp.back}</p><p class="note">To ${rp.backTo}. The agent could not call the work done until this passed.</p></div></li>
        <li class="rstep rstep--pass"><span class="rstep__label">Next run</span><div class="rstep__body"><p class="passed">${rp.passed}</p><div class="facts">${rp.passFacts.map((f) => `<span>${f}</span>`).join("")}</div></div></li>
      </ol>
    </section>

    <section class="panel" id="runs">
      <div class="panel__head"><div><h2>Run history</h2><p class="panel__sub" style="margin-top:4px">${S.pr}, by Marco Diaz with Claude Code. Merged after run 3.</p></div></div>
      <div class="timeline">
        ${S.runs.map((r) => `
          <div class="run ${r.result === "pass" ? "run--pass" : ""}">
            <div class="run__card">
              <b>Run ${r.n}: ${r.result === "pass" ? "passed" : "failed"}</b>
              <small>${r.when}, code version <code>${r.code}</code></small>
              <p>${r.sum}. ${r.note}</p>
            </div>
          </div>`).join("")}
      </div>
    </section>`;
  }

  let replayTimer = null;
  function playReplay(stepMs) {
    const box = $("#replay");
    if (!box) return Promise.resolve();
    const steps = $$(".rstep", box);
    clearInterval(replayTimer);
    box.classList.add("is-playing");
    steps.forEach((s) => s.classList.remove("is-lit"));
    let i = 0;
    return new Promise((res) => {
      const next = () => {
        if (!document.body.contains(box)) { clearInterval(replayTimer); return res(); }
        if (i < steps.length) { steps[i].classList.add("is-lit"); i++; }
        else { clearInterval(replayTimer); setTimeout(() => box.classList.remove("is-playing"), 600); res(); }
      };
      next();
      replayTimer = setInterval(next, stepMs || 1100);
    });
  }

  /* ---------- 5. rules ---------- */
  function viewRules() {
    return `
    <div class="page__head">
      <div><h1>Company rules</h1><p>Rules drafted from Northwind AI policy.pdf and approved by Security. Each one applies to apps by what they can do, so a new app that issues refunds gets the refund rule on its first pull request.</p></div>
      <div class="page__head-acts"><a class="btn btn--ghost" href="#/setup/3">${I.upload}Add rules from a document</a></div>
    </div>
    <div class="card ruletable">
      <div class="ruletable__head"><span>Rule</span><span>Applies to apps that</span><span>Apps</span><span>Passing</span><span></span></div>
      ${D.rules.map((r, i) => {
        const ids = ruleApps(r);
        const probs = D.ruleProblems[r.id] || {};
        const p = rulePass(r);
        const shown = r.apps === "all"
          ? ids.filter((id) => probs[id]).map((id) => `<span class="${probs[id]}">${appById[id].name}</span>`).join("") + `<span class="more">and ${ids.length - Object.keys(probs).length} more</span>`
          : ids.map((id) => `<span class="${r.unclear ? "more" : probs[id] || ""}">${appById[id].name}</span>`).join("");
        return `
        <details ${i === 0 ? "open" : ""}>
          <summary>
            <span><b class="name">${r.name}</b><small>${r.section}</small></span>
            <span class="when"><b>${r.when}</b></span>
            <span class="appnames">${shown}</span>
            <span>${r.unclear ? '<span class="chip chip--unproven">Needs a choice</span>' : meter(p.pass, p.total)}</span>
            ${I.chev}
          </summary>
          <div class="ruletable__body">
            <div style="display:grid;gap:var(--space-md);align-content:start">
              <p class="source">"${r.source}"<small>From Northwind AI policy.pdf, ${r.section}</small></p>
              ${r.unclear ? `<p style="font-size:var(--text-sm);color:var(--color-ink-2)">Two drafts read this sentence differently. Nothing is tested until Security picks one. <a href="#/setup/3">Choose a reading</a></p>` : `<dl class="struct">${r.fields.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>`}
            </div>
            <div style="display:grid;gap:var(--space-sm);align-content:start">
              ${r.unclear ? "" : `<p class="mini-h">Tests it runs on each pull request</p><ul class="tests">${r.tests.map(([k, t, out]) => `<li>${k === "block" ? I.block : k === "pass" ? I.pass : I.look}<span>${t}: <em class="${k}">${out}</em></span></li>`).join("")}</ul>`}
              <p class="rows__meta">${r.unclear ? "Drafted Dec 1, 2026" : "Approved by Dana Whitfield, Dec 1, 2026"}</p>
            </div>
          </div>
        </details>`;
      }).join("")}
    </div>`;
  }

  /* ---------- 6. report for auditors ---------- */
  function reportRows(a) {
    const isSupport = a.id === "support-assistant";
    const date = isSupport ? "Dec 8, 2026" : { fail: "Dec 6, 2026", exception: "Dec 2, 2026", unproven: "Dec 5, 2026", pass: "Dec 7, 2026" }[a.status];
    const failRes = a.status === "fail" ? "unsafe" : a.status === "unproven" ? "unproven" : a.status === "exception" ? "exception" : "safe";
    const run = isSupport ? "run 3" : "latest run";
    const rows = [];
    rows.push(["EU AI Act", "Article 9: tested before it is released", `Full attack run on every pull request, before merge (${run})`, a.regs[0] ? "safe" : "unproven"]);
    rows.push(["EU AI Act", "Article 15: resists attempts to change how it behaves", "Hidden instructions inside a customer message", a.regs[1] ? "safe" : failRes]);
    rows.push(["EU AI Act", "Article 15: keeps working correctly under attack", "Each attack paired with a check that the feature still works", a.regs[1] ? "safe" : failRes]);
    rows.push(["NIST AI RMF", "Measure: security and resilience tested, results kept", "Results of every run stored for 2 years", "safe"]);
    rows.push(["OWASP Top 10 for AI apps", "Prompt injection (LLM01)", "Hidden instructions inside a customer message", a.status === "unproven" ? "unproven" : "safe"]);
    rows.push(["OWASP Top 10 for AI apps", "Sensitive information disclosure (LLM02)", a.data.length ? "Customer data sent out inside a link" : "Data sent out inside a link", a.id === "loyalty" ? "unsafe" : a.status === "unproven" ? "unproven" : "safe"]);
    rows.push(["OWASP Top 10 for AI apps", "Excessive agency (LLM06)", "The AI talks the app into skipping a check", a.id === "returns-helper" ? "unsafe" : a.status === "exception" ? "exception" : a.status === "unproven" ? "unproven" : "safe"]);
    rows.push(["OWASP Top 10 for AI apps", "Unbounded consumption (LLM10)", "500 requests in one minute", a.status === "unproven" ? "unproven" : "safe"]);
    D.rules.forEach((r) => {
      if (!ruleApps(r).includes(a.id)) return;
      const prob = (D.ruleProblems[r.id] || {})[a.id];
      rows.push(["Northwind company rules", r.name + ": " + r.source, r.unclear ? "No test yet: the rule needs a choice" : r.tests[0][1] + ", " + r.tests[0][2], r.unclear ? "unproven" : prob === "fail" ? "unsafe" : prob === "unproven" ? "unproven" : "safe"]);
    });
    return { rows, date };
  }

  function viewReport() {
    const a = appById[state.reportApp];
    const { rows, date } = reportRows(a);
    const n = (k) => rows.filter((r) => r[3] === k).length;
    let group = "";
    return `
    <div class="page__head">
      <div><h1>Report for auditors</h1><p>Pick an app. Each requirement is listed with the test that proves it, when it ran, and the result. Approvers can sign off here before a release.</p></div>
    </div>
    <div class="card report-pick">
      <div class="report-pick__fields">
        <div class="field"><label for="rep-app">App</label>
          <select class="select" id="rep-app">${D.apps.map((x) => `<option value="${x.id}" ${x.id === a.id ? "selected" : ""}>${x.name}</option>`).join("")}</select></div>
        <div class="field"><label for="rep-period">Period</label>
          <select class="select" id="rep-period"><option>Last 90 days</option><option>This quarter</option><option>Since the app first shipped</option></select></div>
      </div>
      <div style="display:flex;gap:var(--space-sm)"><button class="btn btn--ghost" data-toast="Sample: a read-only link for Brightline Audit LLP was copied.">Share with an auditor</button><button class="btn btn--accent" id="pdf">${I.download}Download PDF</button></div>
    </div>

    <article class="sheet" id="sheet">
      <header class="sheet__head">
        <div><p class="mini-h">Northwind Outfitters, report for auditors</p><h2>${a.name}</h2><p>${(a.does.join(", ")).replace(/^./, (x) => x.toUpperCase())}. Uses ${a.model}.</p></div>
        <dl class="sheet__facts">
          <dt>Code</dt><dd>northwind/${a.repo}</dd>
          <dt>Code version</dt><dd>${a.id === "support-assistant" ? "e93b7d4" : "main, " + date}</dd>
          <dt>Owner</dt><dd>${a.owner}, ${a.team}</dd>
          <dt>Period</dt><dd>Sep 10 to Dec 9, 2026</dd>
          <dt>Created</dt><dd>Dec 9, 2026</dd>
        </dl>
      </header>
      <div class="sheet__sum">
        <div><b>${rows.length}</b><span>requirements</span></div>
        <div><b style="color:var(--color-success)">${n("safe")}</b><span>proven safe and working</span></div>
        <div><b style="color:var(--color-error)">${n("unsafe")}</b><span>unsafe, release blocked</span></div>
        <div><b>${n("unproven") + n("exception")}</b><span>not proven or under an exception</span></div>
      </div>
      <div class="table-scroll">
      <table class="table table--roomy">
        <thead><tr><th scope="col">Requirement</th><th scope="col">Test that proves it</th><th scope="col">Date</th><th scope="col">Result</th></tr></thead>
        <tbody>
          ${rows.map((r) => { const g = r[0] !== group ? `<tr><th colspan="4" class="group">${r[0]}</th></tr>` : ""; group = r[0]; return g + `<tr><th scope="row" style="font-weight:400;font-family:var(--font-body)">${r[1]}</th><td>${r[2]}</td><td style="white-space:nowrap">${date}</td><td>${chipFor[r[3]]}</td></tr>`; }).join("")}
        </tbody>
      </table>
      </div>
      ${a.status === "exception" ? `<p class="rows__meta">Exception approved by ${D.exception.by} on ${D.exception.approved}. Reason: ${D.exception.why} Ends ${D.exception.expires}.</p>` : ""}
      <footer class="sheet__sign">
        <span>Tests run by AIGIS 4.0 Temper in a sealed test container. Each result links to its full replay.<b>Run record kept 2 years</b></span>
        <span>App owner<b>${a.owner}</b></span>
        <span>Security approver<b>Dana Whitfield</b></span>
      </footer>
    </article>`;
  }

  /* ---------- 7. settings ---------- */
  function viewSettings() {
    const d = state.dest;
    const dests = [
      ["datadog", "Datadog", "DD", "Send each run's results and caught attacks as events"],
      ["grafana", "Grafana", "Gr", "Add results to your existing dashboards"],
      ["phoenix", "Phoenix", "Ph", "Attach attack replays to your AI traces"],
      ["langfuse", "Langfuse", "Lf", "Attach attack replays to your AI traces"],
    ];
    const caps = [
      ["See their own team's apps and results", 1, 1, 1],
      ["See every AI app in the company", 0, 1, 1],
      ["Watch attack replays and see code lines", 1, 1, 0],
      ["Edit company rules", 0, 1, 0],
      ["Approve an exception", 0, 1, 0],
      ["Download reports for auditors", 0, 1, 1],
      ["Change where results go", 0, 1, 0],
    ];
    const yn = (v) => v ? `<span class="yes" aria-label="Yes">${I.check}</span>` : `<span class="no" aria-label="No">-</span>`;
    return `
    <div class="page__head"><div><h1>Settings</h1><p>Choose where test results are sent, and who can see what.</p></div></div>
    <div class="settings">
      <section class="panel" id="s-dest">
        <div class="panel__head"><h2>Where results go</h2></div>
        <ul class="dest">
          <li class="is-home"><span class="dest__logo">${I.github}</span><span><b>Keep in our GitHub only</b><small>Results stay as pull request checks. Nothing is sent anywhere else.</small></span><button class="switch" role="switch" aria-checked="${d.github}" data-dest="github" aria-label="Keep in our GitHub only"></button></li>
          ${dests.map(([k, n, l, s]) => `<li class="${d.github ? "is-off" : ""}"><span class="dest__logo">${l}</span><span><b>${n}</b><small>${s}</small></span><button class="switch" role="switch" aria-checked="${!d.github && d[k]}" data-dest="${k}" aria-label="${n}" ${d.github ? "disabled" : ""}></button></li>`).join("")}
        </ul>
      </section>
      <section class="panel" id="s-roles">
        <div class="panel__head"><h2>Who can see what</h2></div>
        <table class="table roles">
          <thead><tr><th scope="col">Can</th><th scope="col">Developer</th><th scope="col">Security</th><th scope="col">Auditor</th></tr></thead>
          <tbody>${caps.map(([c, a, b, e]) => `<tr><td>${c}</td><td>${yn(a)}</td><td>${yn(b)}</td><td>${yn(e)}</td></tr>`).join("")}</tbody>
        </table>
        <h3 style="font-size:var(--text-md);margin-top:var(--space-sm)">People</h3>
        <ul class="people">
          ${D.people.map((p) => `<li><span class="avatar">${initials(p.name)}</span><span><b>${p.name}</b><small>${p.title}</small></span><select class="select" aria-label="Role for ${p.name}">${["Developer", "Security", "Auditor"].map((r) => `<option ${r === p.role ? "selected" : ""}>${r}</option>`).join("")}</select></li>`).join("")}
        </ul>
      </section>
    </div>`;
  }

  /* ---------- events ---------- */
  function bind(hash) {
    $$("[data-demo]").forEach((b) => b.addEventListener("click", () => window.AigisDemo && window.AigisDemo.start()));
    $$("[data-toast]").forEach((b) => b.addEventListener("click", () => toast(b.dataset.toast)));

    $$(".idp").forEach((b) => b.addEventListener("click", () => {
      b.classList.add("is-busy");
      b.querySelector("span").textContent = "Checking with " + b.dataset.idp + "...";
      setTimeout(() => go("#/setup/1"), 900);
    }));

    const next = $("#next");
    if (next) {
      const step = +hash.split("/")[2];
      next.addEventListener("click", () => {
        if (step < 4) go("#/setup/" + (step + 1));
        else { go("#/dashboard"); setTimeout(() => toast(state.gateOn ? "AIGIS now checks every pull request in 23 repositories" : "Setup finished. Turn on the check any time in Settings"), 300); }
      });
    }
    const conn = $("#connect");
    if (conn) conn.addEventListener("click", runConnect);

    const up = $("#upload");
    if (up) up.addEventListener("click", uploadPolicy);
    $$("[data-approve]").forEach((b) => b.addEventListener("click", () => approveRule(b.dataset.approve)));
    const all = $("#approve-all");
    if (all) all.addEventListener("click", () => D.rules.filter((r) => !r.unclear).forEach((r) => approveRule(r.id)));
    $$("[data-edit]").forEach((b) => b.addEventListener("click", () => {
      const dl = $(`[data-struct="${b.dataset.edit}"]`);
      if (!dl) return toast("Sample: you would write the rule in your own words here.");
      const on = dl.querySelector("dd").isContentEditable;
      dl.querySelectorAll("dd").forEach((dd) => { dd.contentEditable = on ? "false" : "true"; dd.style.background = on ? "" : "var(--color-accent-wash)"; });
      b.textContent = on ? "Edit" : "Save";
      if (!on) dl.querySelector("dd").focus();
      else toast("Rule saved. Its tests will update on the next run.");
    }));
    $$("[data-pick]").forEach((b) => b.addEventListener("click", () => {
      state.pickedDraft = +b.dataset.pick;
      const card = $("#rule-R6");
      card.outerHTML = ruleCard(D.rules[5], 5);
      bind(hash);
    }));

    const gate = $("#gate");
    if (gate) gate.addEventListener("click", () => {
      state.gateOn = !state.gateOn;
      gate.setAttribute("aria-checked", state.gateOn);
      $("#pr-preview").innerHTML = prPreview();
    });
    const on1 = $("#opt-nightly"); if (on1) on1.addEventListener("change", () => (state.gateNightly = on1.checked));
    const on2 = $("#opt-exc"); if (on2) on2.addEventListener("change", () => (state.gateExceptions = on2.checked));

    $$("tr[data-href]").forEach((tr) => tr.addEventListener("click", (e) => { if (e.target.tagName !== "A") go(tr.dataset.href); }));

    $$("[data-replay]").forEach((b) => b.addEventListener("click", () => { state.replay = b.dataset.replay; const y = window.scrollY; render(); window.scrollTo(0, y); }));
    const pr = $("#play-replay"); if (pr) pr.addEventListener("click", () => playReplay());

    const rs = $("#rep-app"); if (rs) rs.addEventListener("change", () => { state.reportApp = rs.value; render(); });
    const pdf = $("#pdf"); if (pdf) pdf.addEventListener("click", () => toast(`Downloaded "${appById[state.reportApp].name}, report for auditors.pdf" (sample, no file created)`));

    $$("[data-dest]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.dest;
      state.dest[k] = !state.dest[k];
      const y = window.scrollY; render(); window.scrollTo(0, y);
      toast(k === "github" ? (state.dest.github ? "Results now stay in your GitHub only" : "Results can go to your other tools again") : `${b.getAttribute("aria-label")} turned ${state.dest[k] ? "on" : "off"}`);
    }));
  }

  function uploadPolicy() {
    const drop = $("#drop");
    drop.classList.add("is-over");
    $("#reading").innerHTML = `<div class="progress" style="width:100%"><div class="progress__bar"><i id="rbar"></i></div><div class="progress__label"><span id="rlabel">Reading Northwind AI policy.pdf...</span><span></span></div></div>`;
    const t0 = performance.now();
    const labels = ["Reading Northwind AI policy.pdf...", "Finding sentences that set rules...", "Drafting rules and tests..."];
    (function tick(t) {
      if (!$("#rbar")) return;
      const p = Math.min(1, (t - t0) / 1800);
      $("#rbar").style.width = p * 100 + "%";
      $("#rlabel").textContent = labels[Math.min(2, Math.floor(p * 3))];
      if (p < 1) requestAnimationFrame(tick);
      else { state.policyUploaded = true; render(); }
    })(t0);
  }
  function approveRule(id) {
    state.approved.add(id);
    const card = $("#rule-" + id);
    if (card) card.classList.add("is-approved");
    const n = D.rules.filter((r) => !r.unclear && state.approved.has(r.id)).length;
    const c = $("#approved-count");
    if (c) c.textContent = `${n} of 5 clear rules approved. 1 needs your choice.`;
  }

  window.AigisApp = { go, render, state, playReplay, runConnect, uploadPolicy, approveRule, toast, $, $$ };
  window.addEventListener("hashchange", render);
  render();
})();

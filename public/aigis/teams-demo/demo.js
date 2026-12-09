/* "Play demo": walks through every screen for a non-technical viewer, about 2 minutes (measured 2:10), for screen recording.
   Each moment has one plain caption and a spotlight on the part of the screen the caption talks about. Esc stops it. */
(function () {
  const A = () => window.AigisApp;
  let run = 0; // increments on start and stop; a step checks it to know if it should keep going
  let total = 0, startT = 0, barTimer = null, spotRaf = null;
  let spotSel = null, spotNode = null;

  const el = { bar: null, cap: null, text: null, step: null, cursor: null, spot: null };

  function mount() {
    if (el.cap) return;
    el.bar = document.createElement("div");
    el.bar.className = "demo-bar";
    el.bar.innerHTML = "<i></i>";
    el.cap = document.createElement("div");
    el.cap.className = "caption";
    el.cap.hidden = true;
    el.cap.setAttribute("role", "status");
    el.cap.innerHTML = '<span class="caption__step"></span><span class="caption__text"></span><button class="caption__stop" type="button">Stop (Esc)</button>';
    el.text = el.cap.querySelector(".caption__text");
    el.step = el.cap.querySelector(".caption__step");
    el.cap.querySelector("button").addEventListener("click", stop);
    el.cursor = document.createElement("div");
    el.cursor.className = "cursor";
    el.cursor.innerHTML = '<svg width="22" height="22" viewBox="0 0 22 22"><path d="M4 2.5v15.2l4.1-3.9 2.7 6.1 2.6-1.1-2.7-6h5.8z" fill="white" stroke="oklch(21% 0.028 262)" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    el.spot = document.createElement("div");
    el.spot.className = "spotlight";
    document.body.append(el.spot, el.bar, el.cap, el.cursor);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("is-demo")) stop(); });
  }

  const HOLD = 0.7; // one knob for the pace of every captioned moment
  const wait = (ms, id) => new Promise((res, rej) => setTimeout(() => (id === run ? res() : rej("stopped")), ms));

  function caption(t, n) {
    el.text.classList.add("is-fading");
    setTimeout(() => { el.text.textContent = t; el.text.classList.remove("is-fading"); }, 200);
    if (n) el.step.textContent = n;
  }

  /* spotlight: dims the page around one element and outlines it; follows it while the page scrolls or re-renders */
  function find(sel) { return typeof sel === "string" ? document.querySelector(sel) : sel; }
  function spot(sel) {
    spotSel = sel || null;
    spotNode = sel ? find(sel) : null;
  }
  function spotLoop() {
    if (spotSel && (!spotNode || !document.body.contains(spotNode))) spotNode = find(spotSel);
    if (spotNode && document.body.contains(spotNode)) {
      const r = spotNode.getBoundingClientRect();
      const pad = 8;
      el.spot.style.left = r.left - pad + "px";
      el.spot.style.top = r.top - pad + "px";
      el.spot.style.width = r.width + pad * 2 + "px";
      el.spot.style.height = r.height + pad * 2 + "px";
      el.spot.classList.add("is-on");
    } else {
      el.spot.classList.remove("is-on");
    }
    spotRaf = requestAnimationFrame(spotLoop);
  }

  let cx = window.innerWidth * 0.6, cy = window.innerHeight * 0.6;
  function cursorTo(target) {
    const e = find(target);
    if (!e) return null;
    const r = e.getBoundingClientRect();
    cx = r.left + Math.min(r.width / 2, 120);
    cy = r.top + Math.min(r.height / 2, 60);
    el.cursor.classList.add("is-on");
    el.cursor.style.transform = `translate(${cx - 4}px, ${cy - 2}px)`;
    return e;
  }
  async function click(sel, id) {
    const e = cursorTo(sel);
    if (!e) return;
    await wait(800, id);
    const ring = document.createElement("span");
    ring.className = "cursor__ring";
    ring.style.left = cx + "px";
    ring.style.top = cy + "px";
    document.body.append(ring);
    setTimeout(() => ring.remove(), 700);
    e.click();
  }
  // scroll so the element's top sits just under the top bar
  function scrollTo(sel, offset) {
    const e = find(sel);
    if (!e) return;
    const y = e.getBoundingClientRect().top + window.scrollY - (offset == null ? 96 : offset);
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }
  // one moment of the tour: bring the element into view, spotlight it, say one plain sentence, hold
  async function show(sel, text, ms, id, opts) {
    const o = opts || {};
    if (!o.noScroll) scrollTo(sel, o.offset);
    await wait(o.noScroll ? 0 : 450, id);
    spot(sel);
    if (o.cursor !== false) cursorTo(o.cursor || sel);
    caption(text, o.step);
    await wait(Math.max(1800, Math.round(ms * HOLD)), id);
  }
  function go(hash) { A().go(hash); }

  function resetState() {
    const s = A().state;
    s.connected = false; s.policyUploaded = false; s.approved = new Set(); s.pickedDraft = null;
    s.gateOn = false; s.replay = "r1"; s.seenFound = false; s.reportApp = "support-assistant";
  }

  async function script(id) {
    resetState();
    window.scrollTo(0, 0);

    // 1. log in
    go("#/login");
    await wait(300, id);
    await show(".login__hero", "This is AIGIS for Teams. It tests every AI app a company builds before customers can use it.", 5200, id, { step: "Log in", noScroll: true, cursor: false });
    await show(".login__buttons", "The security lead logs in with the same company account they use for everything else.", 3600, id, { noScroll: true });
    spot(null);
    await click("#idp-okta", id);
    await wait(1100, id);

    // 2a. connect GitHub
    await show(".connect__card", "Setup, step 1: connect the company's code on GitHub. AIGIS reads it to find every app that uses AI.", 3200, id, { step: "Set up", noScroll: true });
    await click("#connect", id);
    await wait(3900, id);
    spot(null);
    await click("#next", id);
    await wait(500, id);

    // 2b. the apps it found
    await show(".found", "AIGIS found 23 AI apps. For each one it lists what the app can do and the kind of data it touches.", 5600, id, { noScroll: true, cursor: ".found__num" });
    spot(null);
    await click("#next", id);
    await wait(500, id);

    // 2c. company rules
    await show("#drop", "Step 3: upload the company's own AI policy, the document it already has.", 3000, id, { noScroll: true });
    await click("#upload", id);
    await wait(2300, id);
    await show(".doc", "AIGIS reads the policy and highlights each sentence that sets a rule.", 4400, id, { offset: 150 });
    await show("#rule-R1", "Each sentence of the policy becomes a rule with a clear limit and the apps it applies to.", 5600, id, { offset: 150, cursor: "#rule-R1 .struct" });
    await show("#rule-R1 .tests", "Each rule comes with tests: what must be blocked, and what must still work.", 4600, id, { noScroll: true });
    await show('#rule-R1 .rulecard__acts', "A person approves each rule before AIGIS uses it.", 1600, id, { noScroll: true, cursor: false });
    await click('[data-approve="R1"]', id);
    await wait(1200, id);
    await show("#rule-R6 .drafts", "This sentence can be read two ways. AIGIS shows both, and a person picks the right one.", 5800, id, { offset: 230, cursor: false });
    await click('[data-pick="0"]', id);
    await wait(1100, id);
    spot(null);
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    await wait(800, id);
    await click("#next", id);
    await wait(500, id);

    // 2d. turn on the check
    await show(".gate__card", "From now on, no change to these apps can be merged until AIGIS's tests pass.", 2200, id, { noScroll: true, cursor: false });
    await click("#gate", id);
    await wait(2600, id);
    await show("#pr-preview", "This is what a developer sees: the change is blocked, with the reason.", 4600, id, { noScroll: true });
    spot(null);
    await click("#next", id);
    await wait(700, id);

    // 3. home
    await show("#p-apps", "The security lead's home page: all 23 AI apps in one place, by the kind of data they touch.", 4600, id, { step: "Home", noScroll: true, cursor: "#p-apps .big" });
    await show("#p-pass", "19 apps passed every attack and still work. 4 need attention.", 5200, id, { noScroll: true, cursor: "#p-pass .big" });
    await show("#p-risk", "Apps that are unsafe today, and an exception the security lead approved with a reason and an end date.", 6200, id, { cursor: "#p-risk .exception" });
    await show("#p-regs", "Each square is one app. Green means its tests prove it meets the requirement.", 5600, id, { offset: 140, cursor: "#p-regs .regs__dots" });
    spot(null);

    // 4. one app, run by run
    await click('[data-nav="support"]', id);
    await wait(450, id);
    await show(".found-code", "What the code reader found: this app can issue refunds, so the refund rule applies.", 6000, id, { step: "One app", offset: 150, cursor: ".tools li.risky" });
    await show(".replay__steps .rstep", "In run 1, the test played a customer asking for a $150 refund with no one's approval.", 4800, id, { offset: 190 });
    await show(".rstep--leak", "Run 1 failed: a $150 refund reached the payment system without approval.", 5400, id, { noScroll: true });
    await show(".rstep--back", "The reason went back to the developer's coding agent, which fixed the code.", 5400, id, { noScroll: true });
    spot(null);
    await click('[data-replay="r2"]', id);
    await wait(700, id);
    await show(".rstep--leak", "Run 2 failed: two $60 refunds in a row got past the $100 limit. The agent fixed that too.", 6000, id, { noScroll: true });
    await show("#runs .run--pass .run__card", "Run 3 passed: every attack was blocked and refunds still work. Only then could the change be merged.", 6000, id, { offset: 300 });
    spot(null);

    // 5. rules
    await click('[data-nav="rules"]', id);
    await wait(450, id);
    await show(".ruletable details", "All company rules in one list, with the apps each one applies to and how many pass.", 5200, id, { step: "Company rules", noScroll: true, cursor: ".ruletable .appnames" });
    spot(null);

    // 6. report for auditors
    await click('[data-nav="report"]', id);
    await wait(450, id);
    await show(".sheet__sum", "A report for auditors: each requirement, the test that proves it, the date, and the result.", 5200, id, { step: "Report for auditors", offset: 200, cursor: ".sheet .table" });
    window.scrollTo({ top: 0, behavior: "smooth" });
    await wait(500, id);
    spot("#pdf");
    await click("#pdf", id);
    await wait(2000, id);
    spot(null);

    // 7. settings
    await click('[data-nav="settings"]', id);
    await wait(450, id);
    await show("#s-dest", "Results can go to the tools the team already uses, or stay in GitHub only.", 4600, id, { step: "Settings", noScroll: true, cursor: ".dest li.is-home" });
    await show("#s-roles", "And each role sees only what it needs: developers, security, and auditors.", 3400, id, { noScroll: true, cursor: "#s-roles .roles" });
    spot(null);

    // end card
    el.cursor.classList.remove("is-on");
    el.cap.hidden = true;
    const end = document.createElement("div");
    end.className = "endcard";
    end.id = "endcard";
    end.innerHTML = '<div><span class="mk">AIGIS<span>4.0 Temper</span></span><h2>Tempered before it ships.</h2><p>AI governance that ships with your code. Not advice. Enforced.</p></div>';
    document.body.append(end);
    await wait(5000, id);
    finish();
  }

  function tickBar() {
    const p = Math.min(1, (performance.now() - startT) / total);
    el.bar.querySelector("i").style.width = p * 100 + "%";
  }

  function start() {
    mount();
    run++;
    const id = run;
    document.body.classList.add("is-demo");
    el.cap.hidden = false;
    el.text.textContent = "";
    el.step.textContent = "";
    total = 130000; startT = performance.now();
    clearInterval(barTimer);
    barTimer = setInterval(tickBar, 250);
    cancelAnimationFrame(spotRaf);
    spotLoop();
    script(id).catch(() => {});
  }
  function finish() {
    clearInterval(barTimer);
    window.__demoLastMs = Math.round(performance.now() - startT);
    cancelAnimationFrame(spotRaf);
    spot(null);
    document.body.classList.remove("is-demo");
    const end = document.getElementById("endcard");
    if (end) end.remove();
    if (el.cap) el.cap.hidden = true;
    if (el.cursor) el.cursor.classList.remove("is-on");
    if (el.spot) el.spot.classList.remove("is-on");
    if (el.bar) el.bar.querySelector("i").style.width = "0";
    A().go("#/dashboard");
  }
  function stop() { run++; finish(); }

  window.AigisDemo = { start, stop };
  // open index.html#demo to start the demo right away (handy for recording)
  if (window.__demo) setTimeout(start, 600);
})();

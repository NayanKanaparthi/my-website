/**
 * Outbox: a letter tray holding seven sealed envelopes, flap side out. At rest
 * one letter stands half out of the tray with its seal bright: the one the
 * eye starts on. The envelope under the pointer stands up and lifts; the ones
 * in front lean forward and the ones behind lean back, staggered outwards from
 * it on the 700ms lift curve. The slider is the stagger, in ms.
 *
 * The pattern: discrete items, as in Riffle. Tweens, a stagger by distance,
 * identity carried by geometry (the flap's V and its seal), and a hit test on
 * static bands along the resting top edges.
 */
const {
  Cam, clamp, facing, fillet, fit, hull, open, poly, proj, rad, ringAt, rrect, run, seg,
  tdone, tset, tval, tween, disposer, mk, place, pointer, reflect, register,
} = HL;

const N = 7, W = 88, H = 54, G = 14, TK = 1.4, MARK = N - 1;
const REST = -12, BACK = -24, FWD = 20, LIFT = 16, OUT = 7, OUT_TH = -3;
const X0 = -5, X1 = W + 5, Y0 = -9, Y1 = (N - 1) * G + 9, WH = 20, WR = 6, WT = 2.4;

const LR = (pts) => (pts[0][0] <= pts[pts.length - 1][0] ? pts : pts.slice().reverse());

/** The tray, which never moves: `far` is painted before the letters, `near` after them. */
function tray(P, front, outer, inner) {
  const far = [
    [poly(hull(ringAt(P, outer, 0).concat(ringAt(P, outer, WH)))), "sil"],
    [poly(ringAt(P, inner, WH)), "nf"],
    [open(ringAt(P, run(inner, (q) => !front(q)), 2.5)), "nf lo"],
  ];
  const iF = LR(ringAt(P, run(inner, front), WH)), oT = LR(ringAt(P, run(outer, front), WH)), oB = LR(ringAt(P, run(outer, front), 0));
  // a label holder on the tray's front: an empty frame, as real outbox trays have
  const hx = (X0 + X1) / 2, onFront = (ring) => ring.map((q) => P(q.u, Y1, q.v));
  const near = [
    [poly([...iF, oT[oT.length - 1], ...oB.slice().reverse(), oT[0]]), "fo"],
    [open(oT), "nf lo"],
    [open(iF), "nf"],
    [open([oT[0], ...oB, oT[oT.length - 1]]), "nf sil"],
    [poly(onFront(rrect(hx - 14, 6, hx + 14, 13, 2, 5))), "nf"],
    [poly(onFront(rrect(hx - 12.4, 7.5, hx + 12.4, 11.5, 1.2, 5))), "nf lo"],
  ];
  return { far, near };
}

/** The envelope's outline, upright in its own plane: soft corners, a touch rounder at the top. */
const SHAPE = fillet([[0, 0], [W, 0], [W, H], [0, H]], [1.6, 1.6, 3.2, 3.2]);

/** Envelope i leaning th degrees (negative leans back), lifted by `lift`: its paths, and where its seal sits. */
function pose(P, i, th, lift) {
  const yb = i * G, s = Math.sin(rad(th)), c = Math.cos(rad(th));
  const w = (u, v) => P(u, yb + v * s, v * c + lift);
  const wb = (u, v) => P(u, yb + v * s - TK * c, v * c + TK * s + lift);
  const tip = [W / 2, H * 0.4];
  return {
    back: poly(SHAPE.map((p) => wb(p[0], p[1]))),
    face: poly(SHAPE.map((p) => w(p[0], p[1]))),
    flap: open([w(3, H - 2.5), w(tip[0], tip[1]), w(W - 3, H - 2.5)]),
    seams: seg(w(3, 3), w(W * 0.36, H * 0.3)) + seg(w(W - 3, 3), w(W * 0.64, H * 0.3)),
    seal: w(tip[0], tip[1] - 0.2),
  };
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  const C = Cam(45, 0.5, 1.6);
  fit(C, [[X0, Y0, 0], [X1, Y1, -8], [X1, Y0, 0], [X0, Y1, 0], [X0, Y0, H], [X1, Y0, H + LIFT]], 200, 166);
  const P = proj(C), front = facing(C);
  const outer = rrect(X0, Y0, X1, Y1, WR, 6), inner = rrect(X0 + WT, Y0 + WT, X1 - WT, Y1 - WT, WR - WT, 6);
  const paths = tray(P, front, outer, inner);

  const g = mk("g", {}, svg);
  reflect(svg, g, P, front, outer, 0, 14);
  for (const [d, cls] of paths.far) mk("path", { d, class: cls }, g);

  // rest is composed: every letter leans back, and one stands half out of the tray
  const restA = (i) => (i === MARK ? OUT_TH : REST), restZ = (i) => (i === MARK ? OUT : 0);
  const letters = [];
  for (let i = 0; i < N; i++) {
    const grp = mk("g", {}, g);
    const back = mk("path", { class: "lo" }, grp), face = mk("path", { class: "sil" }, grp);
    const seams = mk("path", { class: "nf lo" }, grp), flap = mk("path", { class: "nf" }, grp);
    const seal = mk("circle", { r: 1.5, class: "dot " + (i === MARK ? "" : "off") }, grp);
    letters.push({ back, face, seams, flap, seal, a: tween(restA(i)), z: tween(restZ(i)) });
  }

  for (const [d, cls] of paths.near) mk("path", { d, class: cls }, g);

  // hit bands: oblique strips along the RESTING top edges. They never move, and nothing draws them.
  const top = (i) => P(W / 2, i * G + H * Math.sin(rad(REST)), H * Math.cos(rad(REST)));
  const c0 = top(0), c1 = top(1), d = [c1[0] - c0[0], c1[1] - c0[1]];
  const px0 = P(0, 0, 0), px1 = P(1, 0, 0), ex = [px1[0] - px0[0], px1[1] - px0[1]];
  const HALF = W / 2 + 6, det = d[0] * ex[1] - d[1] * ex[0];

  function hit([x, y]) {
    const qx = x - c0[0], qy = y - c0[1];
    const s = (qx * ex[1] - qy * ex[0]) / det, r = (d[0] * qy - d[1] * qx) / det;
    if (Math.abs(r) > HALF || s < -0.5 || s > N + 1) return -1;
    return clamp(Math.round(s), 0, N - 1);
  }

  function draw(i, th, lift) {
    const lt = letters[i], q = pose(P, i, th, lift);
    lt.back.setAttribute("d", q.back);
    lt.face.setAttribute("d", q.face);
    lt.seams.setAttribute("d", q.seams);
    lt.flap.setAttribute("d", q.flap);
    place(lt.seal, q.seal);
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    letters.forEach((lt, i) => { draw(i, tval(lt.a, now), tval(lt.z, now)); if (!tdone(lt.a, now) || !tdone(lt.z, now)) moving = true; });
    return moving;
  });
  bag.add(B.unregister);

  let act = -1;
  const caption = (a) => (a < 0 ? "rest" : "letter " + (a + 1));
  /** Pulls letter a (-1 puts them all back). The stagger spreads out from the letter pulled, or the one let go. */
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    letters.forEach((lt, i) => {
      const delay = Math.abs(i - from) * stag;
      const th = a < 0 ? restA(i) : i < a ? BACK : i > a ? FWD : 0;
      tset(lt.a, th, now, delay); tset(lt.z, a < 0 ? restZ(i) : a === i ? LIFT : 0, now, delay);
      lt.face.classList.toggle("hi", i === a); lt.flap.classList.toggle("hi", i === a);
      const lit = a < 0 ? i === MARK : i === a;
      lt.seal.setAttribute("class", "dot" + (lit ? "" : " off"));
    });
    read.textContent = caption(a);
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { stag = v; },
    destroy: bag.dispose,
  };
}

hairline({
  name: "outbox",
  means: "Seven sealed letters in an outbox tray: the one under the pointer stands up to be read, its neighbours lean away in turn.",
  rules: [1, 2, 5, 10],
  range: [0, 40, 90],
  tour: [[150, 170], [205, 130], [265, 110], null],
  mount,
});

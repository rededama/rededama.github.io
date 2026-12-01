/*
  Illustrative stem map of a 1-ha permanent plot (100 m x 100 m).
  Not real data: trees are generated from a fixed seed so the drawing
  is the same on every visit. It shows the three processes the network
  measures between censuses: survival (and growth), mortality, recruitment.
*/
(function () {
  const host = document.getElementById("stem-map");
  if (!host) return;
  const LANG = (document.documentElement.lang || "en").toLowerCase().slice(0, 2);
  const T = (en, pt, es) => (LANG === "pt" ? pt : LANG === "es" ? es : en);

  // Deterministic random numbers
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rand = mulberry32(20230701);
  const expo = (mean) => -Math.log(1 - rand()) * mean;
  const radius = (dbh) => 0.45 + dbh * 0.028;

  // Place trees with a little clustering and no heavy overlap
  const centres = Array.from({ length: 6 }, () => [8 + rand() * 84, 8 + rand() * 84]);
  const trees = [];
  function place(dbh, near) {
    const r = radius(dbh);
    for (let k = 0; k < 40; k++) {
      let x, y;
      if (near) { x = near[0] + (rand() - 0.5) * 12; y = near[1] + (rand() - 0.5) * 12; }
      else if (rand() < 0.3) { const c = centres[Math.floor(rand() * centres.length)]; x = c[0] + (rand() - 0.5) * 22; y = c[1] + (rand() - 0.5) * 22; }
      else { x = 1 + rand() * 98; y = 1 + rand() * 98; }
      if (x < r || y < r || x > 100 - r || y > 100 - r) continue;
      const clash = trees.some((t) => Math.hypot(t.x - x, t.y - y) < (t.r2 || t.r) + r + 0.25);
      if (!clash) return { x, y };
    }
    return null;
  }

  for (let i = 0; i < 175; i++) {
    const dbh = Math.min(5 + expo(11), 95);
    const p = place(dbh);
    if (!p) continue;
    const dies = rand() < (dbh < 10 ? 0.14 : 0.07);
    const growth = 1 + 0.02 + rand() * 0.07;
    trees.push({ x: p.x, y: p.y, dbh, r: radius(dbh), r2: dies ? radius(dbh) : radius(dbh * growth), fate: dies ? "dead" : "alive" });
  }
  const dead = trees.filter((t) => t.fate === "dead");
  const nRecruits = 22;
  for (let i = 0; i < nRecruits; i++) {
    const dbh = 5 + rand() * 2.5;
    const gap = rand() < 0.55 && dead.length ? dead[Math.floor(rand() * dead.length)] : null;
    const p = place(dbh, gap ? [gap.x, gap.y] : null);
    if (!p) continue;
    trees.push({ x: p.x, y: p.y, dbh, r: radius(dbh), r2: radius(dbh), fate: "recruit" });
  }

  const nFirst = trees.filter((t) => t.fate !== "recruit").length;
  const nDead = dead.length;
  const nRec = trees.filter((t) => t.fate === "recruit").length;
  const nSurv = nFirst - nDead;

  // Draw
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "-1.5 -1.5 103 103");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", T(
    "Illustrative stem map of a one-hectare forest plot showing surviving, dead and newly recruited trees between two censuses.",
    "Mapa ilustrativo de uma parcela florestal de um hectare, com árvores sobreviventes, mortas e recrutadas entre dois censos.",
    "Mapa ilustrativo de una parcela forestal de una hectárea, con árboles sobrevivientes, muertos y reclutados entre dos censos."));
  const grid = document.createElementNS(NS, "g");
  grid.setAttribute("class", "grid");
  for (let v = 20; v < 100; v += 20) {
    for (const [x1, y1, x2, y2] of [[v, 0, v, 100], [0, v, 100, v]]) {
      const l = document.createElementNS(NS, "line");
      l.setAttribute("x1", x1); l.setAttribute("y1", y1); l.setAttribute("x2", x2); l.setAttribute("y2", y2);
      grid.appendChild(l);
    }
  }
  svg.appendChild(grid);
  const frame = document.createElementNS(NS, "rect");
  frame.setAttribute("class", "frame"); frame.setAttribute("x", 0); frame.setAttribute("y", 0);
  frame.setAttribute("width", 100); frame.setAttribute("height", 100);
  svg.appendChild(frame);

  const g = document.createElementNS(NS, "g");
  // Big trees first so small ones stay visible on top
  trees.slice().sort((a, b) => b.dbh - a.dbh).forEach((t) => {
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", t.x.toFixed(2)); c.setAttribute("cy", t.y.toFixed(2));
    c.setAttribute("r", t.r.toFixed(2));
    t.el = c;
    g.appendChild(c);
  });
  svg.appendChild(g);
  host.appendChild(svg);

  const status = document.getElementById("stem-status");
  const buttons = document.querySelectorAll(".census-toggle button");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let tween = null;

  function setRadii(progress) {
    trees.forEach((t) => {
      if (t.fate === "alive") t.el.setAttribute("r", (t.r + (t.r2 - t.r) * progress).toFixed(3));
    });
  }

  function show(census, animate) {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.census === String(census))));
    trees.forEach((t) => {
      let cls = "tree ";
      if (census === 1) cls += t.fate === "recruit" ? "recruit hidden" : "alive";
      else cls += t.fate;
      t.el.setAttribute("class", cls);
    });
    if (tween) cancelAnimationFrame(tween);
    const target = census === 2 ? 1 : 0;
    if (!animate || reduce) { setRadii(target); }
    else {
      const start = performance.now();
      const from = target === 1 ? 0 : 1;
      const step = (now) => {
        const k = Math.min((now - start) / 900, 1);
        const e = 1 - Math.pow(1 - k, 3);
        setRadii(from + (target - from) * e);
        if (k < 1) tween = requestAnimationFrame(step);
      };
      tween = requestAnimationFrame(step);
    }
    if (status) {
      status.textContent = census === 1
        ? T(`${nFirst} trees with stem diameter of 5 cm or more`,
            `${nFirst} árvores com diâmetro do tronco de 5 cm ou mais`,
            `${nFirst} árboles con diámetro del tronco de 5 cm o más`)
        : T(`${nSurv} survived and grew, ${nDead} died, ${nRec} recruited`,
            `${nSurv} sobreviveram e cresceram, ${nDead} morreram, ${nRec} foram recrutadas`,
            `${nSurv} sobrevivieron y crecieron, ${nDead} murieron, ${nRec} fueron reclutados`);
    }
  }

  let autoplay = null;
  buttons.forEach((b) => b.addEventListener("click", () => {
    clearTimeout(autoplay);
    show(Number(b.dataset.census), true);
  }));

  if (reduce) { show(2, false); }
  else {
    show(1, false);
    autoplay = setTimeout(() => show(2, true), 1300);
  }
})();

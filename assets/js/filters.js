/* Search and filter for the People directory and the Publications list. */
(function () {
  const LANG = (document.documentElement.lang || "en").toLowerCase().slice(0, 2);
  const T = (en, pt, es) => (LANG === "pt" ? pt : LANG === "es" ? es : en);
  document.querySelectorAll("input[placeholder]").forEach((el) => {
    if (LANG === "pt" && el.dataset.placeholderPt) el.placeholder = el.dataset.placeholderPt;
    if (LANG === "es" && el.dataset.placeholderEs) el.placeholder = el.dataset.placeholderEs;
  });
  const fold = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  // ---------- People ----------
  const peopleSearch = document.getElementById("people-search");
  if (peopleSearch) {
    const insts = Array.from(document.querySelectorAll(".inst"));
    const heads = Array.from(document.querySelectorAll("[data-region-head]"));
    const chips = Array.from(document.querySelectorAll("[data-region-filter]"));
    const empty = document.getElementById("people-empty");
    insts.forEach((n) => { n._text = fold(n.textContent); });
    let region = "all";

    const apply = () => {
      const q = fold(peopleSearch.value.trim());
      let shown = 0;
      insts.forEach((n) => {
        const ok = (region === "all" || n.dataset.region === region) && (!q || n._text.includes(q));
        n.hidden = !ok;
        // When searching for a person, show only the matching members
        n.querySelectorAll(".member").forEach((m) => {
          m.hidden = !!q && !fold(n.querySelector("h3").textContent + " " + n.querySelector(".place").textContent).includes(q) && !fold(m.textContent).includes(q);
        });
        if (ok) shown++;
      });
      heads.forEach((h) => {
        h.hidden = !insts.some((n) => !n.hidden && n.dataset.region === h.dataset.regionHead);
      });
      if (empty) {
        empty.hidden = shown > 0;
        const term = empty.querySelector(".term");
        if (term) term.textContent = peopleSearch.value.trim();
      }
      document.dispatchEvent(new CustomEvent("dama:filtered"));
    };

    peopleSearch.addEventListener("input", apply);
    chips.forEach((c) => c.addEventListener("click", () => {
      region = c.dataset.regionFilter;
      chips.forEach((o) => o.setAttribute("aria-pressed", String(o === c)));
      apply();
    }));
    const clear = document.getElementById("people-clear");
    if (clear) clear.addEventListener("click", () => {
      peopleSearch.value = ""; region = "all";
      chips.forEach((o) => o.setAttribute("aria-pressed", String(o.dataset.regionFilter === "all")));
      apply(); peopleSearch.focus();
    });
  }

  // ---------- Publications: highlight members, shorten long author lists ----------
  const index = document.querySelectorAll("#member-index li");
  if (index.length) {
    const key = (name) => {
      const t = fold(name).replace(/[\u2010-\u2015]/g, "-").replace(/\./g, " ").split(/\s+/).filter(Boolean);
      return t.length ? t[t.length - 1] + "|" + t[0][0] : "";
    };
    const members = new Set(Array.from(index).map((li) => key(li.textContent)));
    document.querySelectorAll(".pub-authors").forEach((box) => {
      const names = Array.from(box.querySelectorAll(".author"));
      names.forEach((n) => { if (members.has(key(n.querySelector(".nm").textContent))) n.classList.add("is-member"); });
      const LIMIT = 10;
      if (names.length > LIMIT + 2) {
        const extra = names.length - LIMIT;
        box.classList.add("is-collapsed");
        names.slice(LIMIT).forEach((n) => n.classList.add("overflow"));
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dama-linkbtn more-authors";
        const moreText = T(`and ${extra} more`, `e mais ${extra}`, `y ${extra} más`);
        const lessText = T("show fewer", "mostrar menos", "mostrar menos");
        btn.textContent = moreText;
        btn.setAttribute("aria-expanded", "false");
        btn.addEventListener("click", () => {
          const open = box.classList.toggle("is-collapsed") === false;
          btn.textContent = open ? lessText : moreText;
          btn.setAttribute("aria-expanded", String(open));
        });
        box.appendChild(btn);
      }
    });
  }

  // ---------- Publications ----------
  const pubSearch = document.getElementById("pub-search");
  if (pubSearch) {
    const rows = Array.from(document.querySelectorAll(".pub-groups .pub-row"));
    const groups = Array.from(document.querySelectorAll(".pub-year-group"));
    const status = document.getElementById("pub-status");
    const empty = document.getElementById("pub-empty");
    const total = rows.length;
    rows.forEach((r) => { r._text = fold(r.textContent + " " + r.closest(".pub-year-group").dataset.year); });

    const apply = () => {
      const q = fold(pubSearch.value.trim());
      let shown = 0;
      rows.forEach((r) => { r.hidden = !!q && !r._text.includes(q); if (!r.hidden) shown++; });
      groups.forEach((g) => { g.hidden = !g.querySelector(".pub-row:not([hidden])"); });
      if (status) status.textContent = q ? T(`Showing ${shown} of ${total}`, `${shown} de ${total}`, `${shown} de ${total}`) : "";
      if (empty) {
        empty.hidden = shown > 0;
        const term = empty.querySelector(".term");
        if (term) term.textContent = pubSearch.value.trim();
      }
    };
    pubSearch.addEventListener("input", apply);
    const clear = document.getElementById("pub-clear");
    if (clear) clear.addEventListener("click", () => { pubSearch.value = ""; apply(); pubSearch.focus(); });
  }
})();

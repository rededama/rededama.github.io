/*
  Network map on the People page.
  Reads the institutions from the directory below the map (one source of
  truth: data/network.yml) and draws them on a light base map made from
  Natural Earth country borders. No external tile server is needed.
*/
(function () {
  const el = document.getElementById("dama-map");
  if (!el || !window.L) return;

  const LANG = (document.documentElement.lang || "en").toLowerCase().slice(0, 2);
  const T = (en, pt, es) => (LANG === "pt" ? pt : LANG === "es" ? es : en);
  const css = getComputedStyle(document.documentElement);
  const C = (name, fallback) => (css.getPropertyValue(name) || fallback).trim();
  const canopy = C("--canopy", "#13302B");
  const moss = C("--moss", "#3E6B57");
  const violet = C("--quaresmeira", "#6B3FA0");

  const map = L.map(el, {
    zoomSnap: 0.25,
    scrollWheelZoom: false,
    worldCopyJump: true,
    attributionControl: true,
    minZoom: 1.5,
    maxZoom: 9
  });
  map.setView([5, -40], 2);
  map.attributionControl.setPrefix(false);
  map.attributionControl.addAttribution(T("Borders: Natural Earth", "Limites: Natural Earth", "Límites: Natural Earth"));

  if (window.DAMA_COUNTRIES) {
    L.geoJSON(window.DAMA_COUNTRIES, {
      interactive: false,
      style: (f) => f.properties.n === "Brazil"
        ? { fillColor: "#FBFCFA", fillOpacity: 1, color: moss, weight: 1.1 }
        : { fillColor: "#EEF2EE", fillOpacity: 1, color: "rgba(19,48,43,0.28)", weight: 0.6 }
    }).addTo(map);
  }

  const insts = Array.from(document.querySelectorAll(".inst[data-lat]"));
  const markers = [];
  insts.forEach((node) => {
    const lat = parseFloat(node.dataset.lat), lon = parseFloat(node.dataset.lon);
    if (isNaN(lat) || isNaN(lon)) return;
    const name = node.querySelector("h3").textContent.trim();
    const placeEl = node.querySelector(".place .l-" + LANG) || node.querySelector(".place");
    const place = placeEl.textContent.trim();
    const people = Array.from(node.querySelectorAll(".member .name")).map((n) => n.textContent.trim());
    const m = L.circleMarker([lat, lon], {
      radius: 5 + people.length * 2.2,
      fillColor: violet, fillOpacity: 0.85,
      color: "#fff", weight: 1.5
    }).addTo(map);
    const one = people.length === 1;
    const word = T(one ? "researcher" : "researchers", one ? "pesquisador(a)" : "pesquisadores", one ? "investigador(a)" : "investigadores");
    m.bindTooltip(`${node.dataset.short}: ${people.length} ${word}`, { direction: "top", offset: [0, -4] });
    const list = people.map((p) => `<li>${p}</li>`).join("");
    m.bindPopup(`<h4>${name}</h4><div>${place}</div><ul>${list}</ul><a href="#${node.id}" class="jump">${T("Show in the directory", "Ver no diretório", "Ver en el directorio")}</a>`);
    m.on("popupopen", (e) => {
      const a = e.popup.getElement().querySelector("a.jump");
      if (a) a.addEventListener("click", (ev) => {
        ev.preventDefault();
        node.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
        node.classList.add("is-flash");
        setTimeout(() => node.classList.remove("is-flash"), 1600);
      });
    });
    markers.push({ m, node, brazil: node.dataset.country === "Brazil" });
  });

  const fit = (which) => {
    const pts = markers.filter((k) => which === "all" || k.brazil).map((k) => k.m.getLatLng());
    if (pts.length) map.fitBounds(L.latLngBounds(pts), { padding: [40, 40], maxZoom: 6 });
    document.querySelectorAll("[data-fit]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.fit === which)));
  };
  document.querySelectorAll("[data-fit]").forEach((b) => b.addEventListener("click", () => fit(b.dataset.fit)));
  fit("all");

  // Dim institutions hidden by the directory filters
  document.addEventListener("dama:filtered", () => {
    markers.forEach(({ m, node }) => {
      const on = !node.hidden;
      m.setStyle({ fillOpacity: on ? 0.85 : 0.15, opacity: on ? 1 : 0.3 });
    });
  });
})();

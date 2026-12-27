(() => {
  const I18N = {
    en: {
      skip: "Skip to atlas",
      title: "Buddhist Historical Atlas",
      subtitle: "DhammaAtlas Pilot · Evidence-Tiered Gazetteer",
      themeDay: "Parchment",
      themeNight: "Celestial",
      portalLink: "DhammaAtlas ↗",
      regAll: "All South Asia",
      regMajjhima: "Majjhimadesa",
      regLanka: "Ancient Sri Lanka",
      legAttested: "Archaeologically attested",
      legTrad: "Traditional identification",
      legDebated: "Debated localization",
      mapFootnote:
        "Coordinates mark approximate modern reference sites, not ancient political boundaries. Select any marker or site in the list to compare evidence layers.",
      gazHeading: "Accessible Pilot Gazetteer",
      footer:
        "Early canonical attestations, commentarial/chronicle traditions, and archaeological status are kept strictly separated.",
      canonHeading: "1. Early Canonical Attestation",
      tradHeading: "2. Commentarial & Chronicle Tradition",
      archHeading: "3. Archaeological & Epigraphic Status",
      linksHeading: "Explore in DhammaAtlas",
      statusMap: {
        attested_in_canon: "Attested in Canon",
        not_in_early_canon: "Post-Canonical / Chronicle Era",
        archaeologically_attested: "Archaeologically Attested",
        traditional_identification: "Traditional Identification",
        debated: "Debated Localization",
      },
    },
    si: {
      skip: "සිතියම වෙත යන්න",
      title: "බෞද්ධ ඓතිහාසික සිතියම",
      subtitle: "DhammaAtlas නියමු සංස්කරණය · සාක්ෂි ස්තර ගැසටියරය",
      themeDay: "පුස්කොළ තේමාව",
      themeNight: "අඳුරු තේමාව",
      portalLink: "DhammaAtlas ↗",
      regAll: "දකුණු ආසියාව",
      regMajjhima: "මජ්ඣිමදේශය",
      regLanka: "පැරණි ශ්‍රී ලංකාව",
      legAttested: "පුරාවිද්‍යාත්මකව තහවුරුයි",
      legTrad: "සම්ප්‍රදායික හඳුනාගැනීම",
      legDebated: "විවාදාත්මක ස්ථානගත කිරීම",
      mapFootnote:
        "ඛණ්ඩාංක දක්වන්නේ නූතන ආසන්න යොමු ස්ථාන පමණි; පැරණි දේශසීමා නොවේ. සාක්ෂි ස්තර සැසඳීමට සිතියමෙන් හෝ ලැයිස්තුවෙන් ස්ථානයක් තෝරන්න.",
      gazHeading: "ප්‍රවේශ්‍ය නියමු ස්ථාන නාමාවලිය",
      footer:
        "මුල් පිටක සාක්ෂි, අටුවා/වංශකථා සම්ප්‍රදාය සහ පුරාවිද්‍යාත්මක තත්ත්වය වෙන් වෙන්ව දක්වා ඇත.",
      canonHeading: "1. මුල් පිටක සාක්ෂි",
      tradHeading: "2. අටුවා සහ වංශකථා සම්ප්‍රදාය",
      archHeading: "3. පුරාවිද්‍යාත්මක තත්ත්වය",
      linksHeading: "DhammaAtlas තුළ ගවේෂණය කරන්න",
      statusMap: {
        attested_in_canon: "පිටකයේ සඳහන්",
        not_in_early_canon: "පසුකාලීන / වංශකථා යුගය",
        archaeologically_attested: "පුරාවිද්‍යාත්මකව තහවුරුයි",
        traditional_identification: "සම්ප්‍රදායික හඳුනාගැනීම",
        debated: "විවාදාත්මකයි",
      },
    },
  };

  const BOUNDS = {
    all: { lonMin: 74, lonMax: 89, latMin: 5, latMax: 30 },
    majjhimadesa: { lonMin: 80.5, lonMax: 87, latMin: 23.2, latMax: 29.0 },
    sri_lanka: { lonMin: 79.0, lonMax: 82.4, latMin: 5.7, latMax: 10.1 },
  };

  // Simplified stylized coastlines for geographic orientation only.
  const LAND_POLYGONS = [
    [
      [74.2, 29.8], [88.8, 29.8], [88.8, 21.8], [86.8, 20.5], [84.9, 19.2],
      [82.5, 16.5], [80.3, 13.0], [79.8, 10.3], [77.5, 8.1], [76.2, 10.0],
      [74.8, 14.5], [74.2, 19.0],
    ],
    [
      [80.0, 9.8], [81.2, 8.8], [81.85, 7.2], [81.2, 6.1], [80.2, 5.95],
      [79.8, 6.9], [79.85, 8.3], [79.95, 9.3],
    ],
  ];

  const SVG_NS = "http://www.w3.org/2000/svg";
  const svg = document.getElementById("atlas-svg");
  const detailEl = document.getElementById("site-detail");
  const listEl = document.getElementById("gazetteer-list");
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  const urlParams = new URLSearchParams(window.location.search);
  let places = [];
  let region = urlParams.get("region") || "all";
  if (!["all", "majjhimadesa", "sri_lanka"].includes(region)) region = "all";
  let selectedId = (urlParams.get("place") || "uruvela").toLowerCase();
  let lang = urlParams.get("lang") === "si" ? "si" : "en";
  let theme = "dark";

  function project(lat, lon) {
    const b = BOUNDS[region];
    const x = 30 + ((lon - b.lonMin) / (b.lonMax - b.lonMin)) * 540;
    const y = 30 + ((b.latMax - lat) / (b.latMax - b.latMin)) * 560;
    return [x, y];
  }

  function statusClass(status) {
    if (status === "archaeologically_attested" || status === "attested_in_canon") return "badge-attested";
    if (status === "debated") return "badge-debated";
    return "badge-trad";
  }

  function statusColorVar(status) {
    if (status === "archaeologically_attested") return "var(--attested)";
    if (status === "debated") return "var(--debated)";
    return "var(--trad)";
  }

  function filteredPlaces() {
    return region === "all" ? places : places.filter((p) => p.region === region);
  }

  function renderMap() {
    svg.innerHTML = "";
    const gridG = document.createElementNS(SVG_NS, "g");
    for (let i = 1; i <= 5; i++) {
      const h = document.createElementNS(SVG_NS, "line");
      h.setAttribute("x1", "0");
      h.setAttribute("x2", "600");
      h.setAttribute("y1", String(i * 105));
      h.setAttribute("y2", String(i * 105));
      h.setAttribute("stroke", "var(--line)");
      h.setAttribute("stroke-opacity", "0.22");
      gridG.appendChild(h);
    }
    svg.appendChild(gridG);

    for (const poly of LAND_POLYGONS) {
      const pEl = document.createElementNS(SVG_NS, "polygon");
      pEl.setAttribute(
        "points",
        poly.map(([lon, lat]) => project(lat, lon).map((n) => n.toFixed(1)).join(",")).join(" ")
      );
      pEl.setAttribute("fill", "var(--land)");
      pEl.setAttribute("stroke", "var(--line)");
      pEl.setAttribute("stroke-width", "1.2");
      svg.appendChild(pEl);
    }

    const visible = filteredPlaces();
    for (const place of visible) {
      const [x, y] = project(place.coordinates.lat, place.coordinates.lon);
      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("class", "map-node");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-pressed", String(place.id === selectedId));
      g.setAttribute("aria-label", lang === "si" ? place.names.si : place.names.en);

      const c = document.createElementNS(SVG_NS, "circle");
      c.setAttribute("cx", x.toFixed(1));
      c.setAttribute("cy", y.toFixed(1));
      c.setAttribute("r", place.id === selectedId ? "9" : "6.5");
      c.setAttribute("fill", statusColorVar(place.archaeological_horizon.status));
      c.setAttribute("stroke", "var(--deep)");
      c.setAttribute("stroke-width", "1.6");
      g.appendChild(c);

      const label = document.createElementNS(SVG_NS, "text");
      label.setAttribute("x", (x + 11).toFixed(1));
      label.setAttribute("y", (y + 4).toFixed(1));
      label.textContent = lang === "si" ? place.names.pi : place.names.pi_latn.split(" ")[0];
      g.appendChild(label);

      const pick = () => {
        selectedId = place.id;
        renderAll();
      };
      g.addEventListener("click", pick);
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick();
        }
      });
      svg.appendChild(g);
    }
  }

  function renderDetail() {
    const place = places.find((p) => p.id === selectedId) || filteredPlaces()[0];
    if (!place) return;
    selectedId = place.id;
    const dict = I18N[lang];
    const si = lang === "si";

    const refsHtml = place.canonical_attestation.references.length
      ? `<ul class="ref-list">${place.canonical_attestation.references
          .map(
            (r) =>
              `<li><a href="${r.url || "#"}" target="_blank" rel="noopener noreferrer">${r.label} (${r.ref}) ↗</a></li>`
          )
          .join("")}</ul>`
      : "";

    const linksHtml = place.linked_explorers
      .map(
        (l) =>
          `<li><a href="${l.url}" target="_blank" rel="noopener noreferrer">${si ? l.label_si : l.label_en} ↗</a></li>`
      )
      .join("");

    detailEl.innerHTML = `
      <h1>${si ? place.names.si : place.names.en}</h1>
      <p class="pali-line">${place.names.pi} · ${place.names.pi_latn}</p>
      <p class="meta-row">${si ? place.modern_locality.si : place.modern_locality.en} · ${place.coordinates.lat.toFixed(2)}°N, ${place.coordinates.lon.toFixed(2)}°E (${place.coordinates.precision})</p>

      <div class="tier-block">
        <div class="tier-head">
          <h2>${dict.canonHeading}</h2>
          <span class="badge ${statusClass(place.canonical_attestation.status)}">${dict.statusMap[place.canonical_attestation.status]}</span>
        </div>
        <p>${si ? place.canonical_attestation.summary_si : place.canonical_attestation.summary_en}</p>
        ${refsHtml}
      </div>

      <div class="tier-block">
        <div class="tier-head">
          <h2>${dict.tradHeading}</h2>
        </div>
        <p>${si ? place.traditional_chronicle.summary_si : place.traditional_chronicle.summary_en}</p>
        <p><small>${place.traditional_chronicle.sources.join(" · ")}</small></p>
      </div>

      <div class="tier-block">
        <div class="tier-head">
          <h2>${dict.archHeading}</h2>
          <span class="badge ${statusClass(place.archaeological_horizon.status)}">${dict.statusMap[place.archaeological_horizon.status]}</span>
        </div>
        <p>${si ? place.archaeological_horizon.summary_si : place.archaeological_horizon.summary_en}</p>
      </div>

      <div class="tier-block">
        <div class="tier-head"><h2>${dict.linksHeading}</h2></div>
        <ul class="ref-list">${linksHtml}</ul>
      </div>
    `;
  }

  function renderList() {
    const visible = filteredPlaces();
    const dict = I18N[lang];
    const si = lang === "si";
    listEl.innerHTML = "";
    for (const p of visible) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gaz-btn";
      btn.setAttribute("aria-current", String(p.id === selectedId));
      btn.innerHTML = `
        <strong>${si ? p.names.si : p.names.en}</strong>
        <small>${p.names.pi} · ${dict.statusMap[p.archaeological_horizon.status]}</small>
      `;
      btn.addEventListener("click", () => {
        selectedId = p.id;
        renderAll();
      });
      listEl.appendChild(btn);
    }
  }

  function applyI18n() {
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    const themeLabel = themeBtn.querySelector("[data-i18n]");
    if (themeLabel) {
      const tk = theme === "light" ? "themeNight" : "themeDay";
      themeLabel.setAttribute("data-i18n", tk);
      themeLabel.textContent = dict[tk];
    }
  }

  function renderAll() {
    applyI18n();
    renderMap();
    renderDetail();
    renderList();
  }

  document.querySelectorAll("[data-region]").forEach((btn) => {
    btn.addEventListener("click", () => {
      region = btn.dataset.region;
      document.querySelectorAll("[data-region]").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.region === region))
      );
      const vis = filteredPlaces();
      if (vis.length && !vis.some((p) => p.id === selectedId)) {
        selectedId = vis[0].id;
      }
      renderAll();
    });
  });

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      document.querySelectorAll("[data-lang]").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.lang === lang))
      );
      renderAll();
    });
  });

  themeBtn.addEventListener("click", () => {
    theme = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    themeBtn.setAttribute("aria-pressed", String(theme === "light"));
    themeIcon.textContent = theme === "light" ? "☾" : "☀";
    applyI18n();
  });

  async function boot() {
    document.querySelectorAll("[data-lang]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang))
    );
    document.querySelectorAll("[data-region]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.region === region))
    );
    for (const url of ["./places.json", "../data/places.json"]) {
      try {
        const res = await fetch(url);
        if (res.ok) {
          const doc = await res.json();
          places = doc.places || [];
          const match = places.find((p) => p.id === selectedId);
          if (match && region !== "all" && match.region !== region) {
            region = match.region;
            document.querySelectorAll("[data-region]").forEach((b) =>
              b.setAttribute("aria-pressed", String(b.dataset.region === region))
            );
          }
          renderAll();
          return;
        }
      } catch (_) {}
    }
    detailEl.textContent = "Unable to load pilot gazetteer places.json.";
  }

  boot();
})();

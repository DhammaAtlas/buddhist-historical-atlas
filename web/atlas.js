(() => {
  const I18N = {
    en: {
      skip: "Skip to atlas",
      title: "Buddhist Historical Atlas",
      subtitle: "DhammaAtlas v0.3 · 30 Evidence-Tiered Sites",
      themeDay: "Parchment",
      themeNight: "Celestial",
      portalLink: "DhammaAtlas ↗",
      verifyLink: "Verify a Quote ↗",
      regAll: "All Regions",
      regMajjhima: "Majjhimadesa",
      regLanka: "Ancient Sri Lanka",
      regSea: "Southeast Asia",
      regGandhara: "Gandhāra & NW",
      councilsToggle: "Councils & Transmission",
      legAttested: "Archaeologically attested",
      legTrad: "Traditional identification",
      legDebated: "Debated localization",
      mapFootnote:
        "Coordinates mark approximate modern reference sites, not ancient political boundaries. Select any marker or site in the list to compare evidence layers.",
      gazHeading: "Accessible Historical Gazetteer",
      footer:
        "Early canonical attestations, commentarial/chronicle traditions, and archaeological status are kept strictly separated.",
      canonHeading: "1. Early Canonical Attestation",
      tradHeading: "2. Commentarial & Chronicle Tradition",
      archHeading: "3. Archaeological & Epigraphic Status",
      councilHeading: "Transmission & Council Milestone",
      linksHeading: "Explore in DhammaAtlas",
      copyUrn: "Copy URN",
      copiedUrn: "Copied",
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
      subtitle: "DhammaAtlas v0.3 · සාක්ෂි ස්තර ස්ථාන 30",
      themeDay: "පුස්කොළ තේමාව",
      themeNight: "අඳුරු තේමාව",
      portalLink: "DhammaAtlas ↗",
      verifyLink: "උපුටා දැක්වීම් සත්‍යාපනය ↗",
      regAll: "සියලු කලාප",
      regMajjhima: "මජ්ඣිමදේශය",
      regLanka: "පැරණි ශ්‍රී ලංකාව",
      regSea: "අග්නිදිග ආසියාව",
      regGandhara: "ගන්ධාරය",
      councilsToggle: "සංගායනා සහ ත්‍රිපිටක සම්ප්‍රේෂණය",
      legAttested: "පුරාවිද්‍යාත්මකව තහවුරුයි",
      legTrad: "සම්ප්‍රදායික හඳුනාගැනීම",
      legDebated: "විවාදාත්මක ස්ථානගත කිරීම",
      mapFootnote:
        "ඛණ්ඩාංක දක්වන්නේ නූතන ආසන්න යොමු ස්ථාන පමණි; පැරණි දේශසීමා නොවේ. සාක්ෂි ස්තර සැසඳීමට සිතියමෙන් හෝ ලැයිස්තුවෙන් ස්ථානයක් තෝරන්න.",
      gazHeading: "ප්‍රවේශ්‍ය ඓතිහාසික ස්ථාන නාමාවලිය",
      footer:
        "මුල් පිටක සාක්ෂි, අටුවා/වංශකථා සම්ප්‍රදාය සහ පුරාවිද්‍යාත්මක තත්ත්වය වෙන් වෙන්ව දක්වා ඇත.",
      canonHeading: "1. මුල් පිටක සාක්ෂි",
      tradHeading: "2. අටුවා සහ වංශකථා සම්ප්‍රදාය",
      archHeading: "3. පුරාවිද්‍යාත්මක තත්ත්වය",
      councilHeading: "සංගායනා සහ ත්‍රිපිටක සම්ප්‍රේෂණ පියවර",
      linksHeading: "DhammaAtlas තුළ ගවේෂණය කරන්න",
      copyUrn: "URN පිටපත්",
      copiedUrn: "පිටපත් විය",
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
    all: { lonMin: 69.5, lonMax: 102.5, latMin: 5.2, latMax: 35.6 },
    majjhimadesa: { lonMin: 76.5, lonMax: 87.2, latMin: 22.5, latMax: 29.0 },
    sri_lanka: { lonMin: 79.0, lonMax: 82.4, latMin: 5.7, latMax: 10.1 },
    southeast_asia: { lonMin: 92.5, lonMax: 102.8, latMin: 12.0, latMax: 24.5 },
    gandhara_northwest: { lonMin: 69.5, lonMax: 77.5, latMin: 29.5, latMax: 36.2 },
  };

  // Stylized geographic reference coastlines (orientation only, not political borders).
  const LAND_POLYGONS = [
    [
      [69.8, 35.3], [76.5, 35.3], [81.0, 30.8], [88.8, 29.8], [97.5, 28.2],
      [102.2, 22.5], [102.2, 13.0], [100.5, 13.4], [99.8, 10.5], [98.4, 10.2],
      [97.4, 15.8], [95.0, 16.0], [93.2, 19.5], [91.5, 22.2], [88.8, 21.8],
      [86.8, 20.5], [84.9, 19.2], [82.5, 16.5], [80.3, 13.0], [79.8, 10.3],
      [77.5, 8.1], [76.2, 10.0], [74.8, 14.5], [72.8, 19.8], [71.0, 22.8],
      [69.8, 25.0],
    ],
    [
      [80.0, 9.8], [81.2, 8.8], [81.85, 7.2], [81.2, 6.1], [80.2, 5.95],
      [79.8, 6.9], [79.85, 8.3], [79.95, 9.3],
    ],
  ];

  // Per-site text nudges [dx, dy, anchor] to keep closely spaced markers legible.
  const LABEL_OFFSETS = {
    uruvela: [10, 11, "start"],
    gayasisa: [10, -7, "start"],
    isipatana: [10, -7, "start"],
    baranasi: [-10, 10, "end"],
    lumbini: [10, 10, "start"],
    kapilavatthu: [-10, -7, "end"],
    anuradhapura: [-10, 4, "end"],
    mihintale: [10, 4, "start"],
    aluvihara: [-10, 4, "end"],
    dambulla: [-10, -4, "end"],
    polonnaruwa: [10, 3, "start"],
    mahiyangana: [10, 5, "start"],
    kalyani: [-10, 5, "end"],
    tissamaharama: [10, 5, "start"],
    saketa: [-10, 10, "end"],
    pataliputta: [-10, -4, "end"],
    rajagaha: [10, 7, "start"],
    vesali: [10, -4, "start"],
    mithila: [10, 3, "start"],
    kosambi: [-10, 4, "end"],
    bagan: [-10, 6, "end"],
    mandalay: [10, -5, "start"],
    yangon: [-10, 6, "end"],
    chiang_mai: [10, -4, "start"],
    sukhothai: [10, 4, "start"],
    ayutthaya: [-10, 10, "end"],
  };

  const SVG_NS = "http://www.w3.org/2000/svg";
  const svg = document.getElementById("atlas-svg");
  const detailEl = document.getElementById("site-detail");
  const listEl = document.getElementById("gazetteer-list");
  const routePanelEl = document.getElementById("route-panel");
  const councilsBtn = document.getElementById("councils-toggle");
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  const urlParams = new URLSearchParams(window.location.search);
  let places = [];
  let primaryRoute = null;
  let region = urlParams.get("region") || "all";
  if (!["all", "majjhimadesa", "sri_lanka", "southeast_asia", "gandhara_northwest"].includes(region)) region = "all";
  let selectedId = (urlParams.get("place") || "uruvela").toLowerCase();
  let lang = urlParams.get("lang") === "si" ? "si" : "en";
  let showCouncils = urlParams.get("layer") === "councils";
  let theme = "dark";

  function project(lat, lon) {
    const b = BOUNDS[region];
    const x = 34 + ((lon - b.lonMin) / (b.lonMax - b.lonMin)) * 532;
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

  function syncUrl() {
    try {
      const next = new URL(window.location.href);
      next.searchParams.set("place", selectedId);
      if (region === "all") next.searchParams.delete("region");
      else next.searchParams.set("region", region);
      if (lang === "en") next.searchParams.delete("lang");
      else next.searchParams.set("lang", lang);
      if (showCouncils) next.searchParams.set("layer", "councils");
      else next.searchParams.delete("layer");
      window.history.replaceState(null, "", next.toString());
    } catch (_) {}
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
    const visibleMap = new Map(visible.map((p) => [p.id, p]));
    const stopByPlaceId = new Map();

    if (showCouncils && primaryRoute?.stops?.length) {
      const visibleStops = [];
      for (const stop of primaryRoute.stops) {
        stopByPlaceId.set(stop.place_id, stop);
        if (visibleMap.has(stop.place_id)) visibleStops.push(stop);
      }
      const routeG = document.createElementNS(SVG_NS, "g");
      for (let i = 0; i < visibleStops.length - 1; i++) {
        const a = visibleMap.get(visibleStops[i].place_id);
        const b = visibleMap.get(visibleStops[i + 1].place_id);
        const [x1, y1] = project(a.coordinates.lat, a.coordinates.lon);
        const [x2, y2] = project(b.coordinates.lat, b.coordinates.lon);
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.hypot(dx, dy) || 1;
        const curve = Math.min(38, len * 0.22);
        const cx = mx - (dy / len) * curve;
        const cy = my + (dx / len) * curve;
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("class", "route-arc");
        path.setAttribute(
          "d",
          `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
        );
        routeG.appendChild(path);
      }
      svg.appendChild(routeG);
    }

    const hideDenseLabelsOnAll = region === "all";
    const compactSkip = new Set(["gayasisa", "dambulla", "mahiyangana", "kalyani"]);

    for (const place of visible) {
      const [x, y] = project(place.coordinates.lat, place.coordinates.lon);
      const isSelected = place.id === selectedId;
      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("class", "map-node");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-pressed", String(isSelected));
      g.setAttribute("aria-label", lang === "si" ? place.names.si : place.names.en);

      const c = document.createElementNS(SVG_NS, "circle");
      c.setAttribute("cx", x.toFixed(1));
      c.setAttribute("cy", y.toFixed(1));
      c.setAttribute("r", isSelected ? "8.5" : "5.8");
      c.setAttribute("fill", statusColorVar(place.archaeological_horizon.status));
      c.setAttribute("stroke", "var(--deep)");
      c.setAttribute("stroke-width", "1.5");
      g.appendChild(c);

      if (showCouncils && stopByPlaceId.has(place.id)) {
        const stop = stopByPlaceId.get(place.id);
        const bc = document.createElementNS(SVG_NS, "circle");
        bc.setAttribute("class", "route-badge-circle");
        bc.setAttribute("cx", (x - 8).toFixed(1));
        bc.setAttribute("cy", (y - 8).toFixed(1));
        bc.setAttribute("r", "6.5");
        g.appendChild(bc);

        const bt = document.createElementNS(SVG_NS, "text");
        bt.setAttribute("class", "route-badge-text");
        bt.setAttribute("x", (x - 8).toFixed(1));
        bt.setAttribute("y", (y - 8).toFixed(1));
        bt.textContent = String(stop.step);
        g.appendChild(bt);
      }

      if (!hideDenseLabelsOnAll || isSelected || !compactSkip.has(place.id)) {
        const [dx, dy, anchor] = LABEL_OFFSETS[place.id] || [10, 4, "start"];
        const label = document.createElementNS(SVG_NS, "text");
        label.setAttribute("x", (x + dx).toFixed(1));
        label.setAttribute("y", (y + dy).toFixed(1));
        label.setAttribute("text-anchor", anchor);
        label.textContent = lang === "si" ? place.names.pi : place.names.pi_latn.split(" ")[0];
        g.appendChild(label);
      }

      const pick = () => {
        selectedId = place.id;
        syncUrl();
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

  function renderRoutePanel() {
    if (!showCouncils || !primaryRoute) {
      routePanelEl.hidden = true;
      routePanelEl.innerHTML = "";
      return;
    }
    const si = lang === "si";
    const byId = new Map(places.map((p) => [p.id, p]));
    routePanelEl.hidden = false;
    routePanelEl.innerHTML = `
      <h2>${si ? primaryRoute.title_si : primaryRoute.title_en}</h2>
      <p class="route-disclaimer">${si ? primaryRoute.disclaimer_si : primaryRoute.disclaimer_en}</p>
      <div class="route-steps"></div>
    `;
    const stepsWrap = routePanelEl.querySelector(".route-steps");
    for (const stop of primaryRoute.stops) {
      const place = byId.get(stop.place_id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "route-step-btn";
      btn.setAttribute("aria-current", String(stop.place_id === selectedId));
      const shortName = place ? (si ? place.names.pi : place.names.pi_latn.split(" ")[0]) : stop.place_id;
      btn.innerHTML = `<span class="step-num">${stop.step}</span><span>${shortName}</span>`;
      btn.title = si ? stop.title_si : stop.title_en;
      btn.addEventListener("click", () => {
        selectedId = stop.place_id;
        if (region !== "all" && place && place.region !== region) {
          region = "all";
          document.querySelectorAll("[data-region]").forEach((b) =>
            b.setAttribute("aria-pressed", String(b.dataset.region === region))
          );
        }
        syncUrl();
        renderAll();
      });
      stepsWrap.appendChild(btn);
    }
  }

  function renderDetail() {
    const place = places.find((p) => p.id === selectedId) || filteredPlaces()[0];
    if (!place) return;
    selectedId = place.id;
    const dict = I18N[lang];
    const si = lang === "si";
    const urn = `dhamma:place/${place.id}`;

    const stop = primaryRoute?.stops?.find((s) => s.place_id === place.id);
    const stopHtml = stop
      ? `<div class="tier-block">
          <div class="tier-head">
            <h2>${dict.councilHeading}</h2>
            <span class="badge badge-trad">#${stop.step} · ${si ? stop.era_si : stop.era_en}</span>
          </div>
          <p><strong>${si ? stop.title_si : stop.title_en}:</strong> ${si ? stop.summary_si : stop.summary_en}</p>
          <p><small>${stop.source}</small></p>
        </div>`
      : "";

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
      <div class="urn-row">
        <code class="urn-pill">${urn}</code>
        <button type="button" class="copy-urn-btn" id="copy-urn-btn">${dict.copyUrn}</button>
      </div>
      <p class="meta-row">${si ? place.modern_locality.si : place.modern_locality.en} · ${place.coordinates.lat.toFixed(2)}°N, ${place.coordinates.lon.toFixed(2)}°E (${place.coordinates.precision})</p>

      ${stopHtml}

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

    const copyBtn = document.getElementById("copy-urn-btn");
    if (copyBtn && navigator.clipboard) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(urn);
          copyBtn.textContent = dict.copiedUrn;
          setTimeout(() => {
            copyBtn.textContent = dict.copyUrn;
          }, 1400);
        } catch (_) {}
      });
    }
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
        syncUrl();
        renderAll();
      });
      listEl.appendChild(btn);
    }
  }

  function applyI18n() {
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    const counts = {
      all: places.length,
      majjhimadesa: places.filter((p) => p.region === "majjhimadesa").length,
      sri_lanka: places.filter((p) => p.region === "sri_lanka").length,
      southeast_asia: places.filter((p) => p.region === "southeast_asia").length,
      gandhara_northwest: places.filter((p) => p.region === "gandhara_northwest").length,
    };
    const regKeys = {
      regAll: counts.all,
      regMajjhima: counts.majjhimadesa,
      regLanka: counts.sri_lanka,
      regSea: counts.southeast_asia,
      regGandhara: counts.gandhara_northwest,
    };
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!dict[key]) return;
      if (Object.hasOwn(regKeys, key) && places.length) {
        el.textContent = `${dict[key]} (${regKeys[key]})`;
      } else {
        el.textContent = dict[key];
      }
    });
    const themeLabel = themeBtn.querySelector("[data-i18n]");
    if (themeLabel) {
      const tk = theme === "light" ? "themeNight" : "themeDay";
      themeLabel.setAttribute("data-i18n", tk);
      themeLabel.textContent = dict[tk];
    }
  }

  function renderAll() {
    councilsBtn.setAttribute("aria-pressed", String(showCouncils));
    applyI18n();
    renderMap();
    renderRoutePanel();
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
      syncUrl();
      renderAll();
    });
  });

  councilsBtn.addEventListener("click", () => {
    showCouncils = !showCouncils;
    if (showCouncils && region === "gandhara_northwest") {
      region = "all";
      document.querySelectorAll("[data-region]").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.region === region))
      );
    }
    syncUrl();
    renderAll();
  });

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      document.querySelectorAll("[data-lang]").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.lang === lang))
      );
      syncUrl();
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

  async function loadJsonFallback(urls) {
    for (const url of urls) {
      try {
        const res = await fetch(url);
        if (res.ok) return await res.json();
      } catch (_) {}
    }
    return null;
  }

  async function boot() {
    document.querySelectorAll("[data-lang]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang))
    );
    document.querySelectorAll("[data-region]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.region === region))
    );

    const [placesDoc, routesDoc] = await Promise.all([
      loadJsonFallback(["./places.json", "../data/places.json"]),
      loadJsonFallback(["./routes.json", "../data/routes.json"]),
    ]);

    if (!placesDoc) {
      detailEl.textContent = "Unable to load historical gazetteer places.json.";
      return;
    }

    places = placesDoc.places || [];
    primaryRoute = routesDoc?.routes?.[0] || null;

    const match = places.find((p) => p.id === selectedId);
    if (match && region !== "all" && match.region !== region) {
      region = match.region;
      document.querySelectorAll("[data-region]").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.region === region))
      );
    }
    renderAll();

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  boot();
})();

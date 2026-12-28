(() => {
  const I18N = {
    en: {
      skip: "Skip to atlas",
      title: "Buddhist Historical Atlas",
      subtitle: "DhammaAtlas v0.3 · 30 Evidence-Tiered Sites",
      themeDay: "Parchment",
      themeNight: "Obsidian",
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
        "Coordinates mark approximate modern reference sites, not ancient political boundaries. Use region filters to zoom into Majjhimadesa, Sri Lanka, or Southeast Asia; hover or select any marker to inspect evidence layers.",
      gazHeading: "Accessible Historical Gazetteer",
      gazPlaceholder: "Filter sites by name, Pāli, or locality…",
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
        "ඛණ්ඩාංක දක්වන්නේ නූතන ආසන්න යොමු ස්ථාන පමණි; පැරණි දේශසීමා නොවේ. කලාප පෙරහන් මගින් සිතියම විශාල කර බැලිය හැකිය.",
      gazHeading: "ප්‍රවේශ්‍ය ඓතිහාසික ස්ථාන නාමාවලිය",
      gazPlaceholder: "ස්ථානයේ නම හෝ ප්‍රදේශය අනුව පෙරහන් කරන්න…",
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

  const SVG_W = 640;
  const SVG_H = 560;
  const PAD_X = 36;
  const PAD_Y = 30;

  const BOUNDS = {
    all: { lonMin: 68.5, lonMax: 103.5, latMin: 4.8, latMax: 36.2 },
    majjhimadesa: { lonMin: 76.2, lonMax: 87.6, latMin: 22.6, latMax: 28.8 },
    sri_lanka: { lonMin: 78.9, lonMax: 82.6, latMin: 5.7, latMax: 10.1 },
    southeast_asia: { lonMin: 92.2, lonMax: 103.0, latMin: 12.2, latMax: 24.4 },
    gandhara_northwest: { lonMin: 69.2, lonMax: 77.5, latMin: 29.8, latMax: 36.2 },
  };

  // Refined cartographic reference coastlines (orientation only, not political borders).
  const LAND_POLYGONS = [
    [
      [68.0, 36.5], [75.0, 36.5], [78.8, 34.0], [81.2, 30.6], [85.0, 28.5], [88.5, 27.9],
      [92.5, 28.1], [96.5, 28.6], [98.8, 25.0], [102.0, 22.8], [104.5, 20.5], [104.5, 11.5],
      [101.8, 12.5], [100.6, 13.5], [100.0, 12.8], [99.6, 10.4], [98.6, 9.8], [98.3, 12.2],
      [97.8, 15.6], [96.5, 16.5], [95.0, 15.9], [94.3, 17.5], [93.4, 19.8], [92.2, 21.4],
      [90.8, 22.3], [88.9, 21.6], [87.1, 21.3], [85.9, 19.8], [84.3, 18.4], [82.3, 16.7],
      [80.4, 15.4], [80.2, 13.0], [79.8, 10.3], [78.9, 9.2], [77.5, 8.08], [76.5, 9.3],
      [75.4, 11.8], [74.4, 14.8], [73.2, 17.8], [72.7, 20.4], [72.1, 21.6], [70.2, 21.0],
      [68.8, 22.8], [68.2, 24.8], [68.0, 36.5],
    ],
    [
      [80.02, 9.82], [80.6, 9.45], [81.25, 8.65], [81.82, 7.45], [81.72, 6.8],
      [81.15, 6.12], [80.52, 5.92], [80.05, 6.12], [79.84, 6.9], [79.78, 7.95],
      [79.88, 8.92], [80.02, 9.82],
    ],
  ];

  // Subtle sacred river paths (Ganges/Yamunā & Irrawaddy & Mahaweli).
  const RIVERS = [
    [[78.2, 30.0], [80.3, 26.5], [81.8, 25.4], [83.0, 25.3], [85.1, 25.6], [87.8, 25.0], [89.0, 22.0]],
    [[77.2, 28.6], [78.0, 27.2], [79.8, 26.0], [81.4, 25.35], [81.8, 25.4]],
    [[96.2, 25.0], [96.0, 22.0], [94.9, 21.1], [95.2, 18.5], [95.5, 16.4]],
    [[80.65, 7.0], [80.75, 7.3], [81.0, 7.35], [81.1, 8.15], [81.22, 8.52]],
  ];

  // Anchor labels shown cleanly in zoomed-out All Regions view (others appear on hover/select or regional zoom).
  const OVERVIEW_ANCHORS = new Set([
    "takkasila",
    "savatthi",
    "rajagaha",
    "sanci",
    "anuradhapura",
    "mandalay",
    "yangon",
    "ayutthaya",
  ]);

  const SVG_NS = "http://www.w3.org/2000/svg";
  const svg = document.getElementById("atlas-svg");
  const tooltipEl = document.getElementById("map-tooltip");
  const detailEl = document.getElementById("site-detail");
  const listEl = document.getElementById("gazetteer-list");
  const gazSearchEl = document.getElementById("gaz-search");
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
  let gazFilter = "";

  function project(lat, lon) {
    const b = BOUNDS[region];
    const x = PAD_X + ((lon - b.lonMin) / (b.lonMax - b.lonMin)) * (SVG_W - PAD_X * 2);
    const y = PAD_Y + ((b.latMax - lat) / (b.latMax - b.latMin)) * (SVG_H - PAD_Y * 2);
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

  function boxesOverlap(a, b) {
    return !(a.x2 < b.x1 || a.x1 > b.x2 || a.y2 < b.y1 || a.y1 > b.y2);
  }

  // Deterministic collision-free label layout with subtle leader ticks when nudged.
  function placeLabelsNoOverlap(items) {
    const occupied = items.map((it) => ({
      x1: it.x - 8,
      y1: it.y - 8,
      x2: it.x + 8,
      y2: it.y + 8,
    }));
    const placed = [];

    // Selected site placed first so it always gets the cleanest position.
    const sorted = [...items].sort((a, b) => Number(b.selected) - Number(a.selected));

    const offsets = [
      [11, 3, "start"],
      [-11, 3, "end"],
      [0, -13, "middle"],
      [0, 18, "middle"],
      [14, -12, "start"],
      [-14, -12, "end"],
      [14, 15, "start"],
      [-14, 15, "end"],
      [22, -20, "start"],
      [-22, -20, "end"],
      [22, 22, "start"],
      [-22, 22, "end"],
      [0, -26, "middle"],
      [0, 29, "middle"],
      [32, 3, "start"],
      [-32, 3, "end"],
    ];

    for (const item of sorted) {
      const w = Math.max(40, item.text.length * 6.4 + 8);
      const h = 14;
      let chosen = null;

      for (const [dx, dy, anchor] of offsets) {
        const tx = item.x + dx;
        const ty = item.y + dy;
        const x1 = anchor === "start" ? tx : anchor === "end" ? tx - w : tx - w / 2;
        const x2 = x1 + w;
        const y1 = ty - h + 3;
        const y2 = ty + 3;
        if (x1 < 6 || x2 > SVG_W - 6 || y1 < 6 || y2 > SVG_H - 6) continue;
        const box = { x1, y1, x2, y2 };
        if (!occupied.some((o) => boxesOverlap(box, o))) {
          occupied.push(box);
          chosen = { ...item, tx, ty, anchor, dist: Math.hypot(dx, dy) };
          break;
        }
      }

      if (chosen) placed.push(chosen);
    }
    return placed;
  }

  function showTooltip(place, svgX, svgY) {
    if (!tooltipEl) return;
    const dict = I18N[lang];
    const si = lang === "si";
    tooltipEl.innerHTML = `<strong>${si ? place.names.si : place.names.en}</strong><span>${place.names.pi} · ${dict.statusMap[place.archaeological_horizon.status]}</span>`;
    tooltipEl.hidden = false;
    const pctX = (svgX / SVG_W) * 100;
    const pctY = (svgY / SVG_H) * 100;
    tooltipEl.style.left = pctX > 65 ? "auto" : `calc(${pctX.toFixed(1)}% + 12px)`;
    tooltipEl.style.right = pctX > 65 ? `calc(${(100 - pctX).toFixed(1)}% + 12px)` : "auto";
    tooltipEl.style.top = `calc(${Math.max(4, pctY - 6).toFixed(1)}%)`;
  }

  function hideTooltip() {
    if (tooltipEl) tooltipEl.hidden = true;
  }

  function renderMap() {
    svg.innerHTML = "";

    // Subtle graticule lines
    const gridG = document.createElementNS(SVG_NS, "g");
    for (let i = 1; i <= 4; i++) {
      const h = document.createElementNS(SVG_NS, "line");
      h.setAttribute("x1", "0");
      h.setAttribute("x2", String(SVG_W));
      h.setAttribute("y1", String((SVG_H / 5) * i));
      h.setAttribute("y2", String((SVG_H / 5) * i));
      h.setAttribute("stroke", "var(--line)");
      h.setAttribute("stroke-opacity", "0.35");
      gridG.appendChild(h);
    }
    svg.appendChild(gridG);

    // Landmasses
    for (const poly of LAND_POLYGONS) {
      const pEl = document.createElementNS(SVG_NS, "polygon");
      pEl.setAttribute(
        "points",
        poly.map(([lon, lat]) => project(lat, lon).map((n) => n.toFixed(1)).join(",")).join(" ")
      );
      pEl.setAttribute("fill", "var(--land)");
      pEl.setAttribute("stroke", "var(--land-stroke)");
      pEl.setAttribute("stroke-width", "1.1");
      pEl.setAttribute("stroke-linejoin", "round");
      svg.appendChild(pEl);
    }

    // Rivers
    for (const river of RIVERS) {
      const pl = document.createElementNS(SVG_NS, "polyline");
      pl.setAttribute("class", "map-river");
      pl.setAttribute(
        "points",
        river.map(([lon, lat]) => project(lat, lon).map((n) => n.toFixed(1)).join(",")).join(" ")
      );
      svg.appendChild(pl);
    }

    // Subtle ocean watermark in All Regions view
    if (region === "all") {
      const [bx, by] = project(13.5, 88.2);
      const wm = document.createElementNS(SVG_NS, "text");
      wm.setAttribute("class", "map-region-watermark");
      wm.setAttribute("x", bx.toFixed(1));
      wm.setAttribute("y", by.toFixed(1));
      wm.setAttribute("text-anchor", "middle");
      wm.textContent = "BAY OF BENGAL";
      svg.appendChild(wm);
    }

    const visible = filteredPlaces();
    const visibleMap = new Map(visible.map((p) => [p.id, p]));
    const stopByPlaceId = new Map();

    // Councils & Transmission dashed arcs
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
        const curve = Math.min(34, len * 0.2);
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

    // Markers & label candidates
    const labelCandidates = [];
    const nodesG = document.createElementNS(SVG_NS, "g");

    for (const place of visible) {
      const [x, y] = project(place.coordinates.lat, place.coordinates.lon);
      const isSelected = place.id === selectedId;
      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("class", "map-node");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-pressed", String(isSelected));
      g.setAttribute("aria-label", lang === "si" ? place.names.si : place.names.en);

      if (isSelected) {
        const ring = document.createElementNS(SVG_NS, "circle");
        ring.setAttribute("class", "node-ring");
        ring.setAttribute("cx", x.toFixed(1));
        ring.setAttribute("cy", y.toFixed(1));
        ring.setAttribute("r", "11.5");
        g.appendChild(ring);
      }

      const c = document.createElementNS(SVG_NS, "circle");
      c.setAttribute("cx", x.toFixed(1));
      c.setAttribute("cy", y.toFixed(1));
      c.setAttribute("r", isSelected ? "7.2" : region === "all" ? "4.6" : "6");
      c.setAttribute("fill", statusColorVar(place.archaeological_horizon.status));
      c.setAttribute("stroke", "var(--obsidian)");
      c.setAttribute("stroke-width", "1.4");
      g.appendChild(c);

      if (showCouncils && stopByPlaceId.has(place.id)) {
        const stop = stopByPlaceId.get(place.id);
        const bc = document.createElementNS(SVG_NS, "circle");
        bc.setAttribute("class", "route-badge-circle");
        bc.setAttribute("cx", (x - 8).toFixed(1));
        bc.setAttribute("cy", (y - 8).toFixed(1));
        bc.setAttribute("r", "6.2");
        g.appendChild(bc);

        const bt = document.createElementNS(SVG_NS, "text");
        bt.setAttribute("class", "route-badge-text");
        bt.setAttribute("x", (x - 8).toFixed(1));
        bt.setAttribute("y", (y - 8).toFixed(1));
        bt.textContent = String(stop.step);
        g.appendChild(bt);
      }

      const shouldLabel = region !== "all" || isSelected || OVERVIEW_ANCHORS.has(place.id);
      if (shouldLabel) {
        labelCandidates.push({
          id: place.id,
          x,
          y,
          selected: isSelected,
          text: lang === "si" ? place.names.pi.split(" ")[0] : place.names.pi_latn.split(" ")[0],
        });
      }

      const pick = () => {
        selectedId = place.id;
        syncUrl();
        renderAll();
      };
      g.addEventListener("click", pick);
      g.addEventListener("mouseenter", () => showTooltip(place, x, y));
      g.addEventListener("mouseleave", hideTooltip);
      g.addEventListener("focus", () => showTooltip(place, x, y));
      g.addEventListener("blur", hideTooltip);
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick();
        }
      });
      nodesG.appendChild(g);
    }
    svg.appendChild(nodesG);

    // Collision-free labels layer rendered above all markers
    const labelsG = document.createElementNS(SVG_NS, "g");
    const placedLabels = placeLabelsNoOverlap(labelCandidates);
    for (const lb of placedLabels) {
      if (lb.dist > 18) {
        const tick = document.createElementNS(SVG_NS, "line");
        tick.setAttribute("class", "map-leader");
        tick.setAttribute("x1", lb.x.toFixed(1));
        tick.setAttribute("y1", lb.y.toFixed(1));
        tick.setAttribute("x2", lb.tx.toFixed(1));
        tick.setAttribute("y2", (lb.ty - 3).toFixed(1));
        labelsG.appendChild(tick);
      }
      const t = document.createElementNS(SVG_NS, "text");
      t.setAttribute("class", lb.selected ? "map-label map-label-selected" : "map-label");
      t.setAttribute("x", lb.tx.toFixed(1));
      t.setAttribute("y", lb.ty.toFixed(1));
      t.setAttribute("text-anchor", lb.anchor);
      t.textContent = lb.text;
      labelsG.appendChild(t);
    }
    svg.appendChild(labelsG);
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
      const shortName = place ? (si ? place.names.pi.split(" ")[0] : place.names.pi_latn.split(" ")[0]) : stop.place_id;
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
          setTimeout(() => { copyBtn.textContent = dict.copyUrn; }, 1400);
        } catch (_) {}
      });
    }
  }

  function renderList() {
    const q = gazFilter.trim().toLowerCase();
    const visible = filteredPlaces().filter((p) => {
      if (!q) return true;
      const hay = `${p.id} ${p.names.en} ${p.names.si} ${p.names.pi} ${p.names.pi_latn} ${p.modern_locality.en}`.toLowerCase();
      return hay.includes(q);
    });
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
    if (gazSearchEl) gazSearchEl.placeholder = dict.gazPlaceholder;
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

  if (gazSearchEl) {
    gazSearchEl.addEventListener("input", () => {
      gazFilter = gazSearchEl.value;
      renderList();
    });
  }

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

    const hasExplicitPlace = urlParams.has("place");
    const match = places.find((p) => p.id === selectedId);
    if (hasExplicitPlace && match && region !== "all" && match.region !== region) {
      region = match.region;
      document.querySelectorAll("[data-region]").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.region === region))
      );
    } else if (!hasExplicitPlace && region !== "all") {
      const firstInRegion = places.find((p) => p.region === region);
      if (firstInRegion) selectedId = firstInRegion.id;
    }
    renderAll();

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  boot();
})();

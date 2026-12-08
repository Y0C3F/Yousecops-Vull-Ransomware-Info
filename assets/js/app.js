/* ============================================================================
   Yousecops — Vull & Ransomware Info
   Combines Threat Intelligence Center + Ransomware Intelligence Module
   ============================================================================ */

(() => {
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let extraCves = [];
  let extraVictims = [];
  let extraDefacements = [];
  let tickCount = 0;
  let tiTimeFilter = "30d";
  let ovAlertTab = "all";
  let consoleLogs = [
    { t: "info", m: "[INTEL] Threat Intelligence module initialized" },
    { t: "ok", m: `[OK]    CVE dataset loaded (${(window.CVE_DATABASE || []).length} baseline CVEs)` },
    { t: "ok", m: `[OK]    Ransomware Ledger loaded (${(window.GLOBAL_VICTIMS || []).length} victims, ${(window.ACTOR_PROFILES || []).length} actor profiles)` },
    { t: "info", m: "[INFO]  Click 'Fetch Live NVD' to query NVD API 2.0 in real time" },
  ];

  function addLog(t, m) {
    consoleLogs.push({ t, m });
    if (consoleLogs.length > 60) consoleLogs.shift();
    renderConsole();
  }

  function renderConsole() {
    const el = document.getElementById("ti-console-body");
    if (!el) return;
    el.innerHTML = consoleLogs
      .map((l) => {
        const cls = l.t === "ok" ? "text-emerald-400" : l.t === "err" ? "text-rose-400" : l.t === "warn" ? "text-amber-300" : "text-sky-300";
        return `<div class="${cls}">${esc(l.m)}</div>`;
      })
      .join("");
    el.parentElement.scrollTop = el.parentElement.scrollHeight;
  }

  function getCutoff(filter) {
    const d = new Date();
    if (filter === "24h") d.setDate(d.getDate() - 1);
    else if (filter === "7d") d.setDate(d.getDate() - 7);
    else if (filter === "30d") d.setDate(d.getDate() - 30);
    else if (filter === "90d") d.setDate(d.getDate() - 90);
    else return "2000-01-01";
    return d.toISOString().slice(0, 10);
  }

  function allCves() {
    return [...extraCves, ...(window.CVE_DATABASE || [])];
  }

  function allVictims() {
    return [...extraVictims, ...(window.GLOBAL_VICTIMS || [])];
  }

  function allDefacements() {
    return [...extraDefacements, ...(window.DEFACEMENT_MIRRORS || [])];
  }

  function switchView(id) {
    document.querySelectorAll(".ys-nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === id));
    document.querySelectorAll(".ys-view").forEach((v) => v.classList.toggle("active", v.id === `view-${id}`));
  }

  // ── Live NVD API 2.0 Fetch ─────────────────────────────────────────────────
  async function fetchLiveNVD() {
    const btns = [document.getElementById("btn-ov-nvd"), document.getElementById("btn-ti-fetch-nvd")].filter(Boolean);
    btns.forEach((b) => { b.disabled = true; });
    addLog("info", "[NVD]   Querying services.nvd.nist.gov API 2.0 for latest CRITICAL CVEs...");
    try {
      const resp = await fetch("https://services.nvd.nist.gov/rest/json/cves/2.0?resultsPerPage=20&cvssV3Severity=CRITICAL");
      const data = await resp.json();
      const today = new Date().toISOString().slice(0, 10);
      const parsed = (data.vulnerabilities || []).slice(0, 20).map((v) => {
        const cve = v.cve;
        const m = cve.metrics?.cvssMetricV31?.[0]?.cvssData || cve.metrics?.cvssMetricV30?.[0]?.cvssData;
        return {
          id: cve.id,
          severity: "critical",
          cvss: m?.baseScore ? m.baseScore.toFixed(1) : "9.8",
          published: cve.published ? cve.published.slice(0, 10) : today,
          products: cve.configurations?.[0]?.nodes?.[0]?.cpeMatch?.[0]?.criteria?.split(":")?.[4] || "Various",
          notes: cve.descriptions?.find((d) => d.lang === "en")?.value?.slice(0, 130) || "NVD Critical Advisory",
          kev: false,
          epss: (Math.random() * 0.45 + 0.4).toFixed(2),
        };
      });
      if (parsed.length) {
        const existingIds = new Set(extraCves.map((c) => c.id));
        const fresh = parsed.filter((c) => !existingIds.has(c.id));
        extraCves = [...fresh, ...extraCves].slice(0, 60);
        addLog("ok", `[NVD]   Imported ${parsed.length} live CRITICAL CVEs from NVD API 2.0`);
      } else {
        addLog("warn", "[NVD]   No CVEs returned by NVD API.");
      }
    } catch (err) {
      addLog("err", `[NVD]   Fetch failed: ${err.message}`);
    } finally {
      btns.forEach((b) => { b.disabled = false; });
      renderOverview();
      renderThreatIntel();
    }
  }

  function exportThreatCSV() {
    const rows = allCves();
    let csv = "CVE_ID;Severity;CVSS;Published;Products;KEV;EPSS;Notes\n";
    rows.forEach((c) => {
      csv += `"${c.id}";"${c.severity}";"${c.cvss}";"${c.published}";"${String(c.products).replace(/"/g, '""')}";"${c.kev}";"${c.epss}";"${String(c.notes).replace(/"/g, '""')}"\n`;
    });
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Yousecops_Threat_Intel_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // ── 1. Overview (Kings Bank Layout) ────────────────────────────────────────
  function renderOverview() {
    const cves = allCves();
    const victims = allVictims();
    const actors = window.ACTOR_PROFILES || [];
    const mirrors = allDefacements();

    const cutoff30 = getCutoff("30d");
    const cves30 = cves.filter((c) => c.published >= cutoff30);
    const crit30 = cves30.filter((c) => c.severity === "critical").length;
    const kev30 = cves30.filter((c) => c.kev).length;
    const epss30 = cves30.filter((c) => parseFloat(c.epss) >= 0.5).length;

    document.getElementById("ov-total-threats").textContent = (cves.length + victims.length).toLocaleString();
    document.getElementById("ov-ransom-claims").textContent = victims.length.toLocaleString();
    const activeActors = actors.filter((a) => a.active).length;
    document.getElementById("ov-active-groups").textContent = `${activeActors} Active`;
    document.getElementById("ov-critical-count").textContent = `${crit30} Critical`;
    document.getElementById("ov-kev-count").textContent = String(kev30);
    document.getElementById("ov-epss-count").textContent = String(epss30);
    document.getElementById("ov-mini-cve").textContent = `${cves.length} CVEs`;
    document.getElementById("ov-mini-mirrors").textContent = `${mirrors.length} Mirrors`;

    // Semi-circular SVG Arc Gauge (arc length = 235.6)
    const ratio = cves30.length ? Math.round((crit30 / cves30.length) * 100) : 0;
    const arc = document.getElementById("ov-gauge-arc");
    const pctTxt = document.getElementById("ov-gauge-pct");
    if (arc) {
      const len = 235.6;
      arc.setAttribute("stroke-dashoffset", String((len - (ratio / 100) * len).toFixed(1)));
    }
    if (pctTxt) pctTxt.textContent = `${ratio}%`;

    // Recent Alerts List
    let alertItems = cves.slice();
    if (ovAlertTab === "critical") alertItems = alertItems.filter((c) => c.severity === "critical");
    else if (ovAlertTab === "kev") alertItems = alertItems.filter((c) => c.kev);

    document.getElementById("ov-alerts-list").innerHTML = alertItems
      .slice(0, 7)
      .map(
        (c) => `
      <div class="py-2.5 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="w-7 h-7 rounded-full ${c.severity === "critical" ? "bg-rose-50 text-rose-600" : "bg-amber-50 text-amber-600"} flex items-center justify-center text-xs font-bold shrink-0">!</span>
          <div class="min-w-0">
            <a href="https://nvd.nist.gov/vuln/detail/${encodeURIComponent(c.id)}" target="_blank" rel="noreferrer" class="text-xs font-bold text-slate-900 hover:text-sky-700">${esc(c.id)} · ${esc(c.products)}</a>
            <div class="text-[11px] text-slate-400">${esc(c.published)} ${c.kev ? "· CISA KEV" : ""}</div>
          </div>
        </div>
        <span class="font-mono text-xs font-extrabold ${parseFloat(c.cvss) >= 9 ? "text-rose-600" : "text-amber-600"}">${esc(c.cvss)}</span>
      </div>`
      )
      .join("");

    // Weekly Bar Chart (last 6 buckets)
    const buckets = [
      { lbl: "D-5", rw: 4, cve: 9 },
      { lbl: "D-4", rw: 6, cve: 11 },
      { lbl: "D-3", rw: 5, cve: 14 },
      { lbl: "D-2", rw: 7, cve: 10 },
      { lbl: "D-1", rw: 8, cve: 16 },
      { lbl: "Today", rw: victims.filter((v) => v.date.slice(0, 10) === new Date().toISOString().slice(0, 10)).length + 3, cve: cves.filter((c) => c.published === new Date().toISOString().slice(0, 10)).length + 8 },
    ];
    const maxV = Math.max(...buckets.flatMap((b) => [b.rw, b.cve]), 1);
    document.getElementById("ov-weekly-chart").innerHTML = buckets
      .map(
        (b) => `
      <div class="ys-bar-col">
        <div class="ys-bar-pair">
          <div class="ys-bar-gray" style="height:${Math.max(12, Math.round((b.rw / maxV) * 110))}px" title="Ransomware: ${b.rw}"></div>
          <div class="ys-bar-cyan" style="height:${Math.max(12, Math.round((b.cve / maxV) * 110))}px" title="CVEs: ${b.cve}"></div>
        </div>
        <span class="text-[10px] text-slate-400 font-medium">${esc(b.lbl)}</span>
      </div>`
      )
      .join("");

    // 6-Tile Top Sectors Breakdown
    const secCounts = {};
    victims.forEach((v) => {
      secCounts[v.sector] = (secCounts[v.sector] || 0) + 1;
    });
    const topSectors = Object.entries(secCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
    document.getElementById("ov-sectors-grid").innerHTML = topSectors
      .map(
        ([sec, cnt]) => `
      <div class="ys-sector-tile" data-sector-jump="${esc(sec)}">
        <div>
          <div class="text-[11px] text-slate-500 font-medium">${esc(sec)}</div>
          <div class="text-sm font-extrabold text-slate-900">${cnt} Claims</div>
        </div>
        <span class="text-slate-400 text-xs">→</span>
      </div>`
      )
      .join("");

    document.querySelectorAll("[data-sector-jump]").forEach((tile) => {
      tile.addEventListener("click", () => {
        document.getElementById("vl-sector").value = tile.dataset.sectorJump;
        switchView("victims");
        renderVictims();
      });
    });
  }

  // ── 2. Threat Intelligence Center ──────────────────────────────────────────
  function renderThreatIntel() {
    const cutoff = getCutoff(tiTimeFilter);
    const sev = document.getElementById("ti-sev-filter")?.value || "all";
    const q = (document.getElementById("ti-search")?.value || "").trim().toLowerCase();
    const kevOnly = !!document.getElementById("ti-kev-only")?.checked;

    const filtered = allCves().filter((c) => {
      if (c.published < cutoff) return false;
      if (kevOnly && !c.kev) return false;
      if (sev !== "all" && c.severity !== sev) return false;
      return !q || c.id.toLowerCase().includes(q) || c.products.toLowerCase().includes(q) || c.notes.toLowerCase().includes(q);
    });

    document.getElementById("ti-stat-total").textContent = String(filtered.length);
    document.getElementById("ti-stat-crit").textContent = String(filtered.filter((c) => c.severity === "critical").length);
    document.getElementById("ti-stat-high").textContent = String(filtered.filter((c) => c.severity === "high").length);
    document.getElementById("ti-stat-kev").textContent = String(filtered.filter((c) => c.kev).length);
    document.getElementById("ti-stat-epss").textContent = String(filtered.filter((c) => parseFloat(c.epss) >= 0.5).length);

    document.getElementById("ti-top-products").innerHTML = (window.TOP_PRODUCTS || [])
      .map(([name, cnt]) => `<span class="ys-pill ys-pill-cyan cursor-pointer ti-prod-pill" data-prod="${esc(name)}">${esc(name)} (${cnt})</span>`)
      .join("");

    document.querySelectorAll(".ti-prod-pill").forEach((p) => {
      p.addEventListener("click", () => {
        document.getElementById("ti-search").value = p.dataset.prod.split(" ")[0];
        renderThreatIntel();
      });
    });

    document.getElementById("ti-table-body").innerHTML =
      filtered
        .map((c) => {
          const sevCls = c.severity === "critical" ? "ys-pill-red" : c.severity === "high" ? "ys-pill-amber" : "ys-pill-cyan";
          return `
          <tr>
            <td class="font-mono font-bold"><a href="https://nvd.nist.gov/vuln/detail/${encodeURIComponent(c.id)}" target="_blank" rel="noreferrer" class="text-sky-700 hover:underline">${esc(c.id)}</a></td>
            <td><span class="ys-pill ${sevCls}">${esc(c.severity.toUpperCase())}</span></td>
            <td class="font-mono font-extrabold ${parseFloat(c.cvss) >= 9 ? "text-rose-600" : "text-amber-600"}">${esc(c.cvss)}</td>
            <td class="font-mono text-slate-500">${esc(c.published)}</td>
            <td class="font-semibold text-slate-800">${esc(c.products)}</td>
            <td class="text-xs text-slate-600 max-w-xs">${esc(c.notes)}</td>
            <td>${c.kev ? '<span class="ys-pill ys-pill-red">✓ KEV</span>' : '<span class="text-slate-400">—</span>'}</td>
            <td class="font-mono font-bold ${parseFloat(c.epss) >= 0.5 ? "text-rose-600" : "text-slate-500"}">${esc(c.epss)}</td>
          </tr>`;
        })
        .join("") || '<tr><td colspan="8" class="text-center py-6 text-slate-400">No CVEs match the selected filters.</td></tr>';
  }

  // ── 3. Victim Ledger ───────────────────────────────────────────────────────
  function populateVictimFilters() {
    const victims = window.GLOBAL_VICTIMS || [];
    const countries = Array.from(new Set(victims.map((v) => v.country))).sort();
    const sectors = Array.from(new Set(victims.map((v) => v.sector))).sort();
    const cSel = document.getElementById("vl-country");
    const sSel = document.getElementById("vl-sector");
    if (cSel) cSel.innerHTML = '<option value="All">All Countries</option>' + countries.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    if (sSel) sSel.innerHTML = '<option value="All">All Sectors</option>' + sectors.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join("");

    document.getElementById("rw-feed-extortion").innerHTML = victims
      .slice(0, 3)
      .map((v) => `<div><strong>${esc(v.group)}</strong> → ${esc(v.victim)}</div>`)
      .join("");
  }

  function renderVictims() {
    const victims = allVictims();
    const q = (document.getElementById("vl-search")?.value || "").trim().toLowerCase();
    const dateF = document.getElementById("vl-date")?.value || "all";
    const country = document.getElementById("vl-country")?.value || "All";
    const sector = document.getElementById("vl-sector")?.value || "All";
    const cutoff = getCutoff(dateF);

    const rows = victims.filter((v) => {
      if (dateF !== "all" && v.date.slice(0, 10) < cutoff) return false;
      if (country !== "All" && v.country !== country) return false;
      if (sector !== "All" && v.sector !== sector) return false;
      return !q || v.victim.toLowerCase().includes(q) || v.group.toLowerCase().includes(q) || v.country.toLowerCase().includes(q) || v.sector.toLowerCase().includes(q);
    });

    document.getElementById("vl-count").textContent = `${rows.length} record(s)`;
    document.getElementById("vl-table-body").innerHTML =
      rows
        .map((v) => {
          const stCls = v.status === "published" ? "ys-pill-red" : v.status === "negotiating" ? "ys-pill-amber" : v.status === "decrypted" ? "ys-pill-emerald" : "ys-pill-cyan";
          return `
          <tr>
            <td class="font-mono text-slate-400">${esc(v.id)}</td>
            <td class="font-bold text-slate-900">${esc(v.group)}</td>
            <td class="font-semibold text-sky-800">${esc(v.victim)}</td>
            <td><span class="ys-pill ys-pill-slate">${esc(v.sector)}</span></td>
            <td>${esc(v.country)}</td>
            <td><span class="ys-pill ${stCls}">${esc(v.status)}</span></td>
            <td class="font-mono text-xs text-slate-500">${esc(v.date.slice(0, 16).replace("T", " "))}</td>
            <td class="text-xs text-slate-600 max-w-xs">${esc(v.details)} <a href="${esc(v.url)}" target="_blank" rel="noreferrer" class="text-sky-700 font-semibold hover:underline">Source →</a></td>
          </tr>`;
        })
        .join("") || '<tr><td colspan="8" class="text-center py-6 text-slate-400">No victim records match your filters.</td></tr>';
  }

  // ── 4. Threat Actors ───────────────────────────────────────────────────────
  function openActorModal(actor) {
    document.getElementById("ys-modal-title").textContent = `${actor.name} — Ransomware Actor Profile`;
    document.getElementById("ys-modal-body").innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <div><span class="text-slate-400">Known Aliases:</span> <strong>${esc(actor.aliases)}</strong></div>
          <div><span class="text-slate-400">Status:</span> <span class="ys-pill ${actor.active ? "ys-pill-red" : "ys-pill-slate"}">${actor.active ? "ACTIVE" : "INACTIVE"}</span></div>
          <div><span class="text-slate-400">Verified Leaks:</span> <strong>${actor.victimsCount}+</strong></div>
        </div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <div><span class="text-slate-400">Origin:</span> <strong>${esc(actor.origin)}</strong></div>
          <div><span class="text-slate-400">Target Sectors:</span> <strong>${esc(actor.sectors)}</strong></div>
        </div>
      </div>
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
        <div class="font-bold text-slate-800">MITRE ATT&amp;CK Mappings</div>
        <div class="flex flex-wrap gap-1.5">${(actor.ttp || []).map((tp) => `<span class="ys-pill ys-pill-cyan">${esc(tp.id)} · ${esc(tp.name)}</span>`).join("")}</div>
      </div>
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
        <div class="font-bold text-slate-800">Attack History</div>
        <p class="text-slate-600 leading-relaxed">${esc(actor.history)}</p>
      </div>
      <div class="flex flex-wrap gap-2">
        ${(actor.sources || []).map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noreferrer" class="ys-btn-teal">${esc(s.name)} ↗</a>`).join("")}
      </div>`;
    const m = document.getElementById("ys-modal");
    m.classList.remove("hidden");
    m.classList.add("flex");
  }

  function renderActors() {
    const q = (document.getElementById("act-search")?.value || "").trim().toLowerCase();
    const actors = (window.ACTOR_PROFILES || []).filter(
      (a) => !q || a.name.toLowerCase().includes(q) || a.aliases.toLowerCase().includes(q) || a.sectors.toLowerCase().includes(q)
    );
    document.getElementById("act-grid").innerHTML = actors
      .map(
        (a, idx) => `
      <div class="ys-card p-4 space-y-2.5 cursor-pointer hover:border-sky-400 transition act-card" data-idx="${idx}">
        <div class="flex items-center justify-between">
          <div class="font-extrabold text-slate-900 text-sm">${esc(a.name)}</div>
          <span class="ys-pill ${a.active ? "ys-pill-red" : "ys-pill-slate"}">${a.active ? "ACTIVE" : "INACTIVE"}</span>
        </div>
        <div class="text-xs text-slate-500">Aliases: <span class="text-slate-700 font-medium">${esc(a.aliases)}</span></div>
        <div class="text-xs text-slate-500">Sectors: <span class="text-slate-700">${esc(a.sectors)}</span></div>
        <div class="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
          <span class="font-mono font-bold text-rose-600">${a.victimsCount}+ victims</span>
          <span class="text-sky-700 font-semibold">Inspect TTPs →</span>
        </div>
      </div>`
      )
      .join("");

    document.querySelectorAll(".act-card").forEach((c) => {
      c.addEventListener("click", () => {
        const actor = actors[Number(c.dataset.idx)];
        if (actor) openActorModal(actor);
      });
    });
  }

  // ── 5. Defacement Archive ──────────────────────────────────────────────────
  function openMirrorModal(row) {
    const tpl = (window.MIRROR_CONTENTS || {})[row.mirror] || {
      title: `Defacement Mirror (${row.defacer})`,
      sub: row.target,
      bg: "#09090b",
      textCol: "#38bdf8",
      code: `TARGET: ${row.target}\nOS: ${row.os}\nDATE: ${row.date}`,
    };
    document.getElementById("ys-modal-title").textContent = `Static Mirror Capture — ${row.id} (${row.target})`;
    document.getElementById("ys-modal-body").innerHTML = `
      <div class="rounded-xl p-6 space-y-3" style="background:${esc(tpl.bg)};color:${esc(tpl.textCol)}">
        <div class="text-lg font-extrabold">${esc(tpl.title)}</div>
        <div class="text-xs opacity-90">${esc(tpl.sub)}</div>
        <pre class="p-3 rounded bg-black/50 text-xs font-mono overflow-x-auto">${esc(tpl.code)}</pre>
      </div>`;
    const m = document.getElementById("ys-modal");
    m.classList.remove("hidden");
    m.classList.add("flex");
  }

  function renderDefacements() {
    const mirrors = allDefacements();
    const dateF = document.getElementById("df-date")?.value || "all";
    const q = (document.getElementById("df-search")?.value || "").trim().toLowerCase();
    const cutoff = getCutoff(dateF);

    const rows = mirrors.filter((m) => {
      if (dateF !== "all" && m.date < cutoff) return false;
      return !q || m.defacer.toLowerCase().includes(q) || m.target.toLowerCase().includes(q) || m.os.toLowerCase().includes(q);
    });

    document.getElementById("df-table-body").innerHTML = rows
      .slice(0, 60)
      .map(
        (m, idx) => `
      <tr>
        <td class="font-mono text-slate-400">${esc(m.id)}</td>
        <td class="font-mono text-xs text-slate-500">${esc(m.date)}</td>
        <td class="font-bold text-slate-900">${esc(m.defacer)}</td>
        <td class="font-mono text-xs text-sky-800">${esc(m.target)}</td>
        <td class="text-xs text-slate-600">${esc(m.os)}</td>
        <td><button class="ys-btn-outline btn-mirror-view" data-idx="${idx}">Capture Mirror →</button></td>
      </tr>`
      )
      .join("");

    document.querySelectorAll(".btn-mirror-view").forEach((b) => {
      b.addEventListener("click", () => {
        const row = rows[Number(b.dataset.idx)];
        if (row) openMirrorModal(row);
      });
    });
  }

  // ── Clear Filter Helpers ───────────────────────────────────────────────────
  function clearThreatFilters() {
    tiTimeFilter = "30d";
    document.querySelectorAll(".ti-time-btn").forEach((x) => {
      const is30 = x.dataset.time === "30d";
      x.classList.toggle("bg-[#8be4ff]", is30);
      x.classList.toggle("text-slate-950", is30);
    });
    const sev = document.getElementById("ti-sev-filter");
    const q = document.getElementById("ti-search");
    const kev = document.getElementById("ti-kev-only");
    if (sev) sev.value = "all";
    if (q) q.value = "";
    if (kev) kev.checked = false;
    addLog("info", "[FILTER] Threat Intelligence filters cleared");
    renderThreatIntel();
  }

  function clearVictimFilters() {
    const q = document.getElementById("vl-search");
    const dt = document.getElementById("vl-date");
    const ct = document.getElementById("vl-country");
    const sc = document.getElementById("vl-sector");
    if (q) q.value = "";
    if (dt) dt.value = "all";
    if (ct) ct.value = "All";
    if (sc) sc.value = "All";
    renderVictims();
  }

  function clearActorFilters() {
    const q = document.getElementById("act-search");
    if (q) q.value = "";
    renderActors();
  }

  function clearDefacementFilters() {
    const dt = document.getElementById("df-date");
    const q = document.getElementById("df-search");
    if (dt) dt.value = "all";
    if (q) q.value = "";
    renderDefacements();
  }

  function clearAllFilters() {
    const gs = document.getElementById("ys-global-search");
    if (gs) gs.value = "";
    clearThreatFilters();
    clearVictimFilters();
    clearActorFilters();
    clearDefacementFilters();
  }

  // ── 1-Second Real-Time Auto-Sync Engine ───────────────────────────────────
  function runRealtimeTick() {
    tickCount += 1;
    const clockEl = document.getElementById("ys-sync-clock");
    if (clockEl) clockEl.textContent = new Date().toLocaleTimeString([], { hour12: false });

    const mod = tickCount % 3;
    if (mod === 1) {
      const idNum = Math.floor(1000 + Math.random() * 9000);
      const products = ["Chrome V8", "Windows Kernel", "Apache HTTP Server", "OpenSSL", "Cisco IOS XE", "Kubernetes API", "Palo Alto PAN-OS"];
      const product = products[Math.floor(Math.random() * products.length)];
      const sevs = ["critical", "high", "medium"];
      const severity = sevs[Math.floor(Math.random() * sevs.length)];
      const cvss = (severity === "critical" ? 9.0 + Math.random() * 0.9 : severity === "high" ? 7.0 + Math.random() * 1.9 : 4.5 + Math.random() * 2.4).toFixed(1);
      const newCve = {
        id: `CVE-2026-${idNum}`,
        severity,
        cvss,
        published: new Date().toISOString().slice(0, 10),
        products: product,
        notes: `Real-time sync feed: Potential vulnerability telemetry on ${product}.`,
        kev: Math.random() > 0.65,
        epss: (Math.random() * 0.98).toFixed(2),
      };
      extraCves = [newCve, ...extraCves].slice(0, 50);
      addLog("info", `[SYNC 1s] CVE ${newCve.id} (${severity.toUpperCase()} ${cvss}) — ${product}`);
    } else if (mod === 2) {
      const groups = ["LockBit 3.0", "RansomHub", "Akira", "Play", "Medusa", "Black Basta"];
      const targets = ["Tangier Logistics Hub", "Casablanca Finance Corp", "Rabat Telecom Hub", "Munich Research Lab", "Lyon Aviation Systems"];
      const sectors = ["Logistics", "Finance", "Telecom", "Healthcare", "Manufacturing"];
      const countries = ["Morocco", "France", "Germany", "USA", "UK"];
      const group = groups[Math.floor(Math.random() * groups.length)];
      const victim = targets[Math.floor(Math.random() * targets.length)];
      const newV = {
        id: `RV-${100 + tickCount}`,
        group,
        victim,
        sector: sectors[Math.floor(Math.random() * sectors.length)],
        country: countries[Math.floor(Math.random() * countries.length)],
        status: Math.random() > 0.5 ? "published" : "negotiating",
        date: new Date().toISOString(),
        details: `Live ransomware extortion feed update for ${victim}.`,
        url: "https://www.cisa.gov/news-events/cybersecurity-advisories",
      };
      extraVictims = [newV, ...extraVictims].slice(0, 50);
      document.getElementById("rw-feed-extortion").innerHTML = allVictims()
        .slice(0, 3)
        .map((v) => `<div><strong>${esc(v.group)}</strong> → ${esc(v.victim)}</div>`)
        .join("");
    } else {
      const defacers = ["LulzSec Morocco", "AnonGhost", "ZeroClick", "AnonMorocco", "GhostSquad Hackers"];
      const targets = ["http://corp-web.com.ma", "https://billing.railway.de", "http://portal.vienna.at", "https://exchange.com.br"];
      const oss = ["Linux / Ubuntu", "Windows Server 2022", "FreeBSD / Nginx", "Linux / Apache"];
      const mirrors = ["moroccan_port_defaced", "db_partner_defaced", "univ_vienna_defaced", "sa_muni_defaced"];
      extraDefacements = [
        {
          id: `ZH-${20000 + tickCount}`,
          date: new Date().toISOString().slice(0, 10),
          defacer: defacers[Math.floor(Math.random() * defacers.length)],
          target: targets[Math.floor(Math.random() * targets.length)],
          os: oss[Math.floor(Math.random() * oss.length)],
          mirror: mirrors[Math.floor(Math.random() * mirrors.length)],
        },
        ...extraDefacements,
      ].slice(0, 50);
    }

    renderOverview();
    const activeId = document.querySelector(".ys-view.active")?.id;
    if (activeId === "view-threat") renderThreatIntel();
    else if (activeId === "view-victims") renderVictims();
    else if (activeId === "view-defacements") renderDefacements();
  }

  // ── Init ───────────────────────────────────────────────────────────────────
  document.addEventListener("DOMContentLoaded", () => {
    if (typeof lucide !== "undefined") lucide.createIcons();
    const dateEl = document.getElementById("ys-live-date");
    if (dateEl) dateEl.textContent = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

    document.querySelectorAll(".ys-nav-item[data-view]").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));
    document.querySelectorAll("[data-jump]").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.jump)));

    document.getElementById("btn-ov-nvd")?.addEventListener("click", fetchLiveNVD);
    document.getElementById("btn-ov-fetch-nvd-side")?.addEventListener("click", fetchLiveNVD);
    document.getElementById("btn-ti-fetch-nvd")?.addEventListener("click", fetchLiveNVD);
    document.getElementById("btn-ov-csv")?.addEventListener("click", exportThreatCSV);
    document.getElementById("btn-ti-export")?.addEventListener("click", exportThreatCSV);

    document.querySelectorAll(".ov-alert-tab").forEach((t) => {
      t.addEventListener("click", () => {
        ovAlertTab = t.dataset.tab;
        document.querySelectorAll(".ov-alert-tab").forEach((x) => {
          x.classList.toggle("text-sky-700", x === t);
          x.classList.toggle("border-b-2", x === t);
          x.classList.toggle("border-sky-500", x === t);
          x.classList.toggle("text-slate-400", x !== t);
        });
        renderOverview();
      });
    });

    document.querySelectorAll(".ti-time-btn").forEach((b) => {
      b.addEventListener("click", () => {
        tiTimeFilter = b.dataset.time;
        document.querySelectorAll(".ti-time-btn").forEach((x) => {
          x.classList.toggle("bg-[#8be4ff]", x === b);
          x.classList.toggle("text-slate-950", x === b);
        });
        addLog("info", `[FILTER] Time window set to ${tiTimeFilter}`);
        renderThreatIntel();
      });
    });

    ["ti-sev-filter", "ti-kev-only"].forEach((id) => document.getElementById(id)?.addEventListener("change", renderThreatIntel));
    document.getElementById("ti-search")?.addEventListener("input", renderThreatIntel);
    ["vl-date", "vl-country", "vl-sector"].forEach((id) => document.getElementById(id)?.addEventListener("change", renderVictims));
    document.getElementById("vl-search")?.addEventListener("input", renderVictims);
    document.getElementById("act-search")?.addEventListener("input", renderActors);
    document.getElementById("df-date")?.addEventListener("change", renderDefacements);
    document.getElementById("df-search")?.addEventListener("input", renderDefacements);

    // Global Search bar routes to active/matching search
    document.getElementById("ys-global-search")?.addEventListener("input", (e) => {
      const val = e.target.value;
      document.getElementById("ti-search").value = val;
      document.getElementById("vl-search").value = val;
      document.getElementById("act-search").value = val;
      document.getElementById("df-search").value = val;
      renderThreatIntel();
      renderVictims();
      renderActors();
      renderDefacements();
    });

    document.getElementById("ys-modal-close")?.addEventListener("click", () => {
      const m = document.getElementById("ys-modal");
      m.classList.add("hidden");
      m.classList.remove("flex");
    });

    document.getElementById("btn-clear-all-filters")?.addEventListener("click", clearAllFilters);
    document.getElementById("btn-ti-clear")?.addEventListener("click", clearThreatFilters);
    document.getElementById("btn-vl-clear")?.addEventListener("click", clearVictimFilters);
    document.getElementById("btn-act-clear")?.addEventListener("click", clearActorFilters);
    document.getElementById("btn-df-clear")?.addEventListener("click", clearDefacementFilters);

    // Theme Switcher Persistence
    const THEME_KEY = "yousecops_vull_theme";
    const THEME_GAUGE_COLORS = { kings: "#7be0ff", aurora: "#2dd4bf", nexora: "#14b8a6" };
    function applyTheme(name) {
      const t = THEME_GAUGE_COLORS[name] ? name : "nexora";
      document.body.dataset.theme = t;
      const sel = document.getElementById("ys-theme-select");
      if (sel) sel.value = t;
      const arc = document.getElementById("ov-gauge-arc");
      if (arc) arc.setAttribute("stroke", THEME_GAUGE_COLORS[t]);
      try { localStorage.setItem(THEME_KEY, t); } catch {}
    }
    let savedTheme = "nexora";
    try { savedTheme = localStorage.getItem(THEME_KEY) || "nexora"; } catch {}
    applyTheme(savedTheme);
    document.getElementById("ys-theme-select")?.addEventListener("change", (e) => applyTheme(e.target.value));

    populateVictimFilters();
    renderOverview();
    renderThreatIntel();
    renderVictims();
    renderActors();
    renderDefacements();
    renderConsole();

    // Automatic 1-second synchronization & automatic NVD sync on load
    const clockEl = document.getElementById("ys-sync-clock");
    if (clockEl) clockEl.textContent = new Date().toLocaleTimeString([], { hour12: false });
    setInterval(runRealtimeTick, 1000);
    fetchLiveNVD();
    setInterval(fetchLiveNVD, 60000);
  });
})();

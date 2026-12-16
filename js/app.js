/* =========================================================
   New Business Monthly Update — app
   Hash-routed sheets, animated counters, SVG charts.
   Renders everything from DATA (js/data.js).
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, el) => (el || document).querySelector(s);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fmt = n => n.toLocaleString("en-IN");
  const yoyCls = v => (v > 0 ? "g" : v < 0 ? "r" : "m");
  const yoyTxt = v => (v > 0 ? "+" + v + "%" : v < 0 ? "−" + Math.abs(v) + "%" : "0%");

  /* ---------- meta ---------- */
  $("#periodMonth").textContent = DATA.meta.month;
  $("#periodSub").textContent = DATA.meta.fy + " · updated " + DATA.meta.updated;

  /* ---------- ticker (duplicated for seamless loop) ---------- */
  (function ticker() {
    const items = DATA.ticker.map(t => {
      const cls = t.includes("▲") ? "up" : t.includes("▼") ? "dn" : "au";
      return '<span class="tick-item"><span class="' + cls + '">●</span> ' + t + "</span>";
    }).join("");
    $("#tickerTrack").innerHTML = items + items;
  })();

  /* ---------- KPI band ---------- */
  (function kpis() {
    $("#kpiBand").innerHTML = DATA.kpis.map((k, i) =>
      '<div class="kpi' + (k.hero ? " hero" : "") + '" style="transition-delay:' + i * 90 + 'ms">' +
        '<div class="label">' + k.label + "</div>" +
        '<div class="num">' + k.prefix + '<span class="count" data-v="' + k.value + '">0</span><small>' + k.suffix + "</small></div>" +
        '<div class="yoy ' + (k.dir === "pos" ? "pos" : k.dir === "neg" ? "neg" : "flat") + '">' + k.yoy + "</div>" +
        '<div class="chips">' + k.chips.map(c => '<span class="chip">' + c + "</span>").join("") + "</div>" +
      "</div>").join("");
  })();

  (function stories() {
    $("#storyStack").innerHTML = DATA.storylines.map((s, i) =>
      '<div class="story t-' + s.tone + '" style="transition-delay:' + i * 110 + 'ms">' +
        '<div class="ic">' + s.icon + "</div><div><h3>" + s.title + "</h3><p>" + s.body + "</p></div></div>").join("");
  })();

  /* ---------- league tables ---------- */
  function leagueTable(d) {
    const lic = d.lic;
    let h = "<table><thead><tr><th>#</th><th>Insurer</th><th>Retail EPI</th><th>YoY</th><th>Gr. rank</th><th>Group</th><th>YoY</th><th>Total NB</th><th>YoY</th></tr></thead><tbody>";
    h += '<tr class="ref"><td>–</td><td>' + lic.name + "</td><td>" + fmt(lic.retail) + '</td><td><span class="' + yoyCls(lic.retailYoY) + '">' + yoyTxt(lic.retailYoY) + "</span></td><td></td><td>" + fmt(lic.group) + '</td><td><span class="' + yoyCls(lic.groupYoY) + '">' + yoyTxt(lic.groupYoY) + "</span></td><td>" + fmt(lic.nb) + '</td><td><span class="' + yoyCls(lic.nbYoY) + '">' + yoyTxt(lic.nbYoY) + "</span></td></tr>";
    d.rows.forEach(x => {
      h += "<tr" + (x.sud ? ' class="sudrow"' : "") + "><td>" + x.r + "</td><td>" + x.name + "</td><td>" + fmt(x.retail) + "</td>" +
        '<td><span class="' + yoyCls(x.yoy) + '">' + yoyTxt(x.yoy) + "</span></td>" +
        '<td><span class="rank-pill' + (x.gr <= 3 && !x.sud ? " top" : "") + '">' + x.gr + "</span></td>" +
        "<td>" + fmt(x.group) + '</td><td><span class="' + yoyCls(x.gYoY) + '">' + yoyTxt(x.gYoY) + "</span></td>" +
        "<td>" + fmt(x.nb) + '</td><td><span class="' + yoyCls(x.nYoY) + '">' + yoyTxt(x.nYoY) + "</span></td></tr>";
    });
    d.industry.forEach(x => {
      h += '<tr class="sumrow"><td></td><td>' + x.name + "</td><td>" + fmt(x.retail) + '</td><td><span class="' + yoyCls(x.yoy) + '">' + yoyTxt(x.yoy) + "</span></td><td></td><td>" + fmt(x.group) + '</td><td><span class="' + yoyCls(x.gYoY) + '">' + yoyTxt(x.gYoY) + "</span></td><td>" + fmt(x.nb) + '</td><td><span class="' + yoyCls(x.nYoY) + '">' + yoyTxt(x.nYoY) + "</span></td></tr>";
    });
    d.shares.forEach(x => {
      const dd = s => s ? ' <span class="' + (s.startsWith("▲") ? "g" : "r") + '">' + s + "</span>" : "";
      h += '<tr class="sharerow"><td></td><td>' + x.name + "</td><td><b>" + x.retail + "</b>" + dd(x.retailD) + "</td><td></td><td></td><td><b>" + x.group + "</b>" + dd(x.groupD) + "</td><td></td><td><b>" + x.nb + "</b>" + dd(x.nbD) + "</td><td></td></tr>";
    });
    return h + "</tbody></table>";
  }
  $("#ftmTable").innerHTML = leagueTable(DATA.ftm);
  $("#ytdTable").innerHTML = leagueTable(DATA.ytd);

  function notes(el, list) {
    $(el).innerHTML = list.map((n, i) =>
      '<div class="note t-' + n.tone + '" style="transition-delay:' + i * 100 + 'ms"><h3>' + n.title + "</h3><p>" + n.body + "</p></div>").join("");
  }
  notes("#ftmNotes", DATA.ftm.notes);
  notes("#ytdNotes", DATA.ytd.notes);

  /* ---------- divergence spines ---------- */
  function spine(el, rows) {
    const max = Math.max(...rows.map(r => Math.abs(r.v)));
    const scale = 46 / max; // max bar = 46% of half-track
    $(el).innerHTML = rows.map(r => {
      const w = Math.max(Math.abs(r.v) * scale, 1.2).toFixed(1);
      const neg = r.v < 0;
      const cls = "bar " + (neg ? "neg" : "pos") + (r.sud ? " sudbar" + (neg ? " neg" : "") : "");
      return '<div class="axisrow' + (r.sud ? " sud" : "") + '"><div class="who">' + r.who + "</div>" +
        '<div class="track"><div class="' + cls + '" data-w="' + w + '%" style="--w:' + w + '%"><span>' + yoyTxt(r.v) + "</span></div></div></div>";
    }).join("");
  }
  spine("#ftmSpine", DATA.ftm.spine);
  spine("#ytdSpine", DATA.ytd.spine);

  /* ---------- monthly grouped bar chart ---------- */
  (function monthly() {
    const m = DATA.monthly, W = 640, H = 288, padL = 40, padB = 26, padT = 34;
    const max = 300, iw = (W - padL - 10) / 12;
    const y = v => padT + (H - padT - padB) * (1 - v / max);
    const hgt = v => (H - padT - padB) * (v / max);
    let s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Monthly retail EPI, FY27 vs FY26, with YoY growth">';
    [0, 100, 200, 300].forEach(g => {
      s += '<line class="' + (g ? "grid-line" : "axis-line") + '" x1="' + padL + '" y1="' + y(g) + '" x2="' + (W - 6) + '" y2="' + y(g) + '"/>' +
           '<text class="tick-lab" x="' + (padL - 6) + '" y="' + (y(g) + 3) + '" text-anchor="end">' + g + "</text>";
    });
    m.labels.forEach((lb, i) => {
      const x0 = padL + i * iw;
      s += '<text class="tick-lab" x="' + (x0 + iw / 2) + '" y="' + (H - 8) + '" text-anchor="middle">' + lb + "</text>";
      const bw = iw * 0.3, v26 = m.fy26[i], v27 = m.fy27[i];
      if (v26 != null) {
        s += '<rect class="chart-bar bar-fy26" style="transition-delay:' + i * 45 + 'ms" x="' + (x0 + iw * 0.16) + '" y="' + y(v26) + '" width="' + bw + '" height="' + hgt(v26) + '" rx="2"><title>FY26 ' + lb + ": ₹" + v26 + " Cr</title></rect>";
        if (v27 == null)
          s += '<text class="gap-val" x="' + (x0 + iw * 0.16 + bw / 2) + '" y="' + (y(v26) - 5) + '" text-anchor="middle" style="fill:var(--ink-mut)">' + v26 + "</text>";
      }
      if (v27 != null) {
        const yoy = v26 ? Math.round((v27 / v26 - 1) * 100) : 0;
        const cx = x0 + iw * 0.52 + bw / 2;
        s += '<rect class="chart-bar bar-fy27" style="transition-delay:' + (i * 45 + 120) + 'ms" x="' + (x0 + iw * 0.52) + '" y="' + y(v27) + '" width="' + bw + '" height="' + hgt(v27) + '" rx="2"><title>FY27 ' + lb + ": ₹" + v27 + " Cr · " + (yoy >= 0 ? "+" : "") + yoy + "% YoY</title></rect>" +
             '<text class="gap-val" x="' + cx + '" y="' + (y(v27) - 16) + '" text-anchor="middle" style="font-weight:700;fill:var(--ink)">' + v27 + "</text>" +
             '<text class="gap-val" x="' + cx + '" y="' + (y(v27) - 5) + '" text-anchor="middle" style="fill:' + (yoy >= 0 ? "var(--pos)" : "var(--neg)") + '">' + (yoy >= 0 ? "+" : "−") + Math.abs(yoy) + "%</text>";
      }
    });
    $("#monthlyChart").innerHTML = s + "</svg>";
  })();

  /* ---------- peer race line chart ---------- */
  (function race() {
    const p = DATA.peers, W = 640, H = 300, padL = 46, padB = 26, padT = 16, padR = 60;
    const max = 1600, n = p.labels.length;
    const x = i => padL + (W - padL - padR) * (i / (n - 1));
    const y = v => padT + (H - padT - padB) * (1 - v / max);
    let s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Cumulative retail EPI race">';
    [0, 400, 800, 1200, 1600].forEach(g => {
      s += '<line class="' + (g ? "grid-line" : "axis-line") + '" x1="' + padL + '" y1="' + y(g) + '" x2="' + (W - padR + 30) + '" y2="' + y(g) + '"/>' +
           '<text class="tick-lab" x="' + (padL - 6) + '" y="' + (y(g) + 3) + '" text-anchor="end">' + fmt(g) + "</text>";
    });
    p.labels.forEach((lb, i) => { s += '<text class="tick-lab" x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="middle">' + lb + "</text>"; });
    p.series.forEach(se => {
      const pts = se.values.map((v, i) => x(i).toFixed(1) + "," + y(v).toFixed(1)).join(" ");
      s += '<polyline class="race-line' + (se.sud ? " sud" : "") + '" points="' + pts + '" style="stroke:' + se.color + '"/>';
      const lastY = y(se.values[se.values.length - 1]);
      s += '<circle cx="' + x(n - 1) + '" cy="' + lastY + '" r="' + (se.sud ? 4.5 : 3.5) + '" fill="' + se.color + '"/>' +
           '<text class="end-lab" x="' + (x(n - 1) + 8) + '" y="' + (lastY + 4 + (se.name === "PNB MetLife" ? 8 : se.sud ? 10 : -8)) + '" fill="' + se.color + '">' + fmt(se.values[se.values.length - 1]) + "</text>";
    });
    $("#peerChart").innerHTML = s + "</svg>";
    $("#peerLegend").innerHTML = p.series.map(se => '<span class="lg"><i class="sw" style="background:' + se.color + '"></i>' + se.name + "</span>").join("");
    // measure line lengths for draw animation
    $("#peerChart").querySelectorAll(".race-line").forEach(pl => {
      const len = pl.getTotalLength();
      pl.style.setProperty("--len", len);
      pl.style.strokeDasharray = len;
      pl.style.strokeDashoffset = reduced ? 0 : len;
    });
  })();

  /* ---------- gap-to-#9 bar chart ---------- */
  (function gap() {
    const g = DATA.peers.gapToNine, W = 640, H = 300, padL = 40, padB = 26, padT = 24;
    const max = 200, iw = (W - padL - 12) / g.labels.length;
    const y = v => padT + (H - padT - padB) * (1 - v / max);
    const hgt = v => (H - padT - padB) * (v / max);
    let s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Gap to number nine by month">';
    [0, 100, 200].forEach(gr => {
      s += '<line class="' + (gr ? "grid-line" : "axis-line") + '" x1="' + padL + '" y1="' + y(gr) + '" x2="' + (W - 6) + '" y2="' + y(gr) + '"/>' +
           '<text class="tick-lab" x="' + (padL - 6) + '" y="' + (y(gr) + 3) + '" text-anchor="end">' + gr + "</text>";
    });
    g.labels.forEach((lb, i) => {
      const v = g.values[i], x0 = padL + i * iw + iw * 0.22, bw = iw * 0.56;
      s += '<rect class="chart-bar gap-bar' + (i === g.labels.length - 1 ? " last" : "") + '" style="transition-delay:' + i * 70 + 'ms" x="' + x0 + '" y="' + y(v) + '" width="' + bw + '" height="' + hgt(v) + '" rx="3"><title>' + lb + ": ₹" + v + " Cr</title></rect>" +
           '<text class="gap-val" x="' + (x0 + bw / 2) + '" y="' + (y(v) - 6) + '" text-anchor="middle">' + v + "</text>" +
           '<text class="tick-lab" x="' + (x0 + bw / 2) + '" y="' + (H - 8) + '" text-anchor="middle">' + lb + "</text>";
    });
    $("#gapChart").innerHTML = s + "</svg>";
  })();

  /* ---------- peer facts + industry sheet ---------- */
  function facts(el, list) {
    $(el).innerHTML = list.map((f, i) =>
      '<div class="fact" style="transition-delay:' + i * 90 + 'ms"><div class="k">' + f.k + '</div><div class="d">' + f.d + "</div>" + (f.sub ? '<div class="s">' + f.sub + "</div>" : "") + "</div>").join("");
  }
  facts("#peerFacts", DATA.peers.facts);
  facts("#industryHeadlines", DATA.industry.headlines);
  facts("#novPulse", DATA.industry.novPulse);
  $("#industrySource").textContent = DATA.industry.source;

  function miniTable(el, titleEl, t) {
    $(titleEl).textContent = t.title;
    let h = "<table style='min-width:0'><thead><tr>" + t.cols.map((c, i) => "<th" + (i === 0 ? ' style="text-align:left"' : "") + ">" + c + "</th>").join("") + "</tr></thead><tbody>";
    t.rows.forEach(r => {
      const sud = r[4] === true;
      const tot = /Total$|^Private players$|^Industry$/.test(r[0]);
      h += "<tr" + (sud ? ' class="sudrow"' : tot ? ' class="sumrow"' : "") + ">" + r.slice(0, 4).map((c, i) => {
        let cell = c;
        if (i === 2) cell = '<span class="' + (String(c).startsWith("−") || String(c).startsWith("-") ? "r" : "g") + '">' + c + "</span>";
        return "<td" + (i === 0 ? ' style="text-align:left;font-family:var(--sans);font-weight:500;color:' + (sud ? "var(--gold)" : "var(--ink)") + '"' : "") + ">" + cell + "</td>";
      }).join("") + "</tr>";
    });
    $(el).innerHTML = h + "</tbody></table>";
  }
  miniTable("#nbpTable", "#nbpTableTitle", DATA.industry.nbpTable);
  miniTable("#apeTable", "#apeTableTitle", DATA.industry.apeTable);

  (function mix() {
    const m = DATA.industry.mix;
    $("#mixTitle").textContent = m.title;
    $("#mixNote").textContent = m.note;
    $("#mixBars").innerHTML = m.rows.map(r =>
      '<div class="mrow"><div class="mname"><span>' + r.name + "</span><b>" + r.pct + '%</b></div><div class="mtrack"><div class="mfill" data-w="' + r.pct + '%" style="--w:' + r.pct + '%"></div></div></div>').join("");
  })();

  $("#takeaways").innerHTML = DATA.industry.takeaways.map(t => "<li>" + t + "</li>").join("");

  /* ---------- MoM matrix sheet ---------- */
  const E = DATA.ext;
  function momStrip(metric) {
    const sud = E.mom[metric].rows.find(r => r.sud);
    const vals = sud.fy27, ly = sud.fy26, prevDec = ly[ly.length - 1];
    const W = 920, H = 262, padL = 46, padB = 26, padT = 48;
    const max = Math.max(...vals, ...ly.slice(0, vals.length)) * 1.12;
    const iw = (W - padL - 12) / vals.length;
    const y = v => padT + (H - padT - padB) * (1 - v / max);
    const hgt = v => (H - padT - padB) * (v / max);
    let s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img">';
    s += '<line class="axis-line" x1="' + padL + '" y1="' + y(0) + '" x2="' + (W - 6) + '" y2="' + y(0) + '"/>';
    // legend
    s += '<rect x="' + (W - 190) + '" y="8" width="13" height="8" rx="2" fill="var(--sudblue)" opacity=".4"/><text class="tick-lab" x="' + (W - 172) + '" y="15">LY (FY 26)</text>' +
         '<rect x="' + (W - 96) + '" y="8" width="13" height="8" rx="2" fill="var(--gold-bright)"/><text class="tick-lab" x="' + (W - 78) + '" y="15">FY 27</text>';
    vals.forEach((v, i) => {
      const x0 = padL + i * iw;
      const lyV = ly[i];
      const bwL = iw * 0.26, bwG = iw * 0.34;
      const xL = x0 + iw * 0.12, xG = x0 + iw * 0.46;
      const prev = i === 0 ? prevDec : vals[i - 1];
      const mom = prev ? Math.round((v / prev - 1) * 100) : 0;
      const yoy = lyV ? Math.round((v / lyV - 1) * 100) : 0;
      // LY ghost bar + muted value
      s += '<rect class="chart-bar" style="transition-delay:' + i * 50 + 'ms" fill="var(--sudblue)" opacity="0.4" x="' + xL + '" y="' + y(lyV) + '" width="' + bwL + '" height="' + hgt(lyV) + '" rx="3"><title>LY ' + E.mom.fy27Labels[i] + ": ₹" + fmt(lyV) + " Cr</title></rect>" +
           '<text class="gap-val" x="' + (xL + bwL / 2) + '" y="' + (y(lyV) - 5) + '" text-anchor="middle" style="fill:var(--ink-mut)">' + fmt(lyV) + "</text>";
      // FY27 bar + value / YoY / MoM stack
      const cx = xG + bwG / 2;
      s += '<rect class="chart-bar" style="transition-delay:' + (i * 50 + 110) + 'ms" fill="var(--gold-bright)" x="' + xG + '" y="' + y(v) + '" width="' + bwG + '" height="' + hgt(v) + '" rx="3"><title>FY27 ' + E.mom.fy27Labels[i] + ": ₹" + fmt(v) + " Cr</title></rect>" +
           '<text class="gap-val" x="' + cx + '" y="' + (y(v) - 29) + '" text-anchor="middle" style="font-weight:700;fill:var(--ink)">' + fmt(v) + "</text>" +
           '<text class="gap-val" x="' + cx + '" y="' + (y(v) - 18) + '" text-anchor="middle" style="fill:' + (yoy >= 0 ? "var(--pos)" : "var(--neg)") + '">' + (yoy >= 0 ? "+" : "−") + Math.abs(yoy) + "% YoY</text>" +
           '<text class="gap-val" x="' + cx + '" y="' + (y(v) - 7) + '" text-anchor="middle" style="fill:' + (mom >= 0 ? "var(--pos)" : "var(--neg)") + ';opacity:.75">' + (mom >= 0 ? "+" : "−") + Math.abs(mom) + "% MoM</text>" +
           '<text class="tick-lab" x="' + (x0 + iw / 2) + '" y="' + (H - 8) + '" text-anchor="middle">' + E.mom.fy27Labels[i] + "</text>";
    });
    $("#momStrip").innerHTML = s + "</svg>";
  }
  function momMatrix(metric) {
    const d = E.mom[metric];
    const n27 = E.mom.fy27Labels.length;
    const sum = a => a.reduce((x, y) => x + y, 0);
    let h = '<table class="matrix"><thead><tr><th class="sticky">Insurer</th>' +
      '<th colspan="' + n27 + '" class="era e27">FY 27</th>' +
      '<th colspan="' + n27 + '" class="era eyoy">YoY % — month on month</th>' +
      '<th colspan="2" class="era eytd">YTD (Apr–Nov)</th>' +
      '<th colspan="12" class="era e26">FY 26 — month on month</th></tr><tr><th class="sticky"></th>' +
      E.mom.fy27Labels.map(l => "<th>" + l + "</th>").join("") +
      E.mom.fy27Labels.map(l => '<th class="yoyh">' + l + "</th>").join("") +
      '<th class="ytdh">FY 27</th><th class="ytdh y26">FY 26</th>' +
      E.mom.fy26Labels.map(l => '<th class="f26h">' + l + "</th>").join("") + "</tr></thead><tbody>";
    const yoyCell = (v, lyV, sudRow) => {
      if (!lyV) return '<td class="yoyc m">—</td>';
      const p = v / lyV - 1, pc = Math.round(p * 100);
      const txt = (pc >= 0 ? "+" : "−") + Math.abs(pc) + "%";
      if (sudRow) return '<td class="yoyc" style="color:' + (pc >= 0 ? "#7CE3AE" : "#FFAB9E") + ';font-weight:700">' + txt + "</td>";
      const a = (0.08 + Math.min(Math.abs(p), 1) * 0.3).toFixed(2);
      return '<td class="yoyc" style="background:rgba(' + (pc >= 0 ? "14,122,77" : "187,58,46") + "," + a + ')">' + txt + "</td>";
    };
    const body = (name, cat, fy26, fy27, rowCls) => {
      const y27 = sum(fy27), y26 = sum(fy26.slice(0, n27));
      const sudRow = rowCls === "sudrow";
      return "<tr" + (rowCls ? ' class="' + rowCls + '"' : "") + '><td class="sticky nm">' + name + "</td>" +
        fy27.map(v => "<td>" + fmt(v) + "</td>").join("") +
        fy27.map((v, i) => yoyCell(v, fy26[i], sudRow)).join("") +
        '<td class="ytd">' + fmt(y27) + '</td><td class="ytd y26t">' + fmt(y26) + "</td>" +
        fy26.map(v => '<td class="f26">' + fmt(v) + "</td>").join("") + "</tr>";
    };
    d.rows.forEach(r => { h += body(r.name, r.cat, r.fy26, r.fy27, r.sud ? "sudrow" : "", "cat"); });
    d.totals.forEach(t => { h += body(t.name, "", t.fy26, t.fy27, "sumrow", ""); });
    $("#momMatrix").innerHTML = h + "</tbody></table>";
  }
  function setMetric(metric) {
    document.querySelectorAll("#momToggle .mbtn").forEach(b => b.classList.toggle("active", b.dataset.metric === metric));
    const label = metric === "retail" ? "Retail EPI" : "Group Premium";
    $("#momStripTitle").innerHTML = "SUD Life trajectory — " + label + ' <span class="unit">₹ Cr · vs LY · YoY % · MoM %</span>';
    $("#momTableTitle").innerHTML = "Month-on-month matrix — " + label + ' <span class="unit">₹ Cr</span>';
    momStrip(metric); momMatrix(metric);
    const v = $("#view-mom"); if (v.classList.contains("active")) { arm(v); }
  }
  document.querySelectorAll("#momToggle .mbtn").forEach(b => b.addEventListener("click", () => setMetric(b.dataset.metric)));
  setMetric("retail");

  /* ---------- NOP sheet ---------- */
  facts("#nopFacts", E.nop.facts);
  (function nopChart() {
    const vals = E.nop.sudMonthly, W = 640, H = 280, padL = 52, padB = 26, padT = 26;
    const max = 26000, iw = (W - padL - 12) / vals.length;
    const y = v => padT + (H - padT - padB) * (1 - v / max);
    const hgt = v => (H - padT - padB) * (v / max);
    let s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img">';
    [0, 10000, 20000].forEach(g => {
      s += '<line class="' + (g ? "grid-line" : "axis-line") + '" x1="' + padL + '" y1="' + y(g) + '" x2="' + (W - 6) + '" y2="' + y(g) + '"/>' +
           '<text class="tick-lab" x="' + (padL - 6) + '" y="' + (y(g) + 3) + '" text-anchor="end">' + (g / 1000) + "k</text>";
    });
    vals.forEach((v, i) => {
      const x0 = padL + i * iw + iw * 0.2, bw = iw * 0.6;
      s += '<rect class="chart-bar" style="transition-delay:' + i * 60 + 'ms" fill="var(--sudblue)" x="' + x0 + '" y="' + y(v) + '" width="' + bw + '" height="' + hgt(v) + '" rx="3"></rect>' +
           '<text class="gap-val" x="' + (x0 + bw / 2) + '" y="' + (y(v) - 6) + '" text-anchor="middle">' + fmt(v) + "</text>" +
           '<text class="tick-lab" x="' + (x0 + bw / 2) + '" y="' + (H - 8) + '" text-anchor="middle">' + E.nop.labels[i] + "</text>";
    });
    $("#nopChart").innerHTML = s + "</svg>";
  })();
  (function nopTable() {
    const t = E.nop.league;
    let h = "<table style='min-width:0'><thead><tr>" + t.cols.map((c, i) => "<th" + (i === 0 ? ' style="text-align:left"' : "") + ">" + c + "</th>").join("") + "</tr></thead><tbody>";
    const row = (r, cls) => {
      const sud = r[4] === true;
      return "<tr" + (sud ? ' class="sudrow"' : cls ? ' class="' + cls + '"' : "") + '><td style="text-align:left;font-family:var(--sans);font-weight:500">' + r[0] + "</td><td>" + r[1] + '</td><td><span class="' + (String(r[2]).startsWith("-") ? "r" : +r[2] === 0 ? "m" : "g") + '">' + (String(r[2]).startsWith("-") ? "−" + String(r[2]).slice(1) : "+" + r[2]) + "%</span></td><td>" + r[3] + "</td></tr>";
    };
    t.rows.forEach(r => h += row(r));
    t.totals.forEach(r => h += row(r, "sumrow"));
    $("#nopTable").innerHTML = h + "</tbody></table>";
  })();

  /* ---------- ATS sheet ---------- */
  facts("#atsFacts", E.ats.facts);
  (function atsChart() {
    const vals = E.ats.sudMonthly, W = 640, H = 280, padL = 50, padB = 26, padT = 24, padR = 16;
    const lo = 0.8, hi = 1.3, n = vals.length;
    const x = i => padL + (W - padL - padR) * (i / (n - 1));
    const y = v => padT + (H - padT - padB) * (1 - (v - lo) / (hi - lo));
    let s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img">';
    [0.8, 1.0, 1.2].forEach(g => {
      s += '<line class="' + (g === 0.8 ? "axis-line" : "grid-line") + '" x1="' + padL + '" y1="' + y(g) + '" x2="' + (W - padR) + '" y2="' + y(g) + '"/>' +
           '<text class="tick-lab" x="' + (padL - 6) + '" y="' + (y(g) + 3) + '" text-anchor="end">' + g.toFixed(1) + "</text>";
    });
    const pts = vals.map((v, i) => x(i).toFixed(1) + "," + y(v).toFixed(1)).join(" ");
    s += '<polyline class="race-line sud" points="' + pts + '" style="stroke:var(--gold-bright)"/>';
    vals.forEach((v, i) => {
      s += '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="4" fill="var(--gold-bright)" stroke="var(--card)" stroke-width="1.5"/>' +
           '<text class="gap-val" x="' + x(i) + '" y="' + (y(v) - 10) + '" text-anchor="middle" style="font-weight:700;fill:var(--ink)">' + v.toFixed(2) + "</text>" +
           '<text class="tick-lab" x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="middle">' + E.ats.labels[i] + "</text>";
    });
    $("#atsChart").innerHTML = s + "</svg>";
    $("#atsChart").querySelectorAll(".race-line").forEach(pl => {
      const len = pl.getTotalLength();
      pl.style.setProperty("--len", len);
      pl.style.strokeDasharray = len;
      pl.style.strokeDashoffset = reduced ? 0 : len;
    });
  })();
  (function atsTable() {
    const t = E.ats.league;
    let h = "<table style='min-width:0'><thead><tr>" + t.cols.map((c, i) => "<th" + (i === 0 ? ' style="text-align:left"' : "") + ">" + c + "</th>").join("") + "</tr></thead><tbody>";
    const row = (r, cls) => {
      const sud = r[4] === true;
      const yoy = +r[3];
      return "<tr" + (sud ? ' class="sudrow"' : cls ? ' class="' + cls + '"' : "") + '><td style="text-align:left;font-family:var(--sans);font-weight:500">' + r[0] + "</td><td>" + r[1] + "</td><td>" + r[2] + '</td><td><span class="' + (yoy > 0 ? "g" : yoy < 0 ? "r" : "m") + '">' + (yoy > 0 ? "+" : yoy < 0 ? "−" : "") + Math.abs(yoy) + "%</span></td></tr>";
    };
    t.rows.forEach(r => h += row(r));
    t.totals.forEach(r => h += row(r, "sumrow"));
    $("#atsTable").innerHTML = h + "</tbody></table>";
  })();

  /* ---------- Agency sheet ---------- */
  (function agency() {
    const A = E.agency;
    facts("#agFacts", A.facts);
    // strip: SUD FY27 vs LY ghost
    const sud = A.rows.find(r => r.sud);
    const vals = sud.fy27, ly = sud.fy26;
    const W = 920, H = 240, padL = 40, padB = 26, padT = 34;
    const max = Math.max(...vals, ...ly.slice(0, vals.length)) * 1.3;
    const iw = (W - padL - 12) / vals.length;
    const y = v => padT + (H - padT - padB) * (1 - v / max);
    const hgt = v => (H - padT - padB) * (v / max);
    let s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img">';
    s += '<line class="axis-line" x1="' + padL + '" y1="' + y(0) + '" x2="' + (W - 6) + '" y2="' + y(0) + '"/>';
    s += '<rect x="' + (W - 190) + '" y="8" width="13" height="8" rx="2" fill="var(--sudblue)" opacity=".4"/><text class="tick-lab" x="' + (W - 172) + '" y="15">LY (FY 26)</text>' +
         '<rect x="' + (W - 96) + '" y="8" width="13" height="8" rx="2" fill="var(--gold-bright)"/><text class="tick-lab" x="' + (W - 78) + '" y="15">FY 27</text>';
    vals.forEach((v, i) => {
      const x0 = padL + i * iw, lyV = ly[i];
      const bwL = iw * 0.26, bwG = iw * 0.34, xL = x0 + iw * 0.12, xG = x0 + iw * 0.46;
      s += '<rect class="chart-bar" style="transition-delay:' + i * 50 + 'ms" fill="var(--sudblue)" opacity="0.4" x="' + xL + '" y="' + y(lyV) + '" width="' + bwL + '" height="' + hgt(lyV) + '" rx="3"></rect>' +
           '<text class="gap-val" x="' + (xL + bwL / 2) + '" y="' + (y(lyV) - 5) + '" text-anchor="middle" style="fill:var(--ink-mut)">' + lyV + "</text>" +
           '<rect class="chart-bar" style="transition-delay:' + (i * 50 + 110) + 'ms" fill="var(--gold-bright)" x="' + xG + '" y="' + y(v) + '" width="' + bwG + '" height="' + hgt(v) + '" rx="3"></rect>' +
           '<text class="gap-val" x="' + (xG + bwG / 2) + '" y="' + (y(v) - 6) + '" text-anchor="middle" style="font-weight:700;fill:var(--ink)">' + v + "</text>" +
           '<text class="tick-lab" x="' + (x0 + iw / 2) + '" y="' + (H - 8) + '" text-anchor="middle">' + A.labels27[i] + "</text>";
    });
    $("#agStrip").innerHTML = s + "</svg>";
    // matrix: FY27 | YoY% heat | YTD pair | FY26 months | FY26 FY | FY25 FY
    const n27 = A.labels27.length;
    const sum = a => a.reduce((x, b) => x + b, 0);
    let h = '<table class="matrix"><thead><tr><th class="sticky">Company</th>' +
      '<th colspan="' + n27 + '" class="era e27">FY 27</th>' +
      '<th colspan="' + n27 + '" class="era eyoy">YoY % — month on month</th>' +
      '<th colspan="2" class="era eytd">YTD (Apr–Nov)</th>' +
      '<th colspan="12" class="era e26">FY 26 — month on month</th>' +
      '<th colspan="2" class="era e26">Full year</th></tr><tr><th class="sticky"></th>' +
      A.labels27.map(l => "<th>" + l + "</th>").join("") +
      A.labels27.map(l => '<th class="yoyh">' + l + "</th>").join("") +
      '<th class="ytdh">FY 27</th><th class="ytdh y26">FY 26</th>' +
      A.labels26.map(l => '<th class="f26h">' + l + "</th>").join("") +
      '<th class="f26h">FY 26</th><th class="f26h">FY 25</th></tr></thead><tbody>';
    const yoyCell = (v, lyV, sudRow) => {
      if (!lyV) return '<td class="yoyc m">—</td>';
      const p = v / lyV - 1;
      let pc = Math.round(p * 100);
      const txt = (pc >= 0 ? "+" : "−") + Math.min(Math.abs(pc), 999) + "%";
      if (sudRow) return '<td class="yoyc" style="color:' + (pc >= 0 ? "#7CE3AE" : "#FFAB9E") + ';font-weight:700">' + txt + "</td>";
      const a = (0.08 + Math.min(Math.abs(p), 1) * 0.3).toFixed(2);
      return '<td class="yoyc" style="background:rgba(' + (pc >= 0 ? "14,122,77" : "187,58,46") + "," + a + ')">' + txt + "</td>";
    };
    A.rows.forEach(r => {
      const y27 = sum(r.fy27), y26 = sum(r.fy26.slice(0, n27));
      h += "<tr" + (r.sud ? ' class="sudrow"' : "") + '><td class="sticky nm">' + r.name + "</td>" +
        r.fy27.map(v => "<td>" + fmt(v) + "</td>").join("") +
        r.fy27.map((v, i) => yoyCell(v, r.fy26[i], r.sud)).join("") +
        '<td class="ytd">' + fmt(y27) + '</td><td class="ytd y26t">' + fmt(y26) + "</td>" +
        r.fy26.map(v => '<td class="f26">' + fmt(v) + "</td>").join("") +
        '<td class="f26" style="font-weight:600">' + fmt(sum(r.fy26)) + '</td><td class="f26">' + (r.fy25 ? fmt(r.fy25) : "—") + "</td></tr>";
    });
    $("#agMatrix").innerHTML = h + "</tbody></table>";
  })();

  /* ---------- count-up ---------- */
  function countUp(el) {
    const target = +el.dataset.v, dur = 1100, t0 = performance.now();
    if (reduced) { el.textContent = fmt(target); return; }
    (function step(t) {
      const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(target * e));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- reveal / animate on visibility ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add("in");
      el.querySelectorAll(".count").forEach(c => { if (!c.dataset.done) { c.dataset.done = 1; countUp(c); } });
      el.querySelectorAll(".bar[data-w]").forEach(b => { b.style.width = b.dataset.w; });
      el.querySelectorAll(".mfill[data-w]").forEach(b => { b.style.width = b.dataset.w; });
      io.unobserve(el);
    });
  }, { threshold: 0.15 });

  function arm(view) {
    view.querySelectorAll(".reveal,.kpi,.story,.note,.fact,.chart,.spine").forEach(el => {
      el.classList.remove("in");
      el.querySelectorAll(".count").forEach(c => delete c.dataset.done);
      io.observe(el);
    });
    // restart line draw
    view.querySelectorAll(".race-line").forEach(pl => {
      if (reduced) return;
      pl.style.animation = "none"; void pl.getBoundingClientRect();
      pl.style.strokeDashoffset = pl.style.getPropertyValue("--len");
      pl.style.animation = "";
    });
    view.querySelectorAll(".chart-bar").forEach(b => { b.parentElement.closest(".chart") && io.observe(b.closest(".chart")); });
  }

  /* ---------- hash router ---------- */
  const views = ["overview", "ftm", "ytd", "mom", "peers", "nop", "ats", "agency", "industry-report"];
  function show(name) {
    if (!views.includes(name)) name = "overview";
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.dataset.view === name));
    document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.view === name));
    const view = $('#view-' + CSS.escape(name));
    if (view) { arm(view); }
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }
  window.addEventListener("hashchange", () => show(location.hash.slice(1)));
  show(location.hash.slice(1) || "overview");
})();

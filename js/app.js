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
    const m = DATA.monthly, W = 640, H = 270, padL = 40, padB = 26, padT = 14;
    const max = 300, iw = (W - padL - 10) / 12;
    const y = v => padT + (H - padT - padB) * (1 - v / max);
    const hgt = v => (H - padT - padB) * (v / max);
    let s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Monthly retail EPI, FY27 vs FY26">';
    [0, 100, 200, 300].forEach(g => {
      s += '<line class="' + (g ? "grid-line" : "axis-line") + '" x1="' + padL + '" y1="' + y(g) + '" x2="' + (W - 6) + '" y2="' + y(g) + '"/>' +
           '<text class="tick-lab" x="' + (padL - 6) + '" y="' + (y(g) + 3) + '" text-anchor="end">' + g + "</text>";
    });
    m.labels.forEach((lb, i) => {
      const x0 = padL + i * iw;
      s += '<text class="tick-lab" x="' + (x0 + iw / 2) + '" y="' + (H - 8) + '" text-anchor="middle">' + lb + "</text>";
      const bw = iw * 0.3;
      if (m.fy26[i] != null)
        s += '<rect class="chart-bar bar-fy26" style="transition-delay:' + i * 45 + 'ms" x="' + (x0 + iw * 0.16) + '" y="' + y(m.fy26[i]) + '" width="' + bw + '" height="' + hgt(m.fy26[i]) + '" rx="2"><title>FY26 ' + lb + ": ₹" + m.fy26[i] + " Cr</title></rect>";
      if (m.fy27[i] != null)
        s += '<rect class="chart-bar bar-fy27" style="transition-delay:' + (i * 45 + 120) + 'ms" x="' + (x0 + iw * 0.52) + '" y="' + y(m.fy27[i]) + '" width="' + bw + '" height="' + hgt(m.fy27[i]) + '" rx="2"><title>FY27 ' + lb + ": ₹" + m.fy27[i] + " Cr</title></rect>";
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
      h += "<tr" + (sud ? ' class="sudrow"' : "") + ">" + r.slice(0, 4).map((c, i) => {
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
  const views = ["overview", "ftm", "ytd", "peers", "industry-report"];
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

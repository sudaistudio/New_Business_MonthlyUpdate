/* =========================================================
   New Business Monthly Update — data layer
   All premium figures in ₹ Crore unless stated otherwise.
   Update this file each month; the app renders from it.
   Sources: industry new business disclosures (Life Insurance
   Council / IRDAI); Nimeya BusinessTrack, Nov 2026 (reference).
   ========================================================= */

const DATA = {
  meta: {
    month: "November 2026",
    monthShort: "Nov '26",
    fy: "FY 2026-27",
    ytdLabel: "Apr–Nov FY 27 (8M)",
    updated: "16 Dec 2026",
  },

  ticker: [
    "RETAIL EPI YTD ₹1,360 Cr ▲24%",
    "RETAIL GROWTH RANK #3 OF 24",
    "RETAIL PREMIUM RANK #10 — HELD 8 MONTHS",
    "FTM NOV ₹243 Cr — MONTHLY RANK #8, BEST EVER",
    "GAP TO #9 CANARA ₹118 Cr (WAS ₹177 Cr)",
    "CUSHION OVER #11 PNB ₹194 Cr",
    "GROUP YTD ₹1,675 Cr ▼15%",
    "TOTAL NB YTD ₹3,139 Cr — FLAT",
    "RETAIL POLICY COUNT ▲18% VS PRIVATE ▲5%",
    "SUD PRIVATE RETAIL SHARE 2.37% ▲ FROM 2.08%",
  ],

  /* ---------- Overview KPIs ---------- */
  kpis: [
    { label: "Retail EPI · YTD", value: 1360, prefix: "₹", suffix: " Cr", yoy: "+24%", dir: "pos",
      chips: ["#3 on growth", "#10 on premium — 8 months", "LY ₹1,101 Cr"], hero: true },
    { label: "FTM November", value: 243, prefix: "₹", suffix: " Cr", yoy: "−14% on toughest base", dir: "neg",
      chips: ["Monthly rank #8 — best ever", "Market shrank −7%", "MoM +79%"] },
    { label: "Group Premium · YTD", value: 1675, prefix: "₹", suffix: " Cr", yoy: "−15%", dir: "neg",
      chips: ["#9 on premium", "Private mkt +36%", "5 straight down months"] },
    { label: "Total New Business · YTD", value: 3139, prefix: "₹", suffix: " Cr", yoy: "0%", dir: "flat",
      chips: ["#10 on premium", "Private mkt +21%", "LY ₹3,127 Cr"] },
  ],

  storylines: [
    { icon: "▲", tone: "gold", title: "Best monthly rank on the hardest base",
      body: "₹243 Cr — FY 27's second-best month — landed against LY's ₹282 Cr, the toughest comp of the year, in a private market that itself contracted 7%. SUD passed Kotak (₹214 Cr) and Canara (₹184 Cr) for monthly #8." },
    { icon: "⇅", tone: "blue", title: "The #9 door is open",
      body: "Canara HSBC printed −70% on a one-off LY base; their YTD flipped to −16%. The gap to retail #9 collapsed from ₹177 Cr to ₹118 Cr, while the cushion over PNB MetLife doubled to ₹194 Cr. Both table neighbours are shrinking; SUD is the only one growing." },
    { icon: "▼", tone: "red", title: "Group drag caps the headline",
      body: "Five consecutive down months leave YTD group at ₹1,675 Cr (−15%) against a market up 36%. Total NB is flat on the year versus an industry at +21% — the gap is fully explained by one book." },
    { icon: "◎", tone: "green", title: "December is the clearest shot of FY 27",
      body: "LY December is soft (₹197 Cr) and Canara's run-rate is broken. A ₹230+ Cr print restores double-digit growth optics and brings retail #9 within a quarter's reach." },
  ],

  /* SUD monthly Retail EPI, ₹ Cr (Apr → Mar) */
  monthly: {
    labels: ["Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar"],
    fy26: [50, 74, 105, 122, 99, 233, 135, 282, 197, 168, 261, 230],
    fy27: [98, 136, 157, 181, 159, 250, 136, 243],
  },

  /* ---------- FTM November league table ---------- */
  ftm: {
    period: "FTM November 2026",
    lic: { name: "LIC of India (ref.)", retail: 2767, retailYoY: 2, group: 11001, groupYoY: 2, nb: 16138, nbYoY: 2 },
    rows: [
      { r: 1,  name: "SBI Life",              retail: 1927, yoy: -5,  gr: 16, group: 982,  gYoY: 50,   nb: 3637, nYoY: 5 },
      { r: 2,  name: "HDFC Life",             retail: 1084, yoy: 2,   gr: 8,  group: 1680, gYoY: 51,   nb: 3122, nYoY: 25 },
      { r: 3,  name: "Axis Max Life",         retail: 770,  yoy: 2,   gr: 7,  group: 397,  gYoY: 108,  nb: 1342, nYoY: 20 },
      { r: 4,  name: "Tata AIA Life",         retail: 711,  yoy: 7,   gr: 5,  group: 99,   gYoY: 9,    nb: 919,  nYoY: 12 },
      { r: 5,  name: "ICICI Prudential",      retail: 653,  yoy: 1,   gr: 11, group: 1110, gYoY: 0,    nb: 1907, nYoY: 0 },
      { r: 6,  name: "Bajaj Life",            retail: 576,  yoy: 1,   gr: 9,  group: 938,  gYoY: 115,  nb: 1649, nYoY: 52 },
      { r: 7,  name: "Aditya Birla Sun Life", retail: 399,  yoy: 5,   gr: 6,  group: 858,  gYoY: 33,   nb: 1380, nYoY: 29 },
      { r: 8,  name: "SUD Life",              retail: 243,  yoy: -14, gr: 20, group: 67,   gYoY: -36,  nb: 328,  nYoY: -17, sud: true },
      { r: 9,  name: "Kotak Life",            retail: 214,  yoy: -8,  gr: 17, group: 823,  gYoY: 137,  nb: 1123, nYoY: 68 },
      { r: 10, name: "Canara HSBC Life",      retail: 184,  yoy: -70, gr: 24, group: 69,   gYoY: 20,   nb: 263,  nYoY: -61 },
      { r: 11, name: "IndiaFirst Life",       retail: 157,  yoy: 20,  gr: 4,  group: 76,   gYoY: 27,   nb: 251,  nYoY: 22 },
      { r: 12, name: "PNB MetLife",           retail: 146,  yoy: -14, gr: 19, group: 204,  gYoY: 71,   nb: 417,  nYoY: 25 },
      { r: 13, name: "Shriram Life",          retail: 102,  yoy: -9,  gr: 18, group: 75,   gYoY: 18,   nb: 193,  nYoY: -1 },
      { r: 14, name: "IndusInd Nippon Life",  retail: 87,   yoy: -4,  gr: 14, group: 3,    gYoY: -54,  nb: 93,   nYoY: -7 },
      { r: 15, name: "Generali Central Life", retail: 71,   yoy: 23,  gr: 3,  group: 49,   gYoY: -41,  nb: 128,  nYoY: -15 },
      { r: 16, name: "Ageas Federal Life",    retail: 57,   yoy: -27, gr: 22, group: 40,   gYoY: 9,    nb: 109,  nYoY: -11 },
      { r: 17, name: "Bharti Axa Life",       retail: 42,   yoy: -38, gr: 23, group: 22,   gYoY: 303,  nb: 65,   nYoY: -15 },
      { r: 18, name: "Edelweiss Life",        retail: 37,   yoy: -17, gr: 21, group: 0,    gYoY: 0,    nb: 38,   nYoY: -17 },
      { r: 19, name: "Pramerica Life",        retail: 33,   yoy: 45,  gr: 1,  group: 74,   gYoY: -6,   nb: 107,  nYoY: 5 },
      { r: 20, name: "Bandhan Life",          retail: 28,   yoy: -4,  gr: 15, group: 6,    gYoY: 11,   nb: 34,   nYoY: -2 },
      { r: 21, name: "Aviva Life",            retail: 10,   yoy: 1,   gr: 10, group: 19,   gYoY: 80,   nb: 35,   nYoY: 59 },
      { r: 22, name: "GoDigit Life",          retail: 3,    yoy: -81, gr: 25, group: 95,   gYoY: 14,   nb: 98,   nYoY: -1 },
      { r: 23, name: "Acko Life",             retail: 0,    yoy: 29,  gr: 2,  group: 17,   gYoY: 4,    nb: 18,   nYoY: 4 },
      { r: 24, name: "CreditAccess Life",     retail: 0,    yoy: 0,   gr: 12, group: 35,   gYoY: 20,   nb: 35,   nYoY: 20 },
    ],
    industry: [
      { name: "Private industry", retail: 7533,  yoy: -7, group: 7740,  gYoY: 44, nb: 17290, nYoY: 13 },
      { name: "Overall industry", retail: 10299, yoy: -5, group: 18740, gYoY: 16, nb: 33428, nYoY: 7 },
    ],
    shares: [
      { name: "SUD share — private", retail: "3.23%", retailD: "▼ from 3.49%", group: "0.87%", groupD: "▼ from 1.96%", nb: "1.90%", nbD: "▼ from 2.59%" },
      { name: "SUD share — overall", retail: "2.36%", retailD: "▼ from 2.61%", group: "0.36%", groupD: "", nb: "0.98%", nbD: "" },
    ],
    spine: [
      { who: "IndiaFirst",       v: 20 },
      { who: "HDFC Life",        v: 2 },
      { who: "SBI Life",         v: -5 },
      { who: "Private industry", v: -7 },
      { who: "SUD Life",         v: -14, sud: true },
      { who: "PNB MetLife",      v: -14 },
      { who: "Canara HSBC",      v: -70 },
    ],
    notes: [
      { tone: "gold", title: "① Best rank, hardest base", body: "₹243 Cr — FY 27's second-best month — landed against LY's ₹282 Cr, flagged in advance as the year's toughest comp. The −14% reads against a private market that itself contracted 7%. The festive rebound was real: +79% over October." },
      { tone: "blue", title: "② The Canara event — #8 unlocked", body: "Canara HSBC printed −70% against a one-off LY base of ₹617 Cr, and SUD passed both Kotak (₹214 Cr) and Canara (₹184 Cr) for monthly #8 — the best rank on record. Canara's YTD has now flipped negative, changing the #9 arithmetic." },
      { tone: "red", title: "③ Group: fifth straight decline", body: "Group premium of ₹67 Cr (−36%) makes it five consecutive down months; monthly NB of ₹328 Cr fell 17% while private industry NB grew 13%." },
      { tone: "green", title: "④ December: the open goal", body: "December's LY base is soft (₹197 Cr) and Canara's momentum is broken. A ₹230+ Cr print restores double-digit growth optics and closes most of the remaining gap to retail #9." },
    ],
  },

  /* ---------- YTD November league table ---------- */
  ytd: {
    period: "YTD November 2026 (Apr–Nov)",
    lic: { name: "LIC of India (ref.)", retail: 23451, retailYoY: 12, group: 142829, groupYoY: 21, nb: 185800, nbYoY: 19 },
    rows: [
      { r: 1,  name: "SBI Life",              retail: 13324, yoy: 8,   gr: 13, group: 8706,  gYoY: 13,  nb: 27447, nYoY: 10 },
      { r: 2,  name: "HDFC Life",             retail: 9146,  yoy: 9,   gr: 12, group: 14128, gYoY: 29,  nb: 26026, nYoY: 19 },
      { r: 3,  name: "Tata AIA Life",         retail: 6085,  yoy: 12,  gr: 9,  group: 1517,  gYoY: 121, nb: 8441,  nYoY: 29 },
      { r: 4,  name: "Axis Max Life",         retail: 5849,  yoy: 11,  gr: 10, group: 1961,  gYoY: 47,  nb: 9287,  nYoY: 15 },
      { r: 5,  name: "ICICI Prudential",      retail: 4854,  yoy: 7,   gr: 16, group: 10167, gYoY: 37,  nb: 16165, nYoY: 23 },
      { r: 6,  name: "Bajaj Life",            retail: 4512,  yoy: 7,   gr: 14, group: 6504,  gYoY: 67,  nb: 11852, nYoY: 39 },
      { r: 7,  name: "Aditya Birla Sun Life", retail: 3099,  yoy: 22,  gr: 4,  group: 6004,  gYoY: 63,  nb: 9805,  nYoY: 52 },
      { r: 8,  name: "Kotak Life",            retail: 1666,  yoy: 7,   gr: 15, group: 4346,  gYoY: 68,  nb: 6722,  nYoY: 40 },
      { r: 9,  name: "Canara HSBC Life",      retail: 1478,  yoy: -16, gr: 24, group: 920,   gYoY: 2,   nb: 2507,  nYoY: -7 },
      { r: 10, name: "SUD Life",              retail: 1360,  yoy: 24,  gr: 3,  group: 1675,  gYoY: -15, nb: 3139,  nYoY: 0, sud: true },
      { r: 11, name: "PNB MetLife",           retail: 1166,  yoy: -14, gr: 23, group: 2080,  gYoY: 57,  nb: 3749,  nYoY: 21 },
      { r: 12, name: "IndiaFirst Life",       retail: 913,   yoy: 1,   gr: 19, group: 1043,  gYoY: 5,   nb: 2123,  nYoY: 5 },
      { r: 13, name: "Shriram Life",          retail: 865,   yoy: 14,  gr: 7,  group: 529,   gYoY: 28,  nb: 1520,  nYoY: 17 },
      { r: 14, name: "IndusInd Nippon Life",  retail: 728,   yoy: 10,  gr: 11, group: 79,    gYoY: -35, nb: 837,   nYoY: 4 },
      { r: 15, name: "Ageas Federal Life",    retail: 602,   yoy: 5,   gr: 18, group: 327,   gYoY: 31,  nb: 999,   nYoY: 12 },
      { r: 16, name: "Generali Central Life", retail: 506,   yoy: 41,  gr: 2,  group: 771,   gYoY: 233, nb: 1414,  nYoY: 118 },
      { r: 17, name: "Bharti Axa Life",       retail: 363,   yoy: -5,  gr: 22, group: 175,   gYoY: 82,  nb: 555,   nYoY: 2 },
      { r: 18, name: "Edelweiss Life",        retail: 302,   yoy: 5,   gr: 17, group: 4,     gYoY: -23, nb: 311,   nYoY: 5 },
      { r: 19, name: "Bandhan Life",          retail: 272,   yoy: 43,  gr: 1,  group: 53,    gYoY: 28,  nb: 326,   nYoY: 41 },
      { r: 20, name: "Pramerica Life",        retail: 234,   yoy: 19,  gr: 6,  group: 844,   gYoY: 24,  nb: 1082,  nYoY: 23 },
      { r: 21, name: "Aviva Life",            retail: 90,    yoy: 14,  gr: 8,  group: 184,   gYoY: 52,  nb: 311,   nYoY: 45 },
      { r: 22, name: "GoDigit Life",          retail: 32,    yoy: -64, gr: 25, group: 1103,  gYoY: 37,  nb: 1137,  nYoY: 27 },
      { r: 23, name: "Acko Life",             retail: 3,     yoy: 21,  gr: 5,  group: 125,   gYoY: 36,  nb: 128,   nYoY: 36 },
      { r: 24, name: "CreditAccess Life",     retail: 0,     yoy: 0,   gr: 20, group: 257,   gYoY: -41, nb: 257,   nYoY: -41 },
    ],
    industry: [
      { name: "Private industry", retail: 57451, yoy: 8, group: 63500,  gYoY: 36, nb: 136140, nYoY: 21 },
      { name: "Overall industry", retail: 80902, yoy: 9, group: 206329, gYoY: 25, nb: 321940, nYoY: 20 },
    ],
    shares: [
      { name: "SUD share — private", retail: "2.37%", retailD: "▲ from 2.08%", group: "2.64%", groupD: "▼ from 4.23%", nb: "2.31%", nbD: "▼ from 2.78%" },
      { name: "SUD share — overall", retail: "1.68%", retailD: "▲ from 1.49%", group: "0.81%", groupD: "", nb: "0.98%", nbD: "▼ from 1.16%" },
    ],
    spine: [
      { who: "SUD Life",         v: 24, sud: true },
      { who: "HDFC Life",        v: 9 },
      { who: "Private industry", v: 8 },
      { who: "SBI Life",         v: 8 },
      { who: "IndiaFirst",       v: 1 },
      { who: "PNB MetLife",      v: -14 },
      { who: "Canara HSBC",      v: -16 },
    ],
    notes: [
      { tone: "gold", title: "① Retail: 3× the market, eight months in", body: "YTD Retail EPI of ₹1,360 Cr grew 24% against a private market growing 8% — #3 on growth, with both faster growers off small bases. Private retail share expanded ~29 bps to 2.37%." },
      { tone: "blue", title: "② The #9 door is open", body: "Canara's November flipped their YTD to −16%, collapsing the gap to #9 from ₹177 Cr to ₹118 Cr — SUD out-printed them by ₹59 Cr in November alone. The cushion over PNB MetLife has doubled to ₹194 Cr." },
      { tone: "red", title: "③ NB line now flat on the year", body: "YTD group of ₹1,675 Cr is −15% against a private group market up 36%; total NB is flat (0%) against a market up 21%. NB share slipped 2.78% → 2.31%." },
      { tone: "green", title: "④ December: the clearest shot of FY 27", body: "Soft LY base (₹197 Cr), broken Canara run-rate. A ₹230+ Cr print restores double-digit optics and brings retail #9 within a quarter's reach — pair it with a stated group position for the year-end review." },
    ],
  },

  /* ---------- Peer Watch: cumulative Retail EPI, ₹ Cr ---------- */
  peers: {
    labels: ["Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],
    series: [
      { name: "Canara HSBC", color: "var(--peer1)", values: [111, 240, 469, 673, 870, 1116, 1294, 1478] },
      { name: "SUD Life",    color: "var(--gold)",  values: [98, 234, 391, 571, 730, 981, 1117, 1360], sud: true },
      { name: "PNB MetLife", color: "var(--peer2)", values: [100, 232, 387, 566, 721, 882, 1020, 1166] },
    ],
    gapToNine: { labels: ["Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"], values: [13, 6, 78, 102, 140, 135, 177, 118] },
    facts: [
      { k: "₹118 Cr", d: "gap to #9 Canara HSBC — down from ₹177 Cr in October" },
      { k: "₹194 Cr", d: "cushion over #11 PNB MetLife — ₹5 Cr in July, doubled since H1" },
      { k: "+24% vs −16%", d: "SUD vs Canara YTD growth — the crossover math now favours SUD" },
      { k: "₹59 Cr", d: "November out-print over Canara (₹243 vs ₹184 Cr)" },
    ],
  },

  /* ---------- Industry Report (Nimeya BusinessTrack digest, ₹ Cr) ---------- */
  industry: {
    source: "Nimeya BusinessTrack, November 2026 (Life Insurance Council / IRDAI data) — reference digest, all figures ₹ Cr",
    headlines: [
      { k: "₹3,21,946 Cr", d: "Industry NBP, 8M FY27 — up 20% YoY", sub: "Private ₹1,36,146 Cr (+21%) · LIC ₹1,85,800 Cr (+19%)" },
      { k: "78%", d: "of NBP growth came from Group business", sub: "Group ₹2,06,329 Cr (+25%) · Retail ₹1,15,617 Cr (+11%)" },
      { k: "₹80,909 Cr", d: "Retail NB APE, 8M FY27 — up 9%", sub: "Private +8% · LIC +12%" },
      { k: "−1%", d: "Industry retail policy count, 8M FY27", sub: "Private +5% · LIC −5% · SUD Life +18%" },
    ],
    novPulse: [
      { k: "−22%", d: "Industry NBP, Nov vs Oct (MoM)", sub: "LIC −36% · Private −2%" },
      { k: "+62%", d: "SUD Life NBP MoM — among the highest in industry", sub: "₹328 Cr vs ₹202 Cr in October" },
      { k: "+78%", d: "SUD Life Individual APE MoM — highest of any insurer", sub: "₹243 Cr; monthly APE share 2.4%, a 12-month high" },
      { k: "+7%", d: "Industry NBP, Nov YoY", sub: "Private +13% · LIC +2%" },
    ],
    nbpTable: {
      title: "YTD New Business Premium — top insurers (₹ Cr, 8M FY27 vs 8M FY26)",
      rows: [
        ["LIC", "1,85,800", "+19%", "57.7%"],
        ["SBI Life", "27,447", "+10%", "8.5%"],
        ["HDFC Life", "26,026", "+19%", "8.1%"],
        ["ICICI Prudential", "16,165", "+23%", "5.0%"],
        ["Bajaj Life", "11,852", "+39%", "3.7%"],
        ["Aditya Birla Sun Life", "9,805", "+52%", "3.0%"],
        ["Axis Max Life", "9,287", "+15%", "2.9%"],
        ["Tata AIA", "8,447", "+29%", "2.6%"],
        ["Kotak Life", "6,722", "+40%", "2.1%"],
        ["PNB MetLife", "3,749", "+21%", "1.2%"],
        ["SUD Life", "3,139", "+0.4%", "1.0%", true],
        ["Canara HSBC Life", "2,507", "−7%", "0.8%"],
      ],
      cols: ["Insurer", "NBP (₹ Cr)", "YoY", "Mkt share"],
    },
    apeTable: {
      title: "YTD New Business APE — SUD vs close peers (₹ Cr, 8M FY27)",
      rows: [
        ["Kotak Life", "2,101", "+16%", "2.0%"],
        ["Canara HSBC Life", "1,571", "−15%", "1.5%"],
        ["SUD Life", "1,528", "+18%", "1.5%", true],
        ["PNB MetLife", "1,374", "−7%", "1.3%"],
        ["IndiaFirst Life", "1,092", "+8%", "1.1%"],
        ["Shriram Life", "918", "+14%", "0.9%"],
      ],
      cols: ["Insurer", "NB APE (₹ Cr)", "YoY", "Mkt share"],
    },
    mix: {
      title: "SUD Life NBP mix by policy type, 8M FY27 (share of ₹3,139 Cr)",
      rows: [
        { name: "Individual Regular Premium", pct: 43 },
        { name: "Group Single Premium", pct: 47 },
        { name: "Group Yearly Renewable", pct: 7 },
        { name: "Individual Single Premium", pct: 4 },
      ],
      note: "Industry mix: 24% Ind RP · 58% Group SP. SUD's 43% Ind RP share of NBP is among the more retail-weighted books in the private set.",
    },
    takeaways: [
      "The industry's 20% NBP growth is group-led (78% of growth); on the retail APE lens the market grew only 9% — SUD's +24% retail EPI is against that slower, cleaner benchmark.",
      "November was a down month industry-wide (NBP −22% MoM, retail APE −5% YoY) — SUD's +62% MoM NBP and +78% MoM individual APE were the sharpest rebounds among insurers of scale.",
      "SUD's retail policy count grew 18% against +5% for private players and −1% for the industry — the growth is volume-led, not ticket-led.",
      "Group single premium drives the industry (58% of NBP); SUD's deliberate group moderation (−15%) is the key divergence from the market's +25%.",
    ],
  },
};

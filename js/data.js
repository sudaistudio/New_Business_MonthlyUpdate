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
      title: "YTD New Business Premium — all insurers (₹ Cr, 8M FY27 vs 8M FY26)",
      rows: [["LIC of India", "1,85,800", "+19%", "57.7%"], ["SBI Life", "27,447", "+10%", "8.5%"], ["HDFC Life", "26,026", "+19%", "8.1%"], ["ICICI Prudential", "16,165", "+23%", "5.0%"], ["Bajaj Life", "11,852", "+39%", "3.7%"], ["Aditya Birla Sun Life", "9,805", "+52%", "3.0%"], ["Axis Max Life", "9,287", "+15%", "2.9%"], ["Tata AIA", "8,447", "+29%", "2.6%"], ["Kotak Life", "6,722", "+40%", "2.1%"], ["PNB MetLife", "3,749", "+21%", "1.2%"], ["SUD Life", "3,139", "+0.4%", "1.0%", true], ["Canara HSBC Life", "2,507", "−7%", "0.8%"], ["IndiaFirst Life", "2,123", "+5%", "0.7%"], ["Shriram Life", "1,520", "+17%", "0.5%"], ["Generali Central Life", "1,414", "+118%", "0.4%"], ["GoDigit Life", "1,137", "+27%", "0.4%"], ["Pramerica Life", "1,082", "+23%", "0.3%"], ["Ageas Federal Life", "999", "+12%", "0.3%"], ["IndusInd Nippon Life", "837", "+4%", "0.3%"], ["Bharti AXA Life", "555", "+2%", "0.2%"], ["Bandhan Life", "326", "+42%", "0.1%"], ["Edelweiss Life", "311", "+5%", "0.10%"], ["Aviva Life", "293", "+36%", "0.09%"], ["CreditAccess Life", "257", "−41%", "0.08%"], ["Acko Life", "147", "+55%", "0.05%"], ["Private Total", "1,36,146", "+21%", "42.3%"], ["Industry Total", "3,21,946", "+20%", "100%"]],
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

/* ===== MoM matrix, NOP & ATS sheets (all premium figures in INR Cr; ATS in INR lakh) ===== */
DATA.ext = {
 "mom": {
  "fy26Labels": [
   "Apr",
   "May",
   "Jun",
   "Jul",
   "Aug",
   "Sep",
   "Oct",
   "Nov",
   "Dec",
   "Jan",
   "Feb",
   "Mar"
  ],
  "fy27Labels": [
   "Apr",
   "May",
   "Jun",
   "Jul",
   "Aug",
   "Sep",
   "Oct",
   "Nov"
  ],
  "retail": {
   "rows": [
    {
     "name": "LIC of India",
     "cat": "Public",
     "fy26": [
      1844,
      2257,
      2817,
      3002,
      2675,
      2856,
      2755,
      2723,
      3673,
      3547,
      3061,
      5979
     ],
     "fy27": [
      2197,
      2607,
      3410,
      3289,
      3017,
      3278,
      2886,
      2767
     ],
     "sud": false
    },
    {
     "name": "SBI Life",
     "cat": "Private - Top 3",
     "fy26": [
      839,
      1182,
      1446,
      1800,
      1528,
      1878,
      1696,
      2026,
      4290,
      2009,
      1372,
      1831
     ],
     "fy27": [
      993,
      1273,
      1703,
      2052,
      1861,
      1835,
      1681,
      1927
     ],
     "sud": false
    },
    {
     "name": "HDFC Life",
     "cat": "Private - Top 3",
     "fy26": [
      632,
      925,
      1161,
      1335,
      1102,
      1241,
      920,
      1067,
      1439,
      1260,
      1345,
      1963
     ],
     "fy27": [
      786,
      981,
      1156,
      1247,
      1293,
      1532,
      1067,
      1084
     ],
     "sud": false
    },
    {
     "name": "ICICI Prudential",
     "cat": "Private - Top 3",
     "fy26": [
      338,
      465,
      553,
      654,
      592,
      682,
      601,
      650,
      793,
      784,
      787,
      1307
     ],
     "fy27": [
      421,
      494,
      623,
      714,
      658,
      691,
      599,
      653
     ],
     "sud": false
    },
    {
     "name": "Axis Max Life",
     "cat": "Non Banca - 1st Gen",
     "fy26": [
      351,
      519,
      683,
      706,
      744,
      888,
      636,
      752,
      1117,
      886,
      924,
      1678
     ],
     "fy27": [
      425,
      600,
      785,
      816,
      821,
      922,
      711,
      770
     ],
     "sud": false
    },
    {
     "name": "Tata AIA Life",
     "cat": "Non Banca - 1st Gen",
     "fy26": [
      384,
      563,
      788,
      804,
      698,
      922,
      617,
      667,
      1185,
      849,
      884,
      1656
     ],
     "fy27": [
      488,
      622,
      877,
      807,
      829,
      1045,
      706,
      711
     ],
     "sud": false
    },
    {
     "name": "Bajaj Life",
     "cat": "Non Banca - 1st Gen",
     "fy26": [
      325,
      420,
      509,
      588,
      560,
      701,
      523,
      571,
      764,
      643,
      705,
      1204
     ],
     "fy27": [
      355,
      498,
      620,
      678,
      613,
      651,
      521,
      576
     ],
     "sud": false
    },
    {
     "name": "Aditya Birla Sun Life",
     "cat": "Non Banca - 1st Gen",
     "fy26": [
      147,
      287,
      360,
      346,
      308,
      432,
      281,
      381,
      534,
      414,
      423,
      813
     ],
     "fy27": [
      190,
      332,
      430,
      435,
      407,
      549,
      358,
      399
     ],
     "sud": false
    },
    {
     "name": "Kotak Life",
     "cat": "Banca - 1st Gen",
     "fy26": [
      83,
      119,
      196,
      227,
      194,
      291,
      209,
      232,
      374,
      298,
      372,
      729
     ],
     "fy27": [
      100,
      145,
      219,
      243,
      235,
      297,
      215,
      214
     ],
     "sud": false
    },
    {
     "name": "PNB MetLife",
     "cat": "Banca - 1st Gen",
     "fy26": [
      115,
      125,
      162,
      216,
      199,
      207,
      159,
      169,
      251,
      214,
      203,
      353
     ],
     "fy27": [
      100,
      132,
      155,
      179,
      155,
      162,
      138,
      146
     ],
     "sud": false
    },
    {
     "name": "IndusInd Nippon Life",
     "cat": "Non Banca - 1st Gen",
     "fy26": [
      82,
      53,
      85,
      83,
      78,
      110,
      81,
      91,
      146,
      120,
      104,
      171
     ],
     "fy27": [
      121,
      66,
      85,
      88,
      88,
      112,
      81,
      87
     ],
     "sud": false
    },
    {
     "name": "Canara HSBC Life",
     "cat": "Banca - 2nd Gen",
     "fy26": [
      101,
      117,
      180,
      168,
      185,
      224,
      175,
      617,
      147,
      174,
      213,
      292
     ],
     "fy27": [
      111,
      129,
      229,
      204,
      196,
      247,
      178,
      184
     ],
     "sud": false
    },
    {
     "name": "IndiaFirst Life",
     "cat": "Banca - 2nd Gen",
     "fy26": [
      61,
      83,
      100,
      137,
      150,
      140,
      105,
      130,
      171,
      216,
      156,
      175
     ],
     "fy27": [
      64,
      84,
      104,
      114,
      117,
      165,
      108,
      157
     ],
     "sud": false
    },
    {
     "name": "SUD Life",
     "cat": "Banca - 2nd Gen",
     "fy26": [
      50,
      74,
      105,
      122,
      99,
      233,
      135,
      282,
      197,
      168,
      261,
      230
     ],
     "fy27": [
      98,
      136,
      157,
      181,
      159,
      250,
      136,
      243
     ],
     "sud": true
    },
    {
     "name": "Bharti Axa Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      20,
      32,
      43,
      46,
      48,
      77,
      47,
      67,
      120,
      66,
      76,
      202
     ],
     "fy27": [
      29,
      29,
      52,
      52,
      50,
      67,
      43,
      42
     ],
     "sud": false
    },
    {
     "name": "Shriram Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      40,
      69,
      107,
      99,
      107,
      122,
      102,
      112,
      173,
      134,
      116,
      294
     ],
     "fy27": [
      63,
      85,
      132,
      110,
      117,
      146,
      111,
      102
     ],
     "sud": false
    },
    {
     "name": "Edelweiss Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      14,
      25,
      39,
      41,
      45,
      44,
      34,
      45,
      80,
      51,
      50,
      137
     ],
     "fy27": [
      11,
      27,
      35,
      41,
      43,
      70,
      37,
      37
     ],
     "sud": false
    },
    {
     "name": "Generali Central Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      13,
      19,
      35,
      40,
      70,
      70,
      55,
      58,
      106,
      78,
      74,
      213
     ],
     "fy27": [
      29,
      52,
      71,
      75,
      72,
      80,
      56,
      71
     ],
     "sud": false
    },
    {
     "name": "Ageas Federal Life",
     "cat": "Banca - 2nd Gen",
     "fy26": [
      23,
      47,
      85,
      112,
      79,
      85,
      64,
      78,
      95,
      76,
      76,
      163
     ],
     "fy27": [
      20,
      70,
      106,
      118,
      86,
      90,
      56,
      57
     ],
     "sud": false
    },
    {
     "name": "Aviva Life",
     "cat": "Non Banca - 1st Gen",
     "fy26": [
      7,
      7,
      10,
      12,
      11,
      12,
      9,
      10,
      17,
      16,
      13,
      22
     ],
     "fy27": [
      11,
      10,
      12,
      12,
      13,
      11,
      12,
      10
     ],
     "sud": false
    },
    {
     "name": "Pramerica Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      18,
      23,
      27,
      28,
      28,
      26,
      24,
      23,
      29,
      28,
      24,
      44
     ],
     "fy27": [
      20,
      25,
      27,
      30,
      31,
      40,
      28,
      33
     ],
     "sud": false
    },
    {
     "name": "Bandhan Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      10,
      18,
      23,
      25,
      25,
      36,
      23,
      30,
      42,
      37,
      66,
      78
     ],
     "fy27": [
      15,
      25,
      36,
      37,
      38,
      73,
      20,
      28
     ],
     "sud": false
    },
    {
     "name": "GoDigit Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      5,
      9,
      11,
      10,
      10,
      11,
      16,
      16,
      16,
      14,
      13,
      14
     ],
     "fy27": [
      5,
      5,
      5,
      4,
      3,
      4,
      4,
      3
     ],
     "sud": false
    },
    {
     "name": "Acko Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "fy27": [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "sud": false
    },
    {
     "name": "CreditAccess Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "fy27": [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "sud": false
    }
   ],
   "totals": [
    {
     "name": "Overall Industry",
     "fy26": [
      5503,
      7439,
      9525,
      10602,
      9536,
      11289,
      9267,
      10795,
      15759,
      12085,
      11318,
      19550
     ],
     "fy27": [
      6652,
      8425,
      11031,
      11524,
      10900,
      12318,
      9753,
      10299
     ]
    },
    {
     "name": "Private Industry",
     "fy26": [
      3659,
      5181,
      6708,
      7600,
      6862,
      8433,
      6512,
      8071,
      12086,
      8537,
      8257,
      13571
     ],
     "fy27": [
      4454,
      5817,
      7621,
      8235,
      7883,
      9040,
      6867,
      7533
     ]
    }
   ]
  },
  "group": {
   "rows": [
    {
     "name": "LIC of India",
     "cat": "Public",
     "fy26": [
      10450,
      14375,
      22082,
      16572,
      11228,
      17879,
      14471,
      10823,
      14731,
      14240,
      13646,
      32415
     ],
     "fy27": [
      14999,
      14458,
      21772,
      21537,
      17488,
      21431,
      20143,
      11001
     ],
     "sud": false
    },
    {
     "name": "SBI Life",
     "cat": "Private - Top 3",
     "fy26": [
      457,
      1283,
      588,
      1256,
      1193,
      1397,
      882,
      654,
      1071,
      775,
      843,
      2370
     ],
     "fy27": [
      1575,
      862,
      858,
      1004,
      806,
      1423,
      1196,
      982
     ],
     "sud": false
    },
    {
     "name": "HDFC Life",
     "cat": "Private - Top 3",
     "fy26": [
      1087,
      1807,
      1005,
      1334,
      1657,
      1343,
      1638,
      1115,
      1285,
      1325,
      1384,
      3099
     ],
     "fy27": [
      1536,
      1306,
      1821,
      1892,
      1899,
      2050,
      1945,
      1680
     ],
     "sud": false
    },
    {
     "name": "ICICI Prudential",
     "cat": "Private - Top 3",
     "fy26": [
      545,
      770,
      876,
      1094,
      1050,
      916,
      1035,
      1115,
      988,
      1047,
      1196,
      4085
     ],
     "fy27": [
      765,
      997,
      1205,
      1425,
      1111,
      1843,
      1710,
      1110
     ],
     "sud": false
    },
    {
     "name": "Axis Max Life",
     "cat": "Non Banca - 1st Gen",
     "fy26": [
      104,
      160,
      167,
      148,
      211,
      170,
      180,
      191,
      190,
      153,
      188,
      262
     ],
     "fy27": [
      134,
      194,
      302,
      221,
      212,
      232,
      268,
      397
     ],
     "sud": false
    },
    {
     "name": "Tata AIA Life",
     "cat": "Non Banca - 1st Gen",
     "fy26": [
      69,
      60,
      90,
      82,
      73,
      151,
      69,
      91,
      101,
      130,
      262,
      304
     ],
     "fy27": [
      85,
      196,
      168,
      120,
      148,
      448,
      253,
      99
     ],
     "sud": false
    },
    {
     "name": "Bajaj Life",
     "cat": "Non Banca - 1st Gen",
     "fy26": [
      353,
      270,
      297,
      500,
      866,
      615,
      550,
      437,
      418,
      452,
      484,
      979
     ],
     "fy27": [
      520,
      652,
      764,
      585,
      1228,
      1072,
      745,
      938
     ],
     "sud": false
    },
    {
     "name": "Aditya Birla Sun Life",
     "cat": "Non Banca - 1st Gen",
     "fy26": [
      129,
      254,
      353,
      306,
      226,
      955,
      808,
      645,
      673,
      531,
      214,
      2220
     ],
     "fy27": [
      324,
      221,
      737,
      1337,
      802,
      810,
      915,
      858
     ],
     "sud": false
    },
    {
     "name": "Kotak Life",
     "cat": "Banca - 1st Gen",
     "fy26": [
      248,
      282,
      288,
      341,
      352,
      390,
      339,
      347,
      527,
      505,
      493,
      1503
     ],
     "fy27": [
      420,
      388,
      550,
      483,
      394,
      763,
      525,
      823
     ],
     "sud": false
    },
    {
     "name": "PNB MetLife",
     "cat": "Banca - 1st Gen",
     "fy26": [
      77,
      99,
      104,
      194,
      213,
      200,
      315,
      119,
      148,
      604,
      100,
      192
     ],
     "fy27": [
      133,
      219,
      105,
      299,
      499,
      223,
      397,
      204
     ],
     "sud": false
    },
    {
     "name": "IndusInd Nippon Life",
     "cat": "Non Banca - 1st Gen",
     "fy26": [
      1,
      9,
      8,
      5,
      3,
      86,
      2,
      7,
      11,
      17,
      15,
      69
     ],
     "fy27": [
      1,
      17,
      20,
      6,
      6,
      22,
      3,
      3
     ],
     "sud": false
    },
    {
     "name": "Canara HSBC Life",
     "cat": "Banca - 2nd Gen",
     "fy26": [
      23,
      33,
      368,
      64,
      74,
      150,
      135,
      58,
      70,
      56,
      63,
      80
     ],
     "fy27": [
      36,
      77,
      424,
      72,
      69,
      104,
      70,
      69
     ],
     "sud": false
    },
    {
     "name": "IndiaFirst Life",
     "cat": "Banca - 2nd Gen",
     "fy26": [
      38,
      52,
      477,
      121,
      71,
      99,
      77,
      60,
      154,
      64,
      136,
      266
     ],
     "fy27": [
      35,
      50,
      131,
      269,
      135,
      232,
      115,
      76
     ],
     "sud": false
    },
    {
     "name": "SUD Life",
     "cat": "Banca - 2nd Gen",
     "fy26": [
      65,
      85,
      371,
      754,
      193,
      111,
      295,
      105,
      398,
      507,
      105,
      82
     ],
     "fy27": [
      35,
      99,
      1020,
      265,
      69,
      65,
      56,
      67
     ],
     "sud": true
    },
    {
     "name": "Bharti Axa Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      18,
      12,
      5,
      3,
      7,
      28,
      17,
      6,
      11,
      12,
      5,
      7
     ],
     "fy27": [
      33,
      22,
      19,
      10,
      18,
      38,
      15,
      22
     ],
     "sud": false
    },
    {
     "name": "Shriram Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      50,
      61,
      39,
      50,
      52,
      43,
      54,
      64,
      47,
      59,
      53,
      187
     ],
     "fy27": [
      87,
      55,
      56,
      64,
      57,
      60,
      74,
      75
     ],
     "sud": false
    },
    {
     "name": "Edelweiss Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      0,
      0,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      0,
      1,
      11
     ],
     "fy27": [
      0,
      0,
      0,
      1,
      0,
      3,
      0,
      0
     ],
     "sud": false
    },
    {
     "name": "Generali Central Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      67,
      6,
      32,
      7,
      6,
      14,
      17,
      83,
      23,
      11,
      115,
      138
     ],
     "fy27": [
      6,
      5,
      208,
      53,
      4,
      223,
      223,
      49
     ],
     "sud": false
    },
    {
     "name": "Ageas Federal Life",
     "cat": "Banca - 2nd Gen",
     "fy26": [
      16,
      24,
      28,
      35,
      36,
      37,
      36,
      37,
      83,
      37,
      47,
      89
     ],
     "fy27": [
      27,
      33,
      42,
      49,
      50,
      47,
      39,
      40
     ],
     "sud": false
    },
    {
     "name": "Aviva Life",
     "cat": "Non Banca - 1st Gen",
     "fy26": [
      17,
      11,
      19,
      17,
      18,
      11,
      17,
      10,
      12,
      9,
      9,
      31
     ],
     "fy27": [
      17,
      16,
      44,
      19,
      31,
      21,
      18,
      19
     ],
     "sud": false
    },
    {
     "name": "Pramerica Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      101,
      77,
      83,
      85,
      86,
      85,
      84,
      79,
      97,
      127,
      104,
      133
     ],
     "fy27": [
      139,
      102,
      116,
      100,
      79,
      104,
      129,
      74
     ],
     "sud": false
    },
    {
     "name": "Bandhan Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      5,
      5,
      5,
      6,
      5,
      7,
      4,
      6,
      7,
      6,
      9,
      10
     ],
     "fy27": [
      6,
      7,
      5,
      8,
      7,
      7,
      6,
      6
     ],
     "sud": false
    },
    {
     "name": "GoDigit Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      103,
      89,
      82,
      148,
      90,
      106,
      104,
      84,
      103,
      118,
      121,
      177
     ],
     "fy27": [
      138,
      127,
      151,
      147,
      159,
      122,
      164,
      95
     ],
     "sud": false
    },
    {
     "name": "Acko Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      5,
      7,
      10,
      9,
      8,
      17,
      19,
      17,
      19,
      23,
      21,
      26
     ],
     "fy27": [
      19,
      19,
      0,
      18,
      19,
      16,
      18,
      17
     ],
     "sud": false
    },
    {
     "name": "CreditAccess Life",
     "cat": "Non Banca - 2nd Gen",
     "fy26": [
      11,
      21,
      21,
      269,
      23,
      38,
      27,
      29,
      34,
      44,
      40,
      67
     ],
     "fy27": [
      23,
      31,
      36,
      10,
      46,
      38,
      39,
      35
     ],
     "sud": false
    }
   ],
   "totals": [
    {
     "name": "Overall Industry",
     "fy26": [
      14041,
      19852,
      27397,
      23400,
      17740,
      24854,
      21174,
      16180,
      21201,
      20854,
      19656,
      48801
     ],
     "fy27": [
      21092,
      20152,
      30552,
      29992,
      25336,
      31397,
      29068,
      18740
     ]
    },
    {
     "name": "Private Industry",
     "fy26": [
      3591,
      5477,
      5315,
      6828,
      6512,
      6975,
      6704,
      5357,
      6470,
      6614,
      6010,
      16386
     ],
     "fy27": [
      6093,
      5694,
      8780,
      8456,
      7848,
      9965,
      8924,
      7740
     ]
    }
   ]
  }
 },
 "nop": {
  "facts": [
   {
    "k": "1,37,758",
    "d": "SUD retail policies, 8M FY27 — up 18% YoY",
    "sub": "LY: 1,16,901 · growth is volume-led"
   },
   {
    "k": "+18% vs +5%",
    "d": "SUD vs private players on policy growth",
    "sub": "Industry −1% · LIC −5%"
   },
   {
    "k": "2.3%",
    "d": "SUD share of private policy count",
    "sub": "vs 2.37% share of private retail EPI — scale and value in step"
   },
   {
    "k": "22,840",
    "d": "best policy month of FY 27 (September)",
    "sub": "November: 21,910 — second best"
   }
  ],
  "labels": [
   "Apr",
   "May",
   "Jun",
   "Jul",
   "Aug",
   "Sep",
   "Oct",
   "Nov"
  ],
  "sudMonthly": [
   10134,
   14441,
   17373,
   19216,
   17138,
   22840,
   14706,
   21910
  ],
  "league": {
   "cols": [
    "Insurer",
    "Policies 8M FY27",
    "YoY",
    "Mkt share"
   ],
   "rows": [
    [
     "LIC of India",
     "94,36,121",
     "-5",
     "61.1%"
    ],
    [
     "SBI Life",
     "13,12,580",
     "-1",
     "8.5%"
    ],
    [
     "HDFC Life",
     "8,10,053",
     "6",
     "5.2%"
    ],
    [
     "Tata AIA Life",
     "7,29,402",
     "7",
     "4.7%"
    ],
    [
     "Axis Max Life",
     "5,68,767",
     "4",
     "3.7%"
    ],
    [
     "Bajaj Life",
     "4,55,205",
     "6",
     "2.9%"
    ],
    [
     "ICICI Prudential",
     "4,30,060",
     "5",
     "2.8%"
    ],
    [
     "Shriram Life",
     "4,01,244",
     "43",
     "2.6%"
    ],
    [
     "Aditya Birla Sun Life",
     "2,54,033",
     "20",
     "1.6%"
    ],
    [
     "PNB MetLife",
     "1,65,873",
     "3",
     "1.1%"
    ],
    [
     "Kotak Life",
     "1,58,194",
     "-20",
     "1.0%"
    ],
    [
     "SUD Life",
     "1,37,758",
     "18",
     "0.9%",
     true
    ],
    [
     "IndiaFirst Life",
     "1,36,930",
     "22",
     "0.9%"
    ],
    [
     "Canara HSBC Life",
     "1,25,724",
     "-10",
     "0.8%"
    ],
    [
     "IndusInd Nippon Life",
     "61,880",
     "-28",
     "0.4%"
    ],
    [
     "Generali Central Life",
     "59,343",
     "42",
     "0.4%"
    ],
    [
     "Pramerica Life",
     "44,276",
     "26",
     "0.3%"
    ],
    [
     "Bharti AXA Life",
     "39,230",
     "10",
     "0.3%"
    ],
    [
     "Ageas Federal Life",
     "37,245",
     "-12",
     "0.2%"
    ],
    [
     "Edelweiss Life",
     "31,096",
     "-9",
     "0.2%"
    ],
    [
     "Bandhan Life",
     "26,198",
     "3",
     "0.2%"
    ],
    [
     "Aviva Life",
     "15,789",
     "44",
     "0.1%"
    ],
    [
     "GoDigit Life",
     "11,099",
     "-44",
     "0.07%"
    ],
    [
     "Acko Life",
     "1,723",
     "45",
     "0.01%"
    ]
   ],
   "totals": [
    [
     "Private players",
     "60,13,702",
     "5",
     "38.9%"
    ],
    [
     "Industry",
     "1,54,49,823",
     "-1",
     "100%"
    ]
   ]
  }
 },
 "ats": {
  "facts": [
   {
    "k": "₹1.06 L",
    "d": "SUD average ticket size, 8M FY27 — up 8% YoY",
    "sub": "LY ₹0.98 L · Individual NBP ÷ policy count"
   },
   {
    "k": "₹1.21 L",
    "d": "private-industry ATS",
    "sub": "SUD at 88% of private average; industry ₹0.75 L"
   },
   {
    "k": "₹1.19 L",
    "d": "SUD's best ATS months — September & November",
    "sub": "festive mix richer, not just bigger"
   },
   {
    "k": "+18% & +8%",
    "d": "SUD grew volume AND ticket together",
    "sub": "most peers traded one for the other"
   }
  ],
  "labels": [
   "Apr",
   "May",
   "Jun",
   "Jul",
   "Aug",
   "Sep",
   "Oct",
   "Nov"
  ],
  "sudMonthly": [
   1.02,
   1.02,
   0.94,
   1.03,
   1.02,
   1.19,
   0.99,
   1.19
  ],
  "league": {
   "cols": [
    "Insurer",
    "ATS FY27 (₹ L)",
    "ATS FY26 (₹ L)",
    "YoY"
   ],
   "rows": [
    [
     "Ageas Federal Life",
     "1.80",
     "1.51",
     19,
     false
    ],
    [
     "Kotak Life",
     "1.50",
     "1.12",
     34,
     false
    ],
    [
     "Aditya Birla Sun Life",
     "1.50",
     "1.32",
     13,
     false
    ],
    [
     "HDFC Life",
     "1.47",
     "1.43",
     3,
     false
    ],
    [
     "SBI Life",
     "1.43",
     "1.31",
     9,
     false
    ],
    [
     "ICICI Prudential",
     "1.39",
     "1.41",
     -1,
     false
    ],
    [
     "Axis Max Life",
     "1.29",
     "1.23",
     4,
     false
    ],
    [
     "Canara HSBC Life",
     "1.26",
     "1.29",
     -2,
     false
    ],
    [
     "IndusInd Nippon Life",
     "1.22",
     "0.79",
     55,
     false
    ],
    [
     "Bajaj Life",
     "1.17",
     "1.09",
     8,
     false
    ],
    [
     "Generali Central Life",
     "1.08",
     "1.00",
     8,
     false
    ],
    [
     "SUD Life",
     "1.06",
     "0.98",
     8,
     true
    ],
    [
     "Bandhan Life",
     "1.04",
     "0.74",
     40,
     false
    ],
    [
     "PNB MetLife",
     "1.01",
     "1.11",
     -9,
     false
    ],
    [
     "Edelweiss Life",
     "0.99",
     "0.86",
     15,
     false
    ],
    [
     "Bharti AXA Life",
     "0.97",
     "1.27",
     -24,
     false
    ],
    [
     "Tata AIA Life",
     "0.95",
     "0.86",
     11,
     false
    ],
    [
     "Aviva Life",
     "0.80",
     "0.86",
     -6,
     false
    ],
    [
     "IndiaFirst Life",
     "0.79",
     "0.92",
     -14,
     false
    ],
    [
     "Pramerica Life",
     "0.54",
     "0.57",
     -6,
     false
    ],
    [
     "GoDigit Life",
     "0.31",
     "0.45",
     -32,
     false
    ],
    [
     "Shriram Life",
     "0.25",
     "0.31",
     -21,
     false
    ],
    [
     "Acko Life",
     "0.17",
     "0.17",
     4,
     false
    ]
   ],
   "totals": [
    [
     "Private players",
     "1.21",
     "1.15",
     5
    ],
    [
     "LIC of India",
     "0.46",
     "0.39",
     18
    ],
    [
     "Industry",
     "0.75",
     "0.67",
     12
    ]
   ]
  }
 },
 "agency": {
  "rows": [
   {
    "name": "SBI Life",
    "fy25": 5848,
    "fy26": [
     285,
     360,
     440,
     640,
     450,
     645,
     560,
     480,
     930,
     590,
     510,
     850
    ],
    "fy27": [
     360,
     390,
     550,
     720,
     570,
     587,
     490,
     620
    ],
    "sud": false
   },
   {
    "name": "HDFC Life",
    "fy25": 2384,
    "fy26": [
     118,
     141,
     175,
     263,
     198,
     228,
     162,
     156,
     285,
     210,
     291,
     462
    ],
    "fy27": [
     156,
     160,
     221,
     280,
     216,
     274,
     228,
     232
    ],
    "sud": false
   },
   {
    "name": "Tata AIA Life",
    "fy25": 2766,
    "fy26": [
     112,
     156,
     248,
     263,
     207,
     362,
     193,
     204,
     515,
     256,
     248,
     650
    ],
    "fy27": [
     158,
     172,
     310,
     260,
     288,
     413,
     248,
     238
    ],
    "sud": false
   },
   {
    "name": "Axis Max Life",
    "fy25": 1762,
    "fy26": [
     76,
     107,
     145,
     154,
     172,
     204,
     136,
     152,
     323,
     160,
     142,
     365
    ],
    "fy27": [
     58,
     115,
     155,
     152,
     164,
     197,
     149,
     161
    ],
    "sud": false
   },
   {
    "name": "ICICI Prudential",
    "fy25": 2881,
    "fy26": [
     105,
     139,
     169,
     203,
     196,
     222,
     219,
     211,
     302,
     233,
     238,
     413
    ],
    "fy27": [
     137,
     143,
     187,
     215,
     215,
     222,
     204,
     233
    ],
    "sud": false
   },
   {
    "name": "Bajaj Life",
    "fy25": 2547,
    "fy26": [
     148,
     151,
     168,
     215,
     192,
     231,
     174,
     171,
     246,
     184,
     206,
     374
    ],
    "fy27": [
     149,
     195,
     223,
     239,
     201,
     204,
     180,
     200
    ],
    "sud": false
   },
   {
    "name": "Aditya Birla Sun Life",
    "fy25": 1208,
    "fy26": [
     31,
     70,
     96,
     81,
     66,
     110,
     75,
     70,
     148,
     101,
     92,
     279
    ],
    "fy27": [
     36,
     61,
     89,
     81,
     73,
     113,
     76,
     72
    ],
    "sud": false
   },
   {
    "name": "Kotak Life",
    "fy25": 1255,
    "fy26": [
     52,
     62,
     98,
     102,
     94,
     145,
     101,
     93,
     183,
     118,
     112,
     319
    ],
    "fy27": [
     51,
     66,
     105,
     110,
     101,
     150,
     95,
     89
    ],
    "sud": false
   },
   {
    "name": "PNB MetLife",
    "fy25": 599,
    "fy26": [
     27,
     25,
     36,
     61,
     57,
     53,
     38,
     41,
     72,
     52,
     42,
     96
    ],
    "fy27": [
     16,
     27,
     38,
     39,
     36,
     41,
     31,
     44
    ],
    "sud": false
   },
   {
    "name": "Canara HSBC Life",
    "fy25": 0,
    "fy26": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     2,
     2,
     8
    ],
    "fy27": [
     2,
     5,
     10,
     11,
     8,
     6,
     6,
     6
    ],
    "sud": false
   },
   {
    "name": "SUD Life",
    "fy25": 37,
    "fy26": [
     1,
     2,
     2,
     4,
     6,
     10,
     11,
     10,
     15,
     12,
     15,
     25
    ],
    "fy27": [
     10,
     8,
     6,
     6,
     3,
     11,
     6,
     5
    ],
    "sud": true
   },
   {
    "name": "IndiaFirst Life",
    "fy25": 105,
    "fy26": [
     12,
     13,
     18,
     16,
     18,
     27,
     19,
     10,
     21,
     13,
     17,
     30
    ],
    "fy27": [
     16,
     13,
     16,
     16,
     18,
     24,
     15,
     20
    ],
    "sud": false
   },
   {
    "name": "IndusInd Nippon Life",
    "fy25": 536,
    "fy26": [
     43,
     26,
     45,
     43,
     42,
     61,
     46,
     47,
     86,
     66,
     53,
     84
    ],
    "fy27": [
     66,
     38,
     51,
     54,
     52,
     67,
     48,
     51
    ],
    "sud": false
   },
   {
    "name": "Ageas Federal Life",
    "fy25": 0,
    "fy26": [
     0,
     0,
     8,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "fy27": [
     0,
     0,
     7,
     8,
     4,
     4,
     4,
     3
    ],
    "sud": false
   },
   {
    "name": "Bharti Axa Life",
    "fy25": 250,
    "fy26": [
     8,
     16,
     20,
     20,
     21,
     40,
     24,
     34,
     71,
     31,
     28,
     85
    ],
    "fy27": [
     5,
     10,
     18,
     16,
     19,
     26,
     13,
     13
    ],
    "sud": false
   },
   {
    "name": "Edelweiss Life",
    "fy25": 184,
    "fy26": [
     3,
     5,
     9,
     8,
     13,
     11,
     9,
     11,
     30,
     15,
     10,
     47
    ],
    "fy27": [
     4,
     5,
     7,
     11,
     11,
     15,
     7,
     8
    ],
    "sud": false
   },
   {
    "name": "Generali Central Life",
    "fy25": 200,
    "fy26": [
     4,
     7,
     15,
     21,
     16,
     23,
     17,
     18,
     41,
     22,
     20,
     49
    ],
    "fy27": [
     10,
     16,
     18,
     20,
     16,
     26,
     14,
     25
    ],
    "sud": false
   }
  ],
  "labels27": [
   "Apr",
   "May",
   "Jun",
   "Jul",
   "Aug",
   "Sep",
   "Oct",
   "Nov"
  ],
  "labels26": [
   "Apr",
   "May",
   "Jun",
   "Jul",
   "Aug",
   "Sep",
   "Oct",
   "Nov",
   "Dec",
   "Jan",
   "Feb",
   "Mar"
  ],
  "facts": [
   {
    "k": "₹55 Cr",
    "d": "SUD agency EPI, YTD FY27 — up 20% YoY",
    "sub": "LY same period ₹46 Cr"
   },
   {
    "k": "3.1×",
    "d": "FY26 full year (₹113 Cr) over FY25 (₹37 Cr)",
    "sub": "the base is building, from almost nothing"
   },
   {
    "k": "10 → 5",
    "d": "FY27 monthly run-rate has faded",
    "sub": "Aug low ₹3 Cr · Sep festive lift only ₹11 Cr"
   },
   {
    "k": "2.5× / 7.8×",
    "d": "IndiaFirst (₹138 Cr) and IndusInd (₹427 Cr) YTD scale gap",
    "sub": "agency stays the FY 28-29 lever — track recruitment & activation, not rank"
   }
  ]
 }
};

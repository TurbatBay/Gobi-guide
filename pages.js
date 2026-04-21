/* Page builders — renders HTML for every page in the booklet */

function t(obj, lang) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[lang] ?? obj.en ?? obj.mn ?? "";
}

function el(tag, attrs = {}, children = []) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") e.className = v;
    else if (k === "dataset") Object.assign(e.dataset, v);
    else if (k === "html") e.innerHTML = v;
    else if (v !== undefined && v !== null) e.setAttribute(k, v);
  }
  if (!Array.isArray(children)) children = [children];
  for (const c of children) {
    if (c == null || c === false) continue;
    if (typeof c === "string") e.appendChild(document.createTextNode(c));
    else e.appendChild(c);
  }
  return e;
}

// Bilingual text node — uses data attrs that CSS / JS swap
function bi(obj, tag = "span", cls = "") {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (typeof obj === "string") {
    node.textContent = obj;
  } else {
    node.setAttribute("data-mn", obj.mn || "");
    node.setAttribute("data-en", obj.en || "");
    node.textContent = obj.mn || obj.en || "";
  }
  return node;
}

function runner(left, right) {
  return `
    <div class="runner top">
      <span>${left}</span>
      <span>${right}</span>
    </div>
  `;
}
function footer(folio, label) {
  return `
    <div class="runner bot">
      <span>${label}</span>
      <span class="folio">${folio}</span>
    </div>
  `;
}

// —————————————————————————————— Cover (p.1)
function pageCover(c) {
  return `
    <section class="page cover" data-bleed="true">
      <div class="cover-scene">
        <div class="cover-sky"></div>
        <div class="cover-sun"></div>
        <div class="cover-dunes">
          <div class="dune dune-a"></div>
          <div class="dune dune-b"></div>
          <div class="dune dune-c"></div>
        </div>
        <div class="cover-grain"></div>
      </div>
      <div class="cover-content">
        <div class="cover-top">
          <div class="cover-title-block">
            <div class="eyebrow" data-mn="${c.eyebrow.mn}" data-en="${c.eyebrow.en}">${c.eyebrow.mn}</div>
            <div class="cover-mongolian" data-mn="${c.title_mn}" data-en="${c.title_en}">${c.title_mn}</div>
          </div>
          <div class="cover-meta" data-mn="${c.route.mn}" data-en="${c.route.en}">${c.route.mn}</div>
        </div>
        <div class="cover-foot">
          <div class="cover-english" data-mn="${c.subtitle.mn}" data-en="${c.subtitle.en}">${c.subtitle.mn}</div>
          <div class="cover-edition" data-mn="${c.edition.mn}" data-en="${c.edition.en}">${c.edition.mn}</div>
        </div>
      </div>
    </section>
  `;
}

// —————————————————————————————— Welcome + TOC (p.2-3 combined as single page)
function pageWelcome(w) {
  const tocRows = w.toc.map(row => `
    <div class="toc-row">
      <span class="toc-num">${row.num}</span>
      <span class="toc-title" data-mn="${row.mn}" data-en="${row.en}">${row.mn}</span>
      <span class="toc-page">${row.page}</span>
    </div>
  `).join("");

  return `
    <section class="page">
      ${runner(
        `<span data-mn="Өмнөговь" data-en="South Gobi">Өмнөговь</span>`,
        `<span data-mn="Нээлт" data-en="Welcome">Нээлт</span>`
      )}
      <div class="welcome-grid">
        <div>
          <div class="eyebrow" data-mn="Эхлэл" data-en="Foreword">Эхлэл</div>
          <h1 class="welcome-title" data-mn="${w.title.mn}" data-en="${w.title.en}">${w.title.mn}</h1>
          <p class="welcome-lede" data-mn="${w.lede.mn}" data-en="${w.lede.en}">${w.lede.mn}</p>
          <div class="welcome-body" style="margin-top:26px;">
            <p data-mn="${w.para.mn}" data-en="${w.para.en}">${w.para.mn}</p>
            <p data-mn="${w.para2.mn}" data-en="${w.para2.en}">${w.para2.mn}</p>
          </div>
        </div>
        <div>
          <div class="eyebrow" data-mn="${w.toc_label.mn}" data-en="${w.toc_label.en}">${w.toc_label.mn}</div>
          <div class="toc" style="margin-top:18px;">${tocRows}</div>
        </div>
      </div>
      ${footer(`02`, `<span data-mn="Нээлт ба агуулга" data-en="Welcome & Contents">Нээлт ба агуулга</span>`)}
    </section>
  `;
}

// —————————————————————————————— At a glance
function pageGlance(g) {
  const stats = g.stats.map(s => `
    <div class="bigstat">
      <div class="bigstat-val">${s.val}</div>
      <div class="bigstat-lbl" data-mn="${s.lbl.mn}" data-en="${s.lbl.en}">${s.lbl.mn}</div>
    </div>
  `).join("");

  const facts = g.facts.map(f => `
    <div style="padding:16px 0; border-top:1px solid var(--rule);">
      <h4 style="font-family:var(--ff-display); font-size:18px; color:var(--ink); margin-bottom:6px;" data-mn="${f.h.mn}" data-en="${f.h.en}">${f.h.mn}</h4>
      <p style="margin:0; color:var(--ink-2); font-size:10.5px; line-height:1.5;" data-mn="${f.p.mn}" data-en="${f.p.en}">${f.p.mn}</p>
    </div>
  `).join("");

  return `
    <section class="page">
      ${runner(
        `<span data-mn="Өмнөговь" data-en="South Gobi">Өмнөговь</span>`,
        `<span data-mn="${g.title.mn}" data-en="${g.title.en}">${g.title.mn}</span>`
      )}
      <div style="display:flex; flex-direction:column; gap:30px; flex:1; margin-top:30px;">
        <div>
          <div class="eyebrow" data-mn="${g.eyebrow.mn}" data-en="${g.eyebrow.en}">${g.eyebrow.mn}</div>
          <h1 class="display" style="font-size:64px; margin-top:10px;" data-mn="${g.title.mn}" data-en="${g.title.en}">${g.title.mn}</h1>
        </div>
        <div class="cols-2" style="align-items:start;">
          <div>
            <div class="eyebrow" data-mn="Баримт" data-en="Facts">Баримт</div>
            <div style="margin-top:12px;">${stats}</div>
          </div>
          <div>
            <div class="eyebrow" data-mn="Мэдэх ёстой" data-en="Good to know">Мэдэх ёстой</div>
            <div style="margin-top:12px;">${facts}</div>
          </div>
        </div>
      </div>
      ${footer(`04`, `<span data-mn="Бүлэг 01 · Нэг харцаар" data-en="Chapter 01 · At a glance">Бүлэг 01 · Нэг харцаар</span>`)}
    </section>
  `;
}

// —————————————————————————————— Route map
function mapSVG() {
  // Stylized route: Dalanzadgad (start/end), Yolyn Am, Khongoryn Els, Bayanzag
  return `
    <svg viewBox="0 0 600 360" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
      <defs>
        <pattern id="sand" patternUnits="userSpaceOnUse" width="12" height="12">
          <path d="M0 6 Q3 3 6 6 T 12 6" stroke="currentColor" stroke-opacity="0.12" fill="none"/>
        </pattern>
      </defs>

      <!-- Background washes: dunes, steppe, mountains -->
      <rect x="0" y="0" width="600" height="360" fill="var(--paper)"/>
      <path d="M0 200 Q150 150 300 180 T 600 170 L 600 360 L 0 360 Z"
            fill="url(#sand)" stroke="none" style="color: var(--accent);"/>
      <path d="M0 260 Q120 230 260 250 T 600 240 L 600 360 L 0 360 Z"
            fill="var(--accent-soft)" opacity="0.5"/>

      <!-- Mountain strokes -->
      <path d="M50 120 L 90 80 L 130 110 L 170 70 L 210 100 L 250 85"
            stroke="var(--ink)" stroke-width="1" fill="none"/>
      <path d="M420 100 L 460 70 L 500 100 L 540 80"
            stroke="var(--ink)" stroke-width="1" fill="none"/>

      <!-- Route path: dashed -->
      <path d="M 130 280 C 160 230, 180 200, 220 195
               C 280 185, 330 220, 400 180
               C 450 150, 490 170, 520 200
               C 510 240, 440 260, 360 280
               C 280 295, 200 310, 130 280 Z"
            stroke="var(--ink)" stroke-width="1.5" fill="none"
            stroke-dasharray="5 4" stroke-linecap="round"/>

      <!-- Stops -->
      <g font-family="var(--ff-mono)" font-size="9" fill="var(--ink)">

        <!-- Dalanzadgad -->
        <circle cx="130" cy="280" r="6" fill="var(--ink)"/>
        <circle cx="130" cy="280" r="12" fill="none" stroke="var(--ink)" stroke-width="0.5"/>
        <text x="130" y="305" text-anchor="middle" letter-spacing="1.2">DALANZADGAD</text>
        <text x="130" y="318" text-anchor="middle" fill="var(--ink-3)" font-size="8" letter-spacing="1.2">START · END</text>

        <!-- Yolyn Am -->
        <circle cx="220" cy="195" r="5" fill="var(--accent)"/>
        <text x="220" y="180" text-anchor="middle" letter-spacing="1.2" font-weight="500">01 · YOLYN AM</text>
        <text x="220" y="168" text-anchor="middle" fill="var(--ink-3)" font-size="8" letter-spacing="1.2">ICE CANYON</text>

        <!-- Khongoryn Els -->
        <circle cx="400" cy="180" r="5" fill="var(--accent)"/>
        <text x="400" y="165" text-anchor="middle" letter-spacing="1.2" font-weight="500">02 · KHONGORYN ELS</text>
        <text x="400" y="153" text-anchor="middle" fill="var(--ink-3)" font-size="8" letter-spacing="1.2">SINGING DUNES</text>

        <!-- Bayanzag -->
        <circle cx="520" cy="200" r="5" fill="var(--accent)"/>
        <text x="520" y="225" text-anchor="start" letter-spacing="1.2" font-weight="500" transform="translate(-40,0)">03 · BAYANZAG</text>
        <text x="520" y="238" text-anchor="start" fill="var(--ink-3)" font-size="8" letter-spacing="1.2" transform="translate(-40,0)">FLAMING CLIFFS</text>
      </g>

      <!-- Compass -->
      <g transform="translate(545, 40)">
        <circle cx="0" cy="0" r="22" fill="none" stroke="var(--ink)" stroke-width="0.75"/>
        <path d="M 0 -18 L 4 0 L 0 18 L -4 0 Z" fill="var(--ink)"/>
        <text x="0" y="-26" text-anchor="middle" font-family="var(--ff-mono)" font-size="8" fill="var(--ink)" letter-spacing="1.2">N</text>
      </g>

      <!-- Scale -->
      <g transform="translate(40, 330)" font-family="var(--ff-mono)" font-size="8" fill="var(--ink-3)">
        <rect x="0" y="0" width="60" height="3" fill="var(--ink)"/>
        <rect x="0" y="0" width="20" height="3" fill="var(--paper)" stroke="var(--ink)" stroke-width="0.5"/>
        <text x="0" y="-5" letter-spacing="1.2">0</text>
        <text x="60" y="-5" text-anchor="end" letter-spacing="1.2">100 KM</text>
      </g>
    </svg>
  `;
}

function pageRoute(r) {
  const stops = r.stops.map(s => `
    <div style="display:grid; grid-template-columns:50px 1fr auto auto; gap:14px; padding:14px 0; border-top:1px solid var(--rule); align-items:baseline;">
      <div style="font-family:var(--ff-display); font-size:28px; font-style:italic; color:var(--accent-deep);">${s.day}</div>
      <div style="font-family:var(--ff-display); font-size:17px; color:var(--ink);" data-mn="${s.mn}" data-en="${s.en}">${s.mn}</div>
      <div style="font-family:var(--ff-mono); font-size:10px; color:var(--ink-3); letter-spacing:0.1em;">${s.km}</div>
      <div style="font-family:var(--ff-mono); font-size:10px; color:var(--ink-3); letter-spacing:0.1em;">${s.hrs}</div>
    </div>
  `).join("");

  return `
    <section class="page">
      ${runner(
        `<span data-mn="Өмнөговь" data-en="South Gobi">Өмнөговь</span>`,
        `<span data-mn="${r.title.mn}" data-en="${r.title.en}">${r.title.mn}</span>`
      )}
      <div style="display:flex; flex-direction:column; gap:24px; flex:1; margin-top:30px;">
        <div>
          <div class="eyebrow" data-mn="${r.eyebrow.mn}" data-en="${r.eyebrow.en}">${r.eyebrow.mn}</div>
          <h1 class="display" style="font-size:56px; margin-top:10px;" data-mn="${r.title.mn}" data-en="${r.title.en}">${r.title.mn}</h1>
          <p style="font-family:var(--ff-display); font-size:18px; line-height:1.45; color:var(--ink-2); margin-top:10px; max-width:60ch;" data-mn="${r.lede.mn}" data-en="${r.lede.en}">${r.lede.mn}</p>
        </div>
        <div class="map-card" style="flex:1;">
          <div class="map-svg-wrap">${mapSVG()}</div>
          <hr class="rule" />
          <div class="map-legend">
            <span><span class="legend-line"></span><span data-mn="Аяллын маршрут" data-en="Route">Аяллын маршрут</span></span>
            <span><span class="legend-dot"></span><span data-mn="Зогсоол" data-en="Stop">Зогсоол</span></span>
            <span style="margin-left:auto;" data-mn="Нийт 520 км · 3 хоног" data-en="Total 520 km · 3 days">Нийт 520 км · 3 хоног</span>
          </div>
        </div>
        <div>${stops}</div>
      </div>
      ${footer(`06`, `<span data-mn="Бүлэг 02 · Маршрут" data-en="Chapter 02 · The Route">Бүлэг 02 · Маршрут</span>`)}
    </section>
  `;
}

// —————————————————————————————— Day page (reusable)
function pageDay(d, folio, sceneClass, sceneLabel) {
  const metaRows = Object.entries(d.meta).map(([k, v]) => `
    <div>
      <dt data-mn="${metaKey(k, 'mn')}" data-en="${metaKey(k, 'en')}">${metaKey(k, 'mn')}</dt>
      <dd data-mn="${v.mn}" data-en="${v.en}">${v.mn}</dd>
    </div>
  `).join("");

  const timeline = d.timeline.map(row => `
    <div class="tl-row">
      <div class="tl-time">${row.t}</div>
      <div class="tl-body">
        <h4 data-mn="${row.h.mn}" data-en="${row.h.en}">${row.h.mn}</h4>
        <p data-mn="${row.p.mn}" data-en="${row.p.en}">${row.p.mn}</p>
      </div>
    </div>
  `).join("");

  return `
    <section class="page">
      <div class="day-hero">
        <div class="scene ${sceneClass}">
          ${sceneClass === "scene-khong" ? '<div class="sun"></div>' : ""}
          <div class="scene-label">${sceneLabel}</div>
        </div>
      </div>
      <div class="day-body">
        <div>
          <div class="eyebrow" data-mn="${d.date.mn}" data-en="${d.date.en}">${d.date.mn}</div>
          <div class="day-number">${d.num}</div>
          <h1 class="day-title" data-mn="${d.title.mn}" data-en="${d.title.en}">${d.title.mn}</h1>
          <div class="day-subtitle" data-mn="${d.subtitle.mn}" data-en="${d.subtitle.en}">${d.subtitle.mn}</div>
          <dl class="day-meta">${metaRows}</dl>
          <div class="callout">
            <span class="eyebrow" data-mn="${d.tip.h.mn}" data-en="${d.tip.h.en}">${d.tip.h.mn}</span>
            <p data-mn="${d.tip.p.mn}" data-en="${d.tip.p.en}">${d.tip.p.mn}</p>
          </div>
        </div>
        <div>
          <div class="eyebrow" data-mn="Өдрийн хуваарь" data-en="Schedule">Өдрийн хуваарь</div>
          <div class="timeline" style="margin-top:12px;">${timeline}</div>
        </div>
      </div>
      ${footer(folio, `<span data-mn="Өдөр ${d.num}" data-en="Day ${d.num}">Өдөр ${d.num}</span>`)}
    </section>
  `;
}

function metaKey(k, lang) {
  const map = {
    location: { mn: "Байршил", en: "Location" },
    distance: { mn: "Зам · Цаг", en: "Distance · Time" },
    elevation: { mn: "Өндөр", en: "Elevation" },
    season: { mn: "Улирал", en: "Season" },
    feature: { mn: "Онцлог", en: "Feature" },
    discovery: { mn: "Нээлт", en: "Discovery" },
  };
  return (map[k] || { mn: k, en: k })[lang];
}

// —————————————————————————————— Packing & weather
function pagePacking(p) {
  const sections = p.sections.map(s => {
    const items = s.items.map(it => `
      <div class="check-row">
        <span class="check-box"></span>
        <span data-mn="${it.mn}" data-en="${it.en}">${it.mn}</span>
      </div>
    `).join("");
    return `
      <div class="check-section-head" data-mn="${s.h.mn}" data-en="${s.h.en}">${s.h.mn}</div>
      ${items}
    `;
  }).join("");

  const weather = p.weather.map(w => `
    <div class="w-month ${w.g}" data-mn="${w.m.mn}" data-en="${w.m.en}">${w.m.mn}</div>
  `).join("");

  return `
    <section class="page">
      ${runner(
        `<span data-mn="Өмнөговь" data-en="South Gobi">Өмнөговь</span>`,
        `<span data-mn="${p.title.mn}" data-en="${p.title.en}">${p.title.mn}</span>`
      )}
      <div style="display:flex; flex-direction:column; gap:24px; flex:1; margin-top:30px;">
        <div>
          <div class="eyebrow" data-mn="${p.eyebrow.mn}" data-en="${p.eyebrow.en}">${p.eyebrow.mn}</div>
          <h1 class="display" style="font-size:56px; margin-top:10px;" data-mn="${p.title.mn}" data-en="${p.title.en}">${p.title.mn}</h1>
          <p style="font-family:var(--ff-display); font-size:18px; line-height:1.45; color:var(--ink-2); margin-top:10px; max-width:55ch;" data-mn="${p.lede.mn}" data-en="${p.lede.en}">${p.lede.mn}</p>
        </div>

        <div>
          <div class="eyebrow" data-mn="Хэзээ очих нь зохистой" data-en="When to go">Хэзээ очих нь зохистой</div>
          <div class="weather-strip">${weather}</div>
          <div style="display:flex; gap:20px; margin-top:10px; font-family:var(--ff-mono); font-size:9px; letter-spacing:0.1em; text-transform:uppercase; color:var(--ink-3);">
            <span><span style="display:inline-block; width:10px; height:10px; background:var(--accent-soft); border:1px solid var(--accent); margin-right:6px; vertical-align:middle;"></span><span data-mn="Хамгийн тохиромжтой" data-en="Best">Хамгийн тохиромжтой</span></span>
            <span><span style="display:inline-block; width:10px; height:10px; background:color-mix(in oklab, var(--accent-soft) 40%, var(--paper)); border:1px solid var(--rule); margin-right:6px; vertical-align:middle;"></span><span data-mn="Болох" data-en="Shoulder">Болох</span></span>
            <span><span style="display:inline-block; width:10px; height:10px; background:var(--paper); border:1px solid var(--rule); opacity:0.5; margin-right:6px; vertical-align:middle;"></span><span data-mn="Зөвлөгдөхгүй" data-en="Avoid">Зөвлөгдөхгүй</span></span>
          </div>
        </div>

        <div>
          <div class="eyebrow" data-mn="Багажийн жагсаалт" data-en="Packing list">Багажийн жагсаалт</div>
          <div class="check-grid">${sections}</div>
        </div>
      </div>
      ${footer(`14`, `<span data-mn="Бүлэг 06 · Багаж" data-en="Chapter 06 · Packing">Бүлэг 06 · Багаж</span>`)}
    </section>
  `;
}

// —————————————————————————————— Etiquette
function pageEtiquette(e) {
  const rules = e.rules.map((r, i) => `
    <li>
      <span class="etiq-num">${String(i + 1).padStart(2, "0")}</span>
      <div class="etiq-body">
        <h4 data-mn="${r.h.mn}" data-en="${r.h.en}">${r.h.mn}</h4>
        <p data-mn="${r.p.mn}" data-en="${r.p.en}">${r.p.mn}</p>
      </div>
    </li>
  `).join("");

  const dos = e.dos.map(d => `<li data-mn="${d.mn}" data-en="${d.en}">${d.mn}</li>`).join("");
  const donts = e.donts.map(d => `<li data-mn="${d.mn}" data-en="${d.en}">${d.mn}</li>`).join("");

  return `
    <section class="page">
      ${runner(
        `<span data-mn="Өмнөговь" data-en="South Gobi">Өмнөговь</span>`,
        `<span data-mn="${e.title.mn}" data-en="${e.title.en}">${e.title.mn}</span>`
      )}
      <div style="display:flex; flex-direction:column; gap:22px; flex:1; margin-top:30px;">
        <div>
          <div class="eyebrow" data-mn="${e.eyebrow.mn}" data-en="${e.eyebrow.en}">${e.eyebrow.mn}</div>
          <h1 class="display" style="font-size:56px; margin-top:10px;" data-mn="${e.title.mn}" data-en="${e.title.en}">${e.title.mn}</h1>
          <p style="font-family:var(--ff-display); font-size:17px; line-height:1.45; color:var(--ink-2); margin-top:10px; max-width:60ch;" data-mn="${e.lede.mn}" data-en="${e.lede.en}">${e.lede.mn}</p>
        </div>
        <div class="cols-12-8">
          <ul class="etiq-list" style="margin:0;">${rules}</ul>
          <div>
            <div class="dos-donts" style="grid-template-columns:1fr; gap:14px; margin-top:0;">
              <div class="dd-card dd-yes">
                <h5 data-mn="Хийх" data-en="Do">Хийх</h5>
                <ul>${dos}</ul>
              </div>
              <div class="dd-card dd-no">
                <h5 data-mn="Бүү хий" data-en="Don't">Бүү хий</h5>
                <ul>${donts}</ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      ${footer(`16`, `<span data-mn="Бүлэг 07 · Соёл" data-en="Chapter 07 · Culture">Бүлэг 07 · Соёл</span>`)}
    </section>
  `;
}

// —————————————————————————————— Food & phrasebook
function pageFood(f) {
  const dishes = f.dishes.map(d => `
    <div style="padding:14px 0; border-top:1px solid var(--rule);">
      <div style="display:flex; justify-content:space-between; align-items:baseline; gap:12px;">
        <h4 style="font-family:var(--ff-display); font-size:20px; color:var(--ink);" data-mn="${d.mn}" data-en="${d.en}">${d.mn}</h4>
      </div>
      <p style="margin:4px 0 0; font-size:10.5px; color:var(--ink-2); line-height:1.5;" data-mn="${d.p.mn}" data-en="${d.p.en}">${d.p.mn}</p>
    </div>
  `).join("");

  const phrases = f.phrases.map(p => `
    <div class="phrase">
      <div class="phrase-mn">${p.mn}</div>
      <div class="phrase-en">${p.en}</div>
      <div class="phrase-say">· ${p.say}</div>
    </div>
  `).join("");

  return `
    <section class="page">
      ${runner(
        `<span data-mn="Өмнөговь" data-en="South Gobi">Өмнөговь</span>`,
        `<span data-mn="${f.title.mn}" data-en="${f.title.en}">${f.title.mn}</span>`
      )}
      <div style="display:flex; flex-direction:column; gap:22px; flex:1; margin-top:30px;">
        <div>
          <div class="eyebrow" data-mn="${f.eyebrow.mn}" data-en="${f.eyebrow.en}">${f.eyebrow.mn}</div>
          <h1 class="display" style="font-size:56px; margin-top:10px;" data-mn="${f.title.mn}" data-en="${f.title.en}">${f.title.mn}</h1>
        </div>
        <div class="cols-2" style="align-items:start;">
          <div>
            <div class="eyebrow" data-mn="Хоол" data-en="Food">Хоол</div>
            <p style="font-family:var(--ff-display); font-size:16px; line-height:1.45; color:var(--ink-2); margin-top:8px;" data-mn="${f.foodLede.mn}" data-en="${f.foodLede.en}">${f.foodLede.mn}</p>
            <div style="margin-top:8px;">${dishes}</div>
          </div>
          <div>
            <div class="eyebrow" data-mn="Хэллэг" data-en="Phrasebook">Хэллэг</div>
            <p style="font-family:var(--ff-display); font-size:16px; line-height:1.45; color:var(--ink-2); margin-top:8px;" data-mn="${f.phrasesLede.mn}" data-en="${f.phrasesLede.en}">${f.phrasesLede.mn}</p>
            <div style="margin-top:8px;">${phrases}</div>
          </div>
        </div>
      </div>
      ${footer(`18`, `<span data-mn="Бүлэг 08 · Хоол ба хэллэг" data-en="Chapter 08 · Food & words">Бүлэг 08 · Хоол ба хэллэг</span>`)}
    </section>
  `;
}

// —————————————————————————————— Booking & budget
function pageBooking(b) {
  const budget = b.budget.map(row => `
    <div style="display:grid; grid-template-columns:1fr auto; gap:14px; padding:11px 0; border-bottom:1px dotted var(--rule); align-items:baseline;">
      <span style="font-size:11px; color:var(--ink-2);" data-mn="${row.lbl.mn}" data-en="${row.lbl.en}">${row.lbl.mn}</span>
      <span style="font-family:var(--ff-mono); font-size:11px; color:var(--ink); letter-spacing:0.04em;">${row.val}</span>
    </div>
  `).join("");

  const cards = b.cards.map(c => `
    <div class="booking-card">
      <div>
        <div class="caps" style="font-size:9px; letter-spacing:0.16em; margin-bottom:4px;" data-mn="${c.caps.mn}" data-en="${c.caps.en}">${c.caps.mn}</div>
        <h4 data-mn="${c.h.mn}" data-en="${c.h.en}">${c.h.mn}</h4>
        <p data-mn="${c.p.mn}" data-en="${c.p.en}">${c.p.mn}</p>
      </div>
      <div class="qr" aria-hidden="true"></div>
    </div>
  `).join("");

  return `
    <section class="page">
      ${runner(
        `<span data-mn="Өмнөговь" data-en="South Gobi">Өмнөговь</span>`,
        `<span data-mn="${b.title.mn}" data-en="${b.title.en}">${b.title.mn}</span>`
      )}
      <div style="display:flex; flex-direction:column; gap:22px; flex:1; margin-top:30px;">
        <div>
          <div class="eyebrow" data-mn="${b.eyebrow.mn}" data-en="${b.eyebrow.en}">${b.eyebrow.mn}</div>
          <h1 class="display" style="font-size:56px; margin-top:10px;" data-mn="${b.title.mn}" data-en="${b.title.en}">${b.title.mn}</h1>
          <p style="font-family:var(--ff-display); font-size:17px; line-height:1.45; color:var(--ink-2); margin-top:10px; max-width:60ch;" data-mn="${b.lede.mn}" data-en="${b.lede.en}">${b.lede.mn}</p>
        </div>
        <div class="cols-2" style="align-items:start; gap:40px;">
          <div>
            <div class="eyebrow" data-mn="Төсөв · нэг хүнд" data-en="Budget · per person">Төсөв · нэг хүнд</div>
            <div style="margin-top:12px;">${budget}</div>
            <div style="margin-top:16px; font-family:var(--ff-mono); font-size:10px; color:var(--accent-deep); letter-spacing:0.08em;">
              <span data-mn="НИЙТ · 350–550 USD" data-en="TOTAL · USD 350–550">НИЙТ · 350–550 USD</span>
            </div>
          </div>
          <div>
            <div class="eyebrow" data-mn="Захиалга" data-en="Book via QR">Захиалга</div>
            <div class="booking-grid" style="grid-template-columns:1fr;">${cards}</div>
          </div>
        </div>
      </div>
      ${footer(`20`, `<span data-mn="Бүлэг 09 · Захиалга" data-en="Chapter 09 · Booking">Бүлэг 09 · Захиалга</span>`)}
    </section>
  `;
}

// —————————————————————————————— Back cover
function pageBack(bk) {
  return `
    <section class="page back" data-bleed="true">
      <div class="back-scene">
        <div class="back-stars"></div>
      </div>
      <div class="back-inner">
        <div>
          <div class="eyebrow" data-mn="Төгсгөл" data-en="Last word">Төгсгөл</div>
        </div>
        <div>
          <div class="back-quote" data-mn="${bk.quote.mn}" data-en="${bk.quote.en}">${bk.quote.mn}</div>
          <div class="back-attrib" data-mn="${bk.attrib.mn}" data-en="${bk.attrib.en}">${bk.attrib.mn}</div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:flex-end; font-family:var(--ff-mono); font-size:10px; letter-spacing:0.16em; text-transform:uppercase; color:color-mix(in oklab, var(--paper) 70%, transparent);">
          <span data-mn="${bk.foot.mn}" data-en="${bk.foot.en}">${bk.foot.mn}</span>
          <span>№ 01 · 2026</span>
        </div>
      </div>
    </section>
  `;
}

// —————————————————————————————— Build all
window.buildPages = function () {
  const c = window.CONTENT;
  return [
    pageCover(c.cover),
    pageWelcome(c.welcome),
    pageGlance(c.glance),
    pageRoute(c.route),
    pageDay(c.day1, "08", "scene-yol", "YOLYN AM · 46 KM"),
    pageDay(c.day2, "10", "scene-khong", "KHONGORYN ELS · 180 KM"),
    pageDay(c.day3, "12", "scene-bayan", "BAYANZAG · 160 KM"),
    pagePacking(c.packing),
    pageEtiquette(c.etiquette),
    pageFood(c.food),
    pageBooking(c.booking),
    pageBack(c.back),
  ].join("");
};

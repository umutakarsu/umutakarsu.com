// "Related articles": a small map of nearby pages. Hovering a node shows what it is.
// Data comes from related.json, which tools/build_related.py writes.
(async () => {
  const version = new URL(document.currentScript.src).search; // same ?v= for the data
  const slug = location.pathname.split("/").pop().replace(/\.html$/, "");
  const res = await fetch("related.json" + version);
  if (!res.ok) return;
  const pages = await res.json();
  const page = pages[slug];
  if (!page) return;

  // The page is ringed. `right` leads one step further, to a neighbour's neighbour.
  const [hub, far] = page.beyond || [0, null];
  const right = page.near[hub];
  const [left, below] = page.near.filter((s) => s !== right);
  const spots = [
    { slug, x: 110, y: 21, r: 17 },
    { slug: left, x: 14, y: 39, from: 0 },
    { slug: right, x: 206, y: 14, from: 0 },
    { slug: below, x: 149, y: 54, from: 0 },
    { slug: far, x: 306, y: 27, from: 2 },
  ];
  const seen = spots.filter((s) => s.slug);
  const start = Math.min(...seen.map((s) => s.x - (s.r || 14))) - 1;
  const span = Math.max(...seen.map((s) => s.x + 14)) + 1 - start;

  // Planets belong to no page: each visit deals a fresh, repeat-free set.
  const planets = ("earth venus europa jupiter titania io mars neptune saturn ganymede uranus dione mercury iapetus " +
    "callisto rhea charon titan pluto enceladus mimas ariel ceres triton miranda vesta tethys").split(" ");
  const deal = () => {
    const deck = [...planets];
    for (const image of map.querySelectorAll("image")) {
      const [name] = deck.splice(Math.floor(Math.random() * deck.length), 1);
      image.setAttribute("href", `planets/${name}.jpg`);
    }
  };

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const svg = (tag, attrs) => {
    const n = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };

  const map = svg("svg", { class: "related-map", viewBox: `${start} 0 ${span} 70` });
  map.style.width = `${span}px`;
  const clip = svg("clipPath", { id: "related-disc" });
  clip.append(svg("circle", { r: 14 }));
  map.append(clip);
  for (const s of seen) {
    if (s.from === undefined) continue;
    const a = spots[s.from];
    const d = Math.hypot(s.x - a.x, s.y - a.y);
    const [ux, uy] = [(s.x - a.x) / d, (s.y - a.y) / d];
    const [p, q] = [(a.r || 14) + 5, 14 + 5];
    map.append(svg("line", { x1: a.x + ux * p, y1: a.y + uy * p, x2: s.x - ux * q, y2: s.y - uy * q }));
  }

  // The note under the map shows only while a node is hovered or focused.
  const note = el("div", "related-note");
  note.setAttribute("aria-hidden", "true");
  let shown = null;
  const show = (s, g) => {
    if (shown) shown.classList.remove("is-shown");
    shown = g;
    g.classList.add("is-shown");
    const { kind, date, title } = pages[s.slug];
    note.replaceChildren(el("small", "", date ? `${kind} · ${date}` : kind), title);
    const area = note.parentElement.getBoundingClientRect();
    const node = g.querySelector(".related-hit").getBoundingClientRect();
    const middle = node.left + node.width / 2 - area.left - note.offsetWidth / 2;
    note.style.left = `${Math.max(0, Math.min(middle, area.width - note.offsetWidth))}px`;
    note.style.textAlign = middle < 0 ? "left" : "";
    note.classList.add("is-open");
  };
  const hide = (g) => {
    if (g && g !== shown) return;
    if (shown) shown.classList.remove("is-shown");
    shown = null;
    note.classList.remove("is-open");
  };

  for (const s of seen) {
    const g = s.r ? svg("g", {}) : svg("a", { href: s.slug, "aria-label": pages[s.slug].title });
    const place = svg("g", { transform: `translate(${s.x} ${s.y})` });
    const photo = svg("g", { class: "related-photo" });
    const disc = svg("g", { "clip-path": "url(#related-disc)" });
    disc.append(svg("image", { x: -14, y: -14, width: 28, height: 28 }));
    photo.append(disc);
    place.append(photo);
    g.append(svg("circle", { cx: s.x, cy: s.y, r: 19, class: "related-hit" }), place);
    if (s.r) g.append(svg("circle", { cx: s.x, cy: s.y, r: 16.4, class: "related-ring" }));
    g.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") show(s, g); });
    g.addEventListener("pointerleave", () => hide(g));
    g.addEventListener("focus", () => { if (g.matches(":focus-visible")) show(s, g); });
    g.addEventListener("blur", () => hide(g));
    map.append(g);
  }
  deal();
  addEventListener("pagehide", () => hide());
  addEventListener("pageshow", (e) => { if (e.persisted) deal(); }); // back button

  const box = el("nav", "related");
  box.setAttribute("aria-label", "Related articles");
  box.append(el("h2", "", "Related articles"), map, note);
  (document.querySelector("main, .container") || document.body).append(box);
})();

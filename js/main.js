const $ = (id) => document.getElementById(id);
const NAV = [
  ["index.html", "Home", "home"],
  ["about.html", "About Us", "about"],
  ["contact.html", "Contact Us", "contact"],
  /*["event.html", "Event", "event"],*/
];

const icon = document.createElement("link");
icon.rel = "icon";
icon.type = "image/png";
icon.href = "images/logo.png";
document.head.appendChild(icon);

const page = document.body.dataset.page;

$("site-header").innerHTML = `
<div class="bar topbar"><div class="container d-flex justify-content-between flex-wrap gap-2">
  <span><img src="images/pin.png" class="pin-icon" alt="location">Tharanga Learners: ${SHOPS.map((s) => s.name.replace("Tharanga Learners - ", "")).join(" | ")}</span></div></div>
<div class="site-header"><div class="container d-flex align-items-center justify-content-between" style="height:64px">
  <a href="index.html" class="logo"><img src="images/3dlogo.png" alt="Tharanga Learners Driving School"></a>
  <nav class="d-none d-md-block">${NAV.map((n) => `<a class="nav-link-x ${page === n[2] ? "on" : ""}" href="${n[0]}">${n[1]}</a>`).join("")}</nav>
  <button class="btn d-md-none fs-4" data-bs-toggle="collapse" data-bs-target="#mnav" aria-label="Menu">☰</button>
</div>
<div class="collapse d-md-none container pb-3" id="mnav">${NAV.map((n) => `<a class="d-block py-1 fw-semibold" href="${n[0]}">${n[1]}</a>`).join("")}</div></div>`;

$("site-footer").innerHTML = `
<div class="site-footer">
    <!--<div class="mb-2">
        ${Object.entries(SCHOOL.social)
    .map(([k, v]) => `<a href="${v}">${k}</a>`)
    .join("")}
    </div> -->

    © ${new Date().getFullYear()} ${SCHOOL.name} | Mobile: ${SCHOOL.phone}
    <br aria-hidden="true">
    <small>
        Icons by <a href="https://icons8.com" target="_blank">Icons8</a>.
        All rights reserved © Icons8
    </small>
</div>`;

if ($("stats"))
  $("stats").innerHTML = STATS.map((s) => {
    const icon = /\.(png|svg|jpe?g|webp|gif)$/i.test(s[3])
      ? `<img src="${s[3]}" alt="" class="stat-icon">`
      : `<span class="fs-1">${s[3]}</span>`;
    return `<div class="col-sm-4 d-flex gap-3">${icon}<div><div class="num">${s[0]}</div><b class="small">${s[1]}</b><p class="small opacity-75 mb-0">${s[2]}</p></div></div>`;
  }).join("");

if ($("courses"))
  $("courses").innerHTML = COURSES.map(
    (c) =>
      `<div class="col-sm-6 col-lg-3"><div class="card-x"><div class="fs-2">${c.icon}</div><h3 class="ttl fs-6 my-1">${c.title}</h3><ul class="muted small ps-3 mb-0">${c.points.map((p) => `<li>${p}</li>`).join("")}</ul></div></div>`,
  ).join("");
/*if ($("events"))
  $("events").innerHTML = EVENTS.map(
    (e) =>
      `<div class="col-sm-6"><div class="card-x"><span class="small fw-bold" style="color:var(--red)">${e[0]}</span><h3 class="fs-6 fw-bold">${e[1]}</h3><p class="muted small mb-0">${e[2]}</p></div></div>`,
  ).join("");*/
if ($("contact-info"))
  $("contact-info").innerHTML =
    SCHOOL.branches.map((b) => `<p>📍 ${b}</p>`).join("") +
    `<p>📞 ${SCHOOL.phone}</p><p>✉️ ${SCHOOL.email}</p>`;

/* scroll reveal: fade elements in as they enter the screen */
(function () {
  const items = document.querySelectorAll("section h2, section .card-x, .stats-band .col-sm-4, section .ico");
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  items.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = (i % 4) * 80 + "ms";   // small stagger inside a row
    io.observe(el);
  });
})();


/* ---------- snowfall overlay (real snowflake shapes) ---------- */
(function () {
  // Show snow only in the festive season (1 Dec to 5 Jan). Delete these 2 lines to show it all year.
  const d = new Date(), m = d.getMonth(), day = d.getDate();
  if (!(m === 11 || (m === 0 && day <= 5))) return;

  // Visitors who turned animations off get no snow
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const cv = document.createElement("canvas");
  cv.setAttribute("aria-hidden", "true");
  cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999";
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d");

  /* Draw one crystal once into a small hidden canvas, then reuse it for every flake (fast) */
  function makeSprite(type) {
    const S = 96, c = document.createElement("canvas");
    c.width = c.height = S;
    const g = c.getContext("2d");
    g.translate(S / 2, S / 2);
    g.lineCap = "round";
    g.lineJoin = "round";
    const L = S / 2 - 6;                                   // arm length

    // branches: [distance along the arm, branch length], both as a share of L
    const designs = [
      [[0.45, 0.28], [0.72, 0.2]],
      [[0.6, 0.36]],
      [[0.32, 0.2], [0.55, 0.26], [0.78, 0.16]]
    ];

    g.beginPath();
    for (let i = 0; i < 6; i++) {
      g.save();
      g.rotate((i * Math.PI) / 3);
      g.moveTo(0, 0);
      g.lineTo(0, -L);
      for (const [p, b] of designs[type]) {
        const y = -p * L, bl = b * L;
        g.moveTo(0, y); g.lineTo( bl * 0.866, y - bl * 0.5);
        g.moveTo(0, y); g.lineTo(-bl * 0.866, y - bl * 0.5);
      }
      g.restore();
    }
    g.strokeStyle = "rgba(125,165,220,0.95)"; g.lineWidth = 8;   // blue edge, so flakes show on white sections
    g.stroke();
    g.strokeStyle = "#ffffff"; g.lineWidth = 4.5;                // white centre, shows on the red hero and footer
    g.stroke();
    return c;
  }
  const sprites = [makeSprite(0), makeSprite(1), makeSprite(2)];

  let w, h, flakes = [], running = true;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function make(anywhere) {
    const size = Math.random() * 16 + 12;                         // 12 to 28 px
    return {
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -size,
      size,
      img: sprites[Math.floor(Math.random() * 3)],
      s: 0.4 + size / 40,                                         // bigger flakes fall faster
      a: Math.random() * Math.PI * 2,                             // sway angle
      v: Math.random() * 0.02 + 0.005,                            // sway speed
      rot: Math.random() * Math.PI * 2,
      rs: (Math.random() - 0.5) * 0.02,                           // spin speed
      o: 0.6 + Math.random() * 0.4                                // opacity
    };
  }

  function size() {
    w = innerWidth; h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(70, Math.round(w / 18));               // fewer flakes on small screens
    while (flakes.length < count) flakes.push(make(true));
    flakes.length = count;
  }

  function draw() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.s;
      f.a += f.v;
      f.x += Math.sin(f.a) * 0.6;
      f.rot += f.rs;
      if (f.y > h + f.size) Object.assign(f, make(false));
      ctx.save();
      ctx.globalAlpha = f.o;
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      ctx.drawImage(f.img, -f.size / 2, -f.size / 2, f.size, f.size);
      ctx.restore();
    }
    requestAnimationFrame(draw);
  }

  // Stop drawing while the tab is hidden (saves battery)
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) requestAnimationFrame(draw);
  });

  addEventListener("resize", size);
  size();
  requestAnimationFrame(draw);
})();
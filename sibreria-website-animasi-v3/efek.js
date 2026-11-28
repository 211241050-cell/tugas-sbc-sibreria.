/* Efek interaktif SIBRERIA: kursor cahaya, tombol magnet, kartu miring, parallax, terbang ke keranjang, confetti */
(function () {
  const kurang = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const halus = matchMedia("(pointer: fine)").matches;
  const body = document.body;

  /* kursor cahaya */
  if (halus && !kurang) {
    const g = document.createElement("div"); g.className = "kursor"; body.appendChild(g);
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
    addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; g.classList.add("on"); }, {passive: true});
    document.addEventListener("pointerleave", () => g.classList.remove("on"));
    (function loop() { x += (tx - x) * .14; y += (ty - y) * .14; g.style.transform = `translate(${x}px,${y}px)`; requestAnimationFrame(loop); })();
  }

  /* tombol magnet + kartu miring + hero miring */
  if (halus && !kurang) {
    let cur = null;
    const reset = el => { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); el.style.setProperty("--mx", "0px"); el.style.setProperty("--my", "0px"); };
    document.addEventListener("pointermove", e => {
      const t = e.target.closest ? e.target.closest(".tombol,.kartu,.galeri figure,.badge,.meja:not(:disabled)") : null;
      if (cur && cur !== t) { reset(cur); cur = null; }
      if (!t) return; cur = t;
      const r = t.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      if (t.classList.contains("tombol")) { t.style.setProperty("--mx", ((px - .5) * 14).toFixed(1) + "px"); t.style.setProperty("--my", ((py - .5) * 10).toFixed(1) + "px"); }
      else { const k = t.classList.contains("badge") ? 9 : 12; t.style.setProperty("--rx", ((.5 - py) * k).toFixed(1) + "deg"); t.style.setProperty("--ry", ((px - .5) * k * 1.2).toFixed(1) + "deg"); t.style.setProperty("--gx", (px * 100) + "%"); t.style.setProperty("--gy", (py * 100) + "%"); }
    }, {passive: true});
    document.addEventListener("pointerleave", () => { if (cur) { reset(cur); cur = null; } });
  }

  /* parallax biji kopi dan logo */
  if (!kurang) {
    const biji = [...document.querySelectorAll(".melayang i")], badge = document.querySelector(".badge");
    let t = false;
    addEventListener("scroll", () => { if (t) return; t = true; requestAnimationFrame(() => {
      const y = scrollY; biji.forEach((b, i) => b.style.translate = `0 ${(-y * (.06 + i * .035)).toFixed(1)}px`);
      if (badge && y < 900) badge.style.translate = `0 ${(y * .07).toFixed(1)}px`; t = false; }); }, {passive: true});
  }

  /* terbang ke keranjang */
  document.addEventListener("click", e => {
    const b = e.target.closest(".step button"); if (!b || b.dataset.d !== "1" || kurang) return;
    const bar = document.getElementById("krBar"), box = document.querySelector(".ringkas-kr");
    const target = bar || box; if (!target) return;
    const r = b.getBoundingClientRect(), x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
    let x1, y1;
    if (bar) { x1 = innerWidth / 2 - 60; y1 = innerHeight - 40; } else { const q = box.getBoundingClientRect(); x1 = q.left + 40; y1 = q.top + q.height / 2; }
    const d = document.createElement("div"); d.className = "terbang"; d.style.left = x0 - 9 + "px"; d.style.top = y0 - 9 + "px"; body.appendChild(d);
    const a = d.animate([{transform: "translate(0,0) scale(1)", opacity: 1}, {transform: `translate(${(x1 - x0) * .5}px,${(y1 - y0) * .5 - 90}px) scale(1.3)`, opacity: 1, offset: .5}, {transform: `translate(${x1 - x0}px,${y1 - y0}px) scale(.3)`, opacity: .4}], {duration: 750, easing: "cubic-bezier(.4,0,.3,1)"});
    a.onfinish = () => { d.remove(); target.classList.remove("bump"); void target.offsetWidth; target.classList.add("bump"); };
  });

  /* confetti biji kopi dan remah */
  function confetti() {
    if (kurang) return;
    const c = document.createElement("canvas"); c.className = "confetti"; c.width = innerWidth; c.height = innerHeight; body.appendChild(c);
    const ctx = c.getContext("2d"), W = c.width, H = c.height, warna = ["#7A4524", "#4F7F27", "#C9372C", "#F2D9A0", "#B8742F", "#6FA33A"];
    const P = Array.from({length: 150}, () => ({x: W / 2 + (Math.random() - .5) * 120, y: H * .62, vx: (Math.random() - .5) * 15, vy: -Math.random() * 17 - 5, r: 4 + Math.random() * 6, a: Math.random() * 6, va: (Math.random() - .5) * .35, c: warna[Math.random() * warna.length | 0], s: Math.random() < .5}));
    const t0 = performance.now();
    (function f(t) {
      const k = (t - t0) / 3200; ctx.clearRect(0, 0, W, H);
      P.forEach(p => { p.vy += .42; p.vx *= .992; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.globalAlpha = Math.max(0, 1 - k * .9); ctx.fillStyle = p.c;
        if (p.s) { ctx.beginPath(); ctx.ellipse(0, 0, p.r * .6, p.r, 0, 0, 7); ctx.fill(); ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.beginPath(); ctx.moveTo(0, -p.r); ctx.lineTo(0, p.r); ctx.stroke(); } else ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); ctx.restore(); });
      if (k < 1) requestAnimationFrame(f); else c.remove();
    })(t0);
  }
  window.SIBFX = {confetti};
})();

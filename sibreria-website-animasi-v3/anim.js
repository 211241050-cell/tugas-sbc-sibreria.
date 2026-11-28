/* Animasi SIBRERIA v3: opening sinematik, scroll, navigasi, transisi halaman */
(function () {
  const root = document.documentElement, body = document.body;
  root.classList.add("js");
  const kurang = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = document.querySelector("header.nav");
  const SEL = [".hero p",".hero .tombol",".badge",".pilar > div",".lead",".cerita-grid > div",".karakter span",".karakter-ket > div",".target-cerita",".kartu",".catatan",".galeri figure",".palet",".kontak > *",".alur li",".res-head p",".angka > .wrap > div"];

  /* ---------- kata per kata untuk judul ---------- */
  document.querySelectorAll("#cerita h2,#produk h2,#galeri h2,#reservasi h2,.judul h1,.res-head h1").forEach(h => {
    const t = h.textContent.trim(); h.setAttribute("aria-label", t); h.classList.add("split");
    h.innerHTML = t.split(/\s+/).map((w, i) => `<span class="k" aria-hidden="true"><span style="--w:${i}">${w}</span></span>`).join(" ");
  });

  function tandai() {
    SEL.forEach(s => document.querySelectorAll(s).forEach(el => {
      if (el.hasAttribute("data-rv")) return;
      el.setAttribute("data-rv", ""); const i = [...el.parentNode.children].indexOf(el);
      el.style.setProperty("--d", Math.min(i, 6) * 90 + "ms");
    }));
  }
  function hitung(el) {
    const n = +el.dataset.count || 0, t0 = performance.now(), dur = 1700;
    (function f(t) { const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(n * e); if (p < 1) requestAnimationFrame(f); })(t0);
  }
  function munculkan() {
    tandai();
    const els = [...document.querySelectorAll("[data-rv],.split,[data-count]")];
    const tampil = el => {
      if (el.hasAttribute("data-count")) { kurang ? el.textContent = el.dataset.count : hitung(el); }
      if (el.hasAttribute("data-rv")) { el.style.transition = "opacity .9s cubic-bezier(.2,.8,.2,1) var(--d), transform .9s cubic-bezier(.2,.8,.2,1) var(--d)"; setTimeout(() => el.style.transition = "", 1600); }
      el.classList.add("tampil");
    };
    if (!("IntersectionObserver" in window)) { els.forEach(tampil); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { tampil(e.target); io.unobserve(e.target); } }), {threshold: .15});
    els.forEach(el => io.observe(el));
  }
  function siap() { body.classList.add("siap"); munculkan(); }

  /* ---------- progres scroll + tombol ke atas + navigasi ---------- */
  const bar = document.createElement("div"); bar.className = "gulir"; bar.innerHTML = "<i></i>"; body.appendChild(bar);
  const btt = document.createElement("button"); btt.className = "btt"; btt.type = "button"; btt.setAttribute("aria-label", "Kembali ke atas");
  btt.innerHTML = '<svg viewBox="0 0 48 48"><circle class="l" cx="24" cy="24" r="20"/><circle class="p" cx="24" cy="24" r="20" pathLength="100"/></svg><span>↑</span>';
  body.appendChild(btt); btt.onclick = () => scrollTo({top: 0, behavior: kurang ? "auto" : "smooth"});
  let ly = scrollY, tick = false;
  function pada() {
    const y = scrollY, tot = Math.max(1, root.scrollHeight - innerHeight), p = Math.min(1, y / tot);
    bar.firstChild.style.transform = `scaleX(${p})`;
    btt.classList.toggle("on", y > 600); btt.querySelector(".p").style.strokeDashoffset = 100 - p * 100;
    if (nav) {
      nav.classList.toggle("geser", y > 8);
      const sembunyi = y > ly + 2 && y > 160 && !document.querySelector(".menu.buka");
      if (y < ly - 2 || y < 160) nav.classList.remove("sembunyi"); else if (sembunyi) nav.classList.add("sembunyi");
      body.classList.toggle("nav-sembunyi", nav.classList.contains("sembunyi"));
    }
    ly = y; tick = false;
  }
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(pada); } }, {passive: true}); pada();

  /* ---------- transisi antar halaman ---------- */
  const norm = p => p.replace(/index\.html$/, "");
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]"); if (!a || kurang || e.defaultPrevented) return;
    const h = a.getAttribute("href");
    if (a.target || e.metaKey || e.ctrlKey || e.shiftKey || /^(https?:|mailto:|tel:|#)/.test(h) || !/\.html(#.*)?$/.test(h)) return;
    const u = new URL(a.href, location.href); if (norm(u.pathname) === norm(location.pathname)) return;
    e.preventDefault(); body.classList.add("keluar"); setTimeout(() => location.href = u.href, 380);
  });
  addEventListener("pageshow", e => { if (e.persisted) body.classList.remove("keluar"); });

  /* ---------- opening ---------- */
  const mau = body.hasAttribute("data-intro") && !kurang && !sessionStorage.getItem("intro-sibreria");
  if (!mau) { siap(); return; }
  const kata = "SIBRERIA".split("").map((c, i) => `<span style="--i:${i}">${c}</span>`).join("");
  const tag = ["Taste", "Relax", "Enjoy"].map((c, i) => `<span style="--i:${i}">${c}</span>`).join("");
  const biji = Array.from({length: 16}, (_, i) => `<i style="left:${(i * 6.4 + 2) % 98}%;animation-duration:${3 + (i % 5) * .7}s;animation-delay:${(i % 6) * .4}s;scale:${.7 + (i % 4) * .22}"></i>`).join("");
  const uap = '<span class="uap"><i></i><i></i><i></i></span>';
  const el = document.createElement("div");
  el.className = "intro"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Pembukaan SIBRERIA");
  el.innerHTML = `<div class="tirai a"></div><div class="tirai b"></div><div class="cahaya"></div><div class="biji">${biji}</div>
    <div class="isi"><div class="lingkar">${uap}<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" pathLength="720"/></svg><div class="cakram"><img src="img/logo.png" alt=""></div></div>
    <h2>${kata}</h2><div class="kata">${tag}</div></div>
    <div class="bawah"><div class="pers"><b>0</b>%</div><button class="lewati" type="button">Lewati</button></div>`;
  body.prepend(el); body.classList.add("kunci");
  const ring = el.querySelector("circle"), angka = el.querySelector(".pers b");
  let selesai = false, mulai = performance.now();
  const DUR = 3800;
  function tutup() {
    if (selesai) return; selesai = true;
    try { sessionStorage.setItem("intro-sibreria", "1"); } catch (e) {}
    el.classList.add("selesai");
    setTimeout(() => { body.classList.remove("kunci"); siap(); }, 500);
    setTimeout(() => el.remove(), 1700);
  }
  (function f(t) {
    if (selesai) return;
    const p = Math.min((t - mulai) / DUR, 1), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    ring.style.strokeDashoffset = 720 * (1 - e); angka.textContent = Math.round(e * 100);
    if (p < 1) requestAnimationFrame(f); else setTimeout(tutup, 300);
  })(mulai);
  el.querySelector(".lewati").addEventListener("click", tutup);
  addEventListener("keydown", e => { if (e.key === "Escape") tutup(); });
})();

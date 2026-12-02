// Tahun otomatis
document.getElementById("tahun").textContent = new Date().getFullYear();

// Menu HP
const btn = document.getElementById("menuBtn"), nav = document.getElementById("nav");
btn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false");
}));

// Cahaya mengikuti kursor
window.addEventListener("pointermove", e => {
  document.documentElement.style.setProperty("--mx", e.clientX + "px");
  document.documentElement.style.setProperty("--my", e.clientY + "px");
});

// Spotlight pada kartu
document.querySelectorAll(".card").forEach(c => {
  c.addEventListener("pointermove", e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--x", (e.clientX - r.left) + "px");
    c.style.setProperty("--y", (e.clientY - r.top) + "px");
  });
});

// Muncul saat di-scroll
const io = new IntersectionObserver(items => items.forEach(i => {
  if (i.isIntersecting) { i.target.classList.add("show"); io.unobserve(i.target); }
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Efek mengetik (ubah daftar peran sesuai keinginan)
const roles = ["FiveM Server Enthusiast", "Web Developer Pemula", "Mahasiswa yang Penasaran"];
const out = document.getElementById("typed");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (still) { out.textContent = roles[0]; }
else {
  let r = 0, c = 0, del = false;
  (function tick() {
    const word = roles[r];
    out.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 75);
  })();
}

const on = (sel, ev, fn) => { const el = document.querySelector(sel); if (el) el.addEventListener(ev, fn); };
const EMAIL = "stefanmilic77@gmail.com";
const $ = s => document.querySelector(s);
const byId = Object.fromEntries(PROIZVODI.map(p => [p.id, p]));
const din = n => n.toLocaleString("sr-RS") + " din";
const price = p => p.cena == null ? "Cena na upit" : din(p.cena);
let cart = {};
try {
  const saved = JSON.parse(localStorage.getItem("minigym-korpa")) || {};
  for (const [id, q] of Object.entries(saved)) if (byId[id] && q > 0) cart[id] = q;
} catch (e) { }

const plain = s => s.toLowerCase().replace(/đ/g, "dj").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let category = "sve", shown = [], current = 0;
const observer = new IntersectionObserver(es => {
  let step = 0;
  es.forEach(e => {
    if (e.isIntersecting) {
      if (!still) e.target.style.transitionDelay = `${Math.min(step++ * 55, 220)}ms`;
      e.target.classList.add("seen");
      setTimeout(() => { e.target.style.transitionDelay = ""; }, 700);
      observer.unobserve(e.target);
    }
  });
}, { threshold: .08 });
document.documentElement.classList.add("js");

function renderGrid() {
  if (!$("#grid")) return;
  const q = plain($("#search").value.trim()), sort = $("#sort").value;
  shown = PROIZVODI.filter(p => (category === "sve" || p.kategorija === category) && plain(p.naziv).includes(q));
  if (sort === "az") shown.sort((a, b) => a.naziv.localeCompare(b.naziv, "sr-Latn"));
  if (sort === "up") shown.sort((a, b) => (a.cena ?? Infinity) - (b.cena ?? Infinity));
  if (sort === "down") shown.sort((a, b) => (b.cena ?? -1) - (a.cena ?? -1));
  $("#grid").innerHTML = shown.map(p => `
    <li class="reveal"><button class="pic" data-view="${p.id}" aria-label="Uvećaj: ${p.naziv}"><img src="${p.slika}" alt="${p.naziv}" loading="lazy"></button>
    <div class="info"><h2>${p.naziv}</h2><span class="price">${price(p)}</span>
    <button data-add="${p.id}">Dodaj u korpu</button></div></li>`).join("");
  document.querySelectorAll("#grid .reveal").forEach(x => observer.observe(x));
  $("#none").hidden = shown.length > 0;
}
function view(i) {
  current = (i + shown.length) % shown.length;
  const p = shown[current];
  $("#v-img").src = p.slika; $("#v-img").alt = p.naziv;
  $("#v-name").textContent = p.naziv; $("#v-price").textContent = price(p);
  $("#v-add").dataset.add = p.id;
  if (!$("#product").open) $("#product").showModal();
}
function fly(id, from) {
  const badge = $("#open");
  const done = () => { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); };
  if (still || from.closest("dialog")) return done();
  const a = from.getBoundingClientRect(), b = badge.getBoundingClientRect();
  const img = Object.assign(new Image(), { src: byId[id].slika, className: "fly", alt: "" });
  img.style.left = a.left + a.width / 2 - 40 + "px"; img.style.top = a.top - 40 + "px";
  document.body.append(img);
  img.animate([{}, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top - a.top + 20}px) scale(.2)`, opacity: .4 }],
    { duration: 700, easing: "cubic-bezier(.5,0,.7,.4)" }).onfinish = () => { img.remove(); done(); };
}
function totalText() {
  const lines = Object.entries(cart);
  if (!lines.length) return "";
  const sum = lines.reduce((s, [id, q]) => s + (byId[id].cena || 0) * q, 0);
  if (lines.some(([id]) => byId[id].cena == null))
    return sum ? `Ukupno: ${din(sum)} + proizvodi sa cenom na upit` : "Cenu potvrđujemo pre slanja";
  return `Ukupno: ${din(sum)} (bez dostave)`;
}
function renderCart() {
  const lines = Object.entries(cart);
  $("#count").textContent = lines.reduce((s, [, q]) => s + q, 0);
  $("#items").innerHTML = lines.map(([id, q]) => `
    <div class="row"><img src="${byId[id].slika}" alt="">
    <div>${byId[id].naziv}<br><small>${price(byId[id])}</small></div>
    <div class="qty"><button data-step="-1" data-id="${id}" aria-label="Smanji količinu">−</button><b>${q}</b>
    <button data-step="1" data-id="${id}" aria-label="Povećaj količinu">+</button></div></div>`).join("");
  $("#total").textContent = totalText();
  syncEditing();
  $("#empty").hidden = lines.length > 0;
  $("#order").hidden = lines.length === 0;
  try { localStorage.setItem("minigym-korpa", JSON.stringify(cart)); } catch (e) { }
}
function change(id, d) {
  cart[id] = (cart[id] || 0) + d;
  if (cart[id] <= 0) delete cart[id];
  $("#msg").textContent = "";
  renderCart();
}
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.view) view(shown.findIndex(p => p.id === b.dataset.view));
  if (b.dataset.add) {
    fly(b.dataset.add, b);
    change(b.dataset.add, 1);
    b.textContent = "Dodato u korpu";
    setTimeout(() => b.textContent = "Dodaj u korpu", 1200);
  }
  if (b.dataset.step) change(b.dataset.id, +b.dataset.step);
  if (b.dataset.cat) {
    document.querySelectorAll("[data-cat]").forEach(x => x.setAttribute("aria-pressed", x === b));
    category = b.dataset.cat;
    renderGrid();
  }
});
$("#open").onclick = () => $("#cart").showModal();
$("#close").onclick = () => $("#cart").close();

async function send(data) {
  const r = await fetch("https://formsubmit.co/ajax/" + EMAIL, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(data)
  });
  const res = await r.json();
  if (!r.ok || String(res.success) !== "true") throw new Error(res.message);
}
$("#order").addEventListener("submit", async e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  if (f._honey) return;
  const list = Object.entries(cart).map(([id, q]) => `${q} x ${byId[id].naziv} (${price(byId[id])})`).join("\n");
  const no = editing()?.no ?? newNo();
  const data = {
    _subject: (editing() ? "IZMENA porudžbine " : "Nova porudžbina ") + no + ": " + f.ime,
    "Broj porudžbine": no,
    _template: "table",
    "Ime i prezime": f.ime, "Telefon": f.telefon, "Adresa": f.adresa, "Grad": f.grad,
    "Napomena": f.napomena || "-", "Porudžbina": list, "Iznos": totalText()
  };
  if (f.email) data.email = f.email;
  const btn = $("#send");
  btn.disabled = true; btn.textContent = "Šaljem…";
  $("#msg").textContent = "";
  try {
    await send(data);
    saveOrder(no, { ...cart }, f);
    cart = {}; e.target.reset(); renderCart();
    $("#empty").hidden = true;
    $("#msg").textContent = `Porudžbina ${no} je poslata. Javićemo ti se uskoro. Izmena i otkazivanje su na stranici „Moja porudžbina“.`;
  } catch (err) {
    const text = `Porudžbina ${no}\n${list}\n\nIme: ${f.ime}\nTelefon: ${f.telefon}\nAdresa: ${f.adresa}, ${f.grad}\nNapomena: ${f.napomena || "-"}`;
    $("#msg").innerHTML = `Porudžbina nije poslata. Korpa je sačuvana: pošalji porudžbinu imejlom ili nas pozovi.<br>
      <a class="btn" href="mailto:${EMAIL}?subject=${encodeURIComponent("Porudžbina Mini Gym")}&body=${encodeURIComponent(text)}">Pošalji imejlom</a>
      <a class="btn" href="tel:+381640608859">Pozovi 064 060 8859</a>`;
  }
  btn.disabled = false; syncEditing();
});
if (!PROIZVODI.some(p => p.cena != null)) document.querySelectorAll('[value=up],[value=down]').forEach(o => o.remove());
on("#search", "input", renderGrid);
on("#sort", "change", renderGrid);
on("#v-close", "click", () => $("#product").close());
on("#v-prev", "click", () => view(current - 1));
on("#v-next", "click", () => view(current + 1));
on("#product", "keydown", e => {
  if (e.key === "ArrowLeft") view(current - 1);
  if (e.key === "ArrowRight") view(current + 1);
});
document.querySelectorAll("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));

const thumbs = PROIZVODI.filter(p => p.kategorija === "privesci").slice(0, 14).map(p => `<img src="${p.slika}" alt="">`).join("");
if ($("#strip")) $("#strip").innerHTML = thumbs + thumbs;

const slides = document.querySelectorAll(".hero figure img");
let slide = 0;
if (!still && slides.length) setInterval(() => {
  slides[slide].classList.remove("on");
  slide = (slide + 1) % slides.length;
  slides[slide].classList.add("on");
}, 3500);

const menu = $("#menu"), burger = $("#burger");
const setMenu = open => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
burger.onclick = () => setMenu(!menu.classList.contains("open"));
menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });

const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.transform = `scaleX(${max ? scrollY / max : 0})`;
  $("#up").hidden = scrollY < 600;
};
addEventListener("scroll", onScroll, { passive: true });
$("#up").onclick = () => scrollTo({ top: 0 });
$("#year").textContent = new Date().getFullYear();

on("#contact", "submit", async e => {
  e.preventDefault();
  const form = e.target, f = Object.fromEntries(new FormData(form)), btn = form.querySelector("button");
  if (f._honey) return;
  btn.disabled = true; btn.textContent = "Šaljem…";
  try {
    await send({ _subject: "Poruka sa sajta Mini Gym: " + f.ime, _template: "table", "Ime": f.ime, "Kontakt": f.kontakt, "Poruka": f.poruka });
    form.reset();
    $("#contact-msg").textContent = "Poruka je poslata. Javićemo ti se uskoro.";
  } catch (err) {
    $("#contact-msg").textContent = "Poruka nije poslata. Pozovi 064 060 8859 ili piši na " + EMAIL + ".";
  }
  btn.disabled = false; btn.textContent = "Pošalji poruku";
});

const k = new URLSearchParams(location.search).get("k");
const chosen = k && document.querySelector(`[data-cat="${CSS.escape(k)}"]`);
if (chosen) {
  category = k;
  document.querySelectorAll("[data-cat]").forEach(x => x.setAttribute("aria-pressed", x === chosen));
}

/* ---------- porudžbine: izmena i otkazivanje ---------- */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
};
const KEY = "minigym-porudzbine", EDIT = "minigym-izmena";
const orders = () => store.get(KEY, []);
const editing = () => store.get(EDIT, null);
const newNo = () => "MG-" + new Date().toISOString().slice(2, 10).replaceAll("-", "") + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
const itemsText = items => Object.entries(items).filter(([id]) => byId[id]).map(([id, q]) => `${q} x ${byId[id].naziv} (${price(byId[id])})`).join("\n");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function saveOrder(no, items, f) {
  const list = orders().filter(o => o.no !== no);
  list.unshift({ no, items, f, date: new Date().toLocaleDateString("sr-Latn-RS"), status: editing() ? "Izmena poslata, čeka potvrdu" : "Poslata, čeka potvrdu" });
  store.set(KEY, list.slice(0, 10));
  store.set(EDIT, null);
  renderOrders();
}
function syncEditing() {
  const e = editing();
  $("#editing").hidden = !e;
  if (e) $("#editing-no").textContent = e.no;
  $("#send").textContent = e ? "Pošalji izmenu" : "Pošalji porudžbinu";
}
function startEdit(no) {
  const o = orders().find(x => x.no === no);
  if (!o) return;
  store.set(EDIT, { no, backup: editing()?.backup ?? cart });
  cart = { ...o.items };
  for (const [k, v] of Object.entries(o.f)) if ($("#order").elements[k]) $("#order").elements[k].value = v;
  $("#msg").textContent = "";
  renderCart();
  $("#cart").showModal();
}
function stopEdit() {
  cart = editing()?.backup ?? {};
  store.set(EDIT, null);
  $("#order").reset();
  renderCart();
  $("#cart").close();
}
function renderOrders() {
  const box = $("#orders");
  if (!box) return;
  const list = orders();
  $("#forget").hidden = !list.length;
  box.innerHTML = list.length ? list.map(o => `
    <article class="order"><h3>${esc(o.no)}</h3>
    <p class="meta">${esc(o.date)} ${esc(o.status)}</p>
    <p class="lines">${esc(itemsText(o.items))}</p>
    ${o.cancelled ? "" : `<div class="acts"><button data-edit="${esc(o.no)}">Izmeni</button><button data-cancel="${esc(o.no)}" class="red">Otkaži</button></div>`}
    </article>`).join("")
    : `<p class="empty-orders">Na ovom uređaju još nema sačuvanih porudžbina. Ako si poručio sa drugog telefona ili računara, popuni formu ispod.</p>`;
}
async function cancelOrder(btn) {
  if (!btn.dataset.sure) {
    btn.dataset.sure = "1"; btn.textContent = "Klikni još jednom za otkazivanje";
    return;
  }
  const list = orders(), o = list.find(x => x.no === btn.dataset.cancel);
  btn.disabled = true; btn.textContent = "Šaljem…";
  try {
    await send({ _subject: `OTKAZIVANJE porudžbine ${o.no}: ${o.f.ime}`, _template: "table", "Broj porudžbine": o.no, "Ime i prezime": o.f.ime, "Telefon": o.f.telefon, "Porudžbina": itemsText(o.items) });
    $("#orders-msg").textContent = "";
    o.cancelled = true; o.status = "Zahtev za otkazivanje poslat, čeka potvrdu";
    store.set(KEY, list);
    if (editing()?.no === o.no) stopEdit();
    renderOrders();
  } catch (e) {
    btn.disabled = false; delete btn.dataset.sure; btn.textContent = "Otkaži";
    $("#orders-msg").textContent = `Zahtev nije poslat. Pozovi 064 060 8859 i reci broj porudžbine ${o.no}.`;
  }
}
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.edit) startEdit(b.dataset.edit);
  if (b.dataset.cancel) cancelOrder(b);
  if (b.id === "stop-edit") stopEdit();
  if (b.id === "forget") { store.set(KEY, []); renderOrders(); }
});
on("#change", "submit", async e => {
  e.preventDefault();
  const form = e.target, f = Object.fromEntries(new FormData(form)), btn = form.querySelector("button");
  if (f._honey) return;
  btn.disabled = true; btn.textContent = "Šaljem…";
  try {
    await send({ _subject: `${f.vrsta.toUpperCase()} porudžbine: ${f.ime}`, _template: "table", "Zahtev": f.vrsta, "Broj porudžbine": f.broj || "-", "Ime i prezime": f.ime, "Telefon": f.telefon, "Detalji": f.detalji || "-" });
    form.reset();
    $("#change-msg").textContent = "Zahtev je poslat. Javićemo ti se da ga potvrdimo.";
  } catch (err) {
    $("#change-msg").textContent = "Zahtev nije poslat. Pozovi 064 060 8859.";
  }
  btn.disabled = false; btn.textContent = "Pošalji zahtev";
});
renderOrders();
syncEditing();

const featured = $("#featured");
if (featured) featured.innerHTML = ["klupa", "tegovi-boja", "gym-rat", "girje", "poklon", "hex", "srce", "magnezijum-tecni"].map(id => byId[id]).filter(Boolean).map(p => `
  <li class="reveal"><img src="${p.slika}" alt="${p.naziv}" loading="lazy"><div class="info"><h3>${p.naziv}</h3><span class="price">${price(p)}</span><button data-add="${p.id}">Dodaj u korpu</button></div></li>`).join("");
renderGrid();
renderCart();
document.querySelectorAll(".reveal:not(#grid .reveal)").forEach(x => observer.observe(x));
onScroll();

/* Glatki prelaz na interne stranice uz siguran fallback */
document.addEventListener("click", e => {
  if (still || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest("a[href]");
  if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
  const raw = a.getAttribute("href");
  if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("tel:")) return;
  let url;
  try { url = new URL(a.href, location.href); } catch { return; }
  if (url.origin !== location.origin) return;
  if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
  e.preventDefault();
  document.body.classList.add("is-leaving");
  const go = () => { location.href = url.href; };
  const timer = setTimeout(go, 200);
  document.body.addEventListener("transitionend", ev => {
    if (ev.target === document.body) { clearTimeout(timer); go(); }
  }, { once: true });
});
addEventListener("pageshow", () => document.body.classList.remove("is-leaving"));

/* Automatski BASE prefiks (/mini-gym na GitHub Pages-u ili "" na root domenu) */
const BASE = location.pathname.startsWith("/mini-gym") ? "/mini-gym" : "";

if (BASE) {
  document.querySelectorAll('link[href^="/"], script[src^="/"], img[src^="/"]').forEach(el => {
    const attr = el.hasAttribute("href") ? "href" : "src";
    const val = el.getAttribute(attr);
    if (val && !val.startsWith(BASE + "/")) {
      el.setAttribute(attr, BASE + val);
    }
  });
}

/* Osiguraj da linkovi na početnu vode na BASE + "/" (npr. /mini-gym/ ili /), a podstranice imaju "/" na kraju */
document.querySelectorAll("a[href]").forEach(a => {
  const raw = a.getAttribute("href");
  if (!raw || raw.startsWith("#") || raw.startsWith("http") || raw.startsWith("mailto:") || raw.startsWith("tel:")) return;
  let clean = raw.startsWith(BASE) ? raw.slice(BASE.length) || "/" : raw;
  if (clean === "/") {
    a.setAttribute("href", (BASE || "") + "/");
  } else {
    if (!clean.startsWith("/")) clean = "/" + clean;
    if (!clean.endsWith("/")) clean += "/";
    a.setAttribute("href", BASE + clean);
  }
});
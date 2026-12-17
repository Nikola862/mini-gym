const on = (sel, ev, fn) => { const el = document.querySelector(sel); if (el) el.addEventListener(ev, fn); };
const EMAIL = "stefanmilic77@gmail.com";
const $ = s => document.querySelector(s);
const byId = Object.fromEntries(PROIZVODI.map(p => [p.id, p]));
const din = (n, perPiece = false) => n.toLocaleString("sr-RS") + " din" + (perPiece ? "/komad" : "");
const imgSrc = s => String(s || "").replace(/^\/+/, "");

// Odabrana boja, varijanta, indeks slike u galeriji i tekst gravure po id-u proizvoda
const selectedColor = {};
const selectedVariant = {};
const selectedImgIdx = {};
const engravingText = {};

function getGalleryImages(p, colorName, variantName) {
  if (!p) return [];
  const list = [];
  const pushUnique = s => {
    const clean = imgSrc(s);
    if (clean && !list.includes(clean)) list.push(clean);
  };

  if (Array.isArray(p.slike) && p.slike.length) {
    p.slike.forEach(pushUnique);
  }
  if (Array.isArray(p.varijante) && p.varijante.length) {
    const curVar = getVariantObj(p, variantName ?? selectedVariant[p.id]);
    if (curVar?.slika) pushUnique(curVar.slika);
    p.varijante.forEach(v => pushUnique(v.slika));
  }

  const col = getColorObj(p, colorName ?? selectedColor[p.id]);
  if (Array.isArray(p.boje) && p.boje.length && col?.slika) {
    pushUnique(col.slika);
    p.boje.forEach(b => pushUnique(b.slika));
  }

  pushUnique(p.slika);
  return list;
}

PROIZVODI.forEach(p => {
  if (Array.isArray(p.boje) && p.boje.length) {
    selectedColor[p.id] = p.boje[0].naziv;
  }
  if (Array.isArray(p.varijante) && p.varijante.length) {
    selectedVariant[p.id] = p.varijante[0].naziv;
  }
  selectedImgIdx[p.id] = 0;
  if (p.gravura) {
    engravingText[p.id] = "";
  }
});

function getColorObj(p, colorName) {
  if (!p || !Array.isArray(p.boje) || !p.boje.length) return null;
  return p.boje.find(b => b.naziv === colorName) || p.boje[0];
}

function getVariantObj(p, variantName) {
  if (!p || !Array.isArray(p.varijante) || !p.varijante.length) return null;
  return p.varijante.find(v => v.naziv === variantName) || p.varijante[0];
}

function getActivePrice(p, variantName) {
  const v = getVariantObj(p, variantName ?? selectedVariant[p?.id]);
  const val = v ? v.cena : p?.cena;
  const perPiece = Boolean(v?.poKomadu ?? p?.poKomadu);
  return val == null ? "Cena na upit" : din(val, perPiece);
}

function getRawPrice(p, variantName) {
  const v = getVariantObj(p, variantName ?? selectedVariant[p?.id]);
  return v ? (v.cena || 0) : (p?.cena || 0);
}

function isPriceOnRequest(p, variantName) {
  const v = getVariantObj(p, variantName ?? selectedVariant[p?.id]);
  const val = v ? v.cena : p?.cena;
  return val == null;
}

function priceClass(p, variantName) {
  return isPriceOnRequest(p, variantName) ? "price is-request" : "price is-fixed";
}

function getProductImg(p, colorName, variantName, forceIdx) {
  if (!p) return "";
  const gallery = getGalleryImages(p, colorName, variantName);
  if (!gallery.length) return imgSrc(p.slika);

  if (typeof forceIdx === "number") {
    const idx = ((forceIdx % gallery.length) + gallery.length) % gallery.length;
    selectedImgIdx[p.id] = idx;
    return gallery[idx];
  }

  if (variantName && Array.isArray(p.varijante) && p.varijante.length) {
    const v = getVariantObj(p, variantName);
    if (v?.slika) {
      const vSrc = imgSrc(v.slika);
      const foundIdx = gallery.indexOf(vSrc);
      if (foundIdx !== -1) {
        selectedImgIdx[p.id] = foundIdx;
        return vSrc;
      }
    }
  }

  const col = getColorObj(p, colorName ?? selectedColor[p.id]);
  if (colorName && Array.isArray(p.boje) && p.boje.length && col?.slika) {
    const colSrc = imgSrc(col.slika);
    const foundIdx = gallery.indexOf(colSrc);
    if (foundIdx !== -1) {
      selectedImgIdx[p.id] = foundIdx;
      return colSrc;
    }
  }

  const curIdx = ((selectedImgIdx[p.id] || 0) % gallery.length + gallery.length) % gallery.length;
  selectedImgIdx[p.id] = curIdx;
  return gallery[curIdx];
}

// Korpa čuva količinu po ključu: id::Boja::Varijanta::Gravura
let cart = {};
try {
  const saved = JSON.parse(localStorage.getItem("minigym-korpa")) || {};
  for (const [key, q] of Object.entries(saved)) {
    const [id] = String(key).split("::");
    if (byId[id] && q > 0) cart[key] = q;
  }
} catch (e) { }

const parseKey = key => {
  const parts = String(key).split("::");
  return {
    id: parts[0],
    color: parts[1] || null,
    variant: parts[2] || null,
    engraving: parts[3] || ""
  };
};

const makeKey = (id, color, variant, engraving) =>
  `${id}::${color || ""}::${variant || ""}::${(engraving || "").trim()}`;

function displayName(p, color, variant, engraving) {
  const extras = [];
  if (variant) extras.push(variant);
  if (color) extras.push(color);
  if (engraving) extras.push(`gravura: "${engraving}"`);
  return extras.length ? `${p.naziv} (${extras.join(", ")})` : p.naziv;
}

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

function mediaArrowsMarkup(p, scope) {
  const gallery = getGalleryImages(p);
  if (gallery.length <= 1) return "";
  const attrId = scope === "modal" ? "data-modal-slide-id" : "data-slide-id";
  const attrDir = scope === "modal" ? "data-modal-slide-dir" : "data-slide-dir";
  const idx = ((selectedImgIdx[p.id] || 0) % gallery.length + gallery.length) % gallery.length;
  return `
    <div class="media-arrows" aria-label="Promena slike za ${p.naziv}">
      <button type="button" class="img-arrow img-prev" ${attrId}="${p.id}" ${attrDir}="-1" aria-label="Prethodna slika">‹</button>
      <span class="img-counter">${idx + 1}/${gallery.length}</span>
      <button type="button" class="img-arrow img-next" ${attrId}="${p.id}" ${attrDir}="1" aria-label="Sledeća slika">›</button>
    </div>`;
}

function swatchesMarkup(p, activeColor, scope) {
  if (!Array.isArray(p.boje) || !p.boje.length) return "";
  const attrId = scope === "modal" ? "data-modal-color-id" : "data-swatch-id";
  const attrCol = scope === "modal" ? "data-modal-color" : "data-swatch-color";
  return `
    <div class="opt-group">
      <span class="opt-label">${p.gravura ? "Boja pločice" : "Boja"}</span>
      <div class="swatches" role="group" aria-label="Izbor boje za ${p.naziv}">
        ${p.boje.map(b => `
          <button type="button" class="swatch-btn" ${attrId}="${p.id}" ${attrCol}="${b.naziv}" aria-pressed="${b.naziv === activeColor}" title="${b.naziv}">
            <span class="swatch-dot" style="background:${b.kod}"></span>
            <span>${b.naziv}</span>
          </button>`).join("")}
      </div>
    </div>`;
}

function variantsMarkup(p, activeVariant, scope) {
  if (!Array.isArray(p.varijante) || !p.varijante.length) return "";
  const attrId = scope === "modal" ? "data-modal-var-id" : "data-var-id";
  const attrVal = scope === "modal" ? "data-modal-var" : "data-var-name";
  const hideVarPrice = Boolean(p.sakrijCenuVarijanti);
  return `
    <div class="opt-group">
      <span class="opt-label">Izbor modela</span>
      <div class="variants" role="group" aria-label="Izbor opcije za ${p.naziv}">
        ${p.varijante.map(v => {
    const showPrice = !(hideVarPrice || v.sakrijCenu);
    const label = showPrice
      ? `${v.naziv} (${din(v.cena, Boolean(v.poKomadu ?? p.poKomadu))})`
      : v.naziv;
    return `
          <button type="button" class="var-btn" ${attrId}="${p.id}" ${attrVal}="${v.naziv}" aria-pressed="${v.naziv === activeVariant}">
            ${label}
          </button>`;
  }).join("")}
      </div>
    </div>`;
}

function engravingMarkup(p, scope) {
  if (!p.gravura) return "";
  const val = esc(engravingText[p.id] || "");
  const attrId = scope === "modal" ? "data-modal-gravura-id" : "data-gravura-id";
  return `
    <label class="gravura-box">
      <span class="opt-label">Tekst gravure (PR, ime ili po želji)</span>
      <input type="text" maxlength="45" placeholder="Npr. PR 140 kg / Marko" value="${val}" ${attrId}="${p.id}">
    </label>`;
}

function renderGrid() {
  if (!$("#grid")) return;
  const q = plain($("#search").value.trim()), sort = $("#sort").value;
  shown = PROIZVODI.filter(p => (category === "sve" || p.kategorija === category) && plain(p.naziv).includes(q));
  if (sort === "az") shown.sort((a, b) => a.naziv.localeCompare(b.naziv, "sr-Latn"));
  if (sort === "up") shown.sort((a, b) => (getRawPrice(a) || Infinity) - (getRawPrice(b) || Infinity));
  if (sort === "down") shown.sort((a, b) => (getRawPrice(b) || -1) - (getRawPrice(a) || -1));
  $("#grid").innerHTML = shown.map(p => {
    const activeColor = selectedColor[p.id] || null;
    const activeVariant = selectedVariant[p.id] || null;
    const src = getProductImg(p, activeColor, activeVariant);
    return `
      <li class="reveal" data-prod-card="${p.id}">
        <div class="media-wrap">
          <button type="button" class="pic" data-view="${p.id}" aria-label="Uvećaj: ${p.naziv}">
            <img src="${src}" alt="${displayName(p, activeColor, activeVariant, engravingText[p.id])}">
          </button>
          ${mediaArrowsMarkup(p, "card")}
        </div>
        <div class="info">
          <div class="prod-head">
            <h2>${p.naziv}</h2>
            <span class="${priceClass(p, activeVariant)}">${getActivePrice(p, activeVariant)}</span>
          </div>
          <div class="prod-opts">
            ${variantsMarkup(p, activeVariant, "card")}
            ${swatchesMarkup(p, activeColor, "card")}
            ${engravingMarkup(p, "card")}
          </div>
          <button type="button" class="add-btn" data-add="${p.id}">Dodaj u korpu</button>
        </div>
      </li>`;
  }).join("");
  document.querySelectorAll("#grid .reveal").forEach(x => observer.observe(x));
  $("#none").hidden = shown.length > 0;
}

function ensureModalMediaFrame() {
  const vImg = $("#v-img");
  if (!vImg) return null;
  let frame = vImg.closest(".modal-media-wrap");
  if (!frame) {
    frame = document.createElement("div");
    frame.className = "media-wrap modal-media-wrap";
    vImg.parentNode.insertBefore(frame, vImg);
    frame.appendChild(vImg);
  }
  return frame;
}

function renderModalOptions(p) {
  let varBox = $("#v-variants");
  if (!varBox && $("#v-price")) {
    varBox = document.createElement("div");
    varBox.id = "v-variants";
    $("#v-price").insertAdjacentElement("afterend", varBox);
  }
  if (varBox) {
    if (Array.isArray(p.varijante) && p.varijante.length) {
      const activeVariant = selectedVariant[p.id] || p.varijante[0].naziv;
      selectedVariant[p.id] = activeVariant;
      varBox.hidden = false;
      varBox.innerHTML = variantsMarkup(p, activeVariant, "modal");
    } else {
      varBox.innerHTML = "";
      varBox.hidden = true;
    }
  }

  let colorBox = $("#v-colors");
  const anchor = varBox && !varBox.hidden ? varBox : $("#v-price");
  if (!colorBox && anchor) {
    colorBox = document.createElement("div");
    colorBox.id = "v-colors";
    anchor.insertAdjacentElement("afterend", colorBox);
  }
  if (colorBox) {
    if (Array.isArray(p.boje) && p.boje.length) {
      const activeColor = selectedColor[p.id] || p.boje[0].naziv;
      selectedColor[p.id] = activeColor;
      colorBox.hidden = false;
      colorBox.innerHTML = swatchesMarkup(p, activeColor, "modal");
    } else {
      colorBox.innerHTML = "";
      colorBox.hidden = true;
    }
  }

  let gravBox = $("#v-gravura");
  const gravAnchor = colorBox && !colorBox.hidden ? colorBox : (varBox && !varBox.hidden ? varBox : $("#v-price"));
  if (!gravBox && gravAnchor) {
    gravBox = document.createElement("div");
    gravBox.id = "v-gravura";
    gravAnchor.insertAdjacentElement("afterend", gravBox);
  }
  if (gravBox) {
    if (p.gravura) {
      gravBox.hidden = false;
      gravBox.innerHTML = engravingMarkup(p, "modal");
    } else {
      gravBox.innerHTML = "";
      gravBox.hidden = true;
    }
  }

  const frame = ensureModalMediaFrame();
  if (frame) {
    let mArrows = frame.querySelector("#v-media-arrows");
    if (!mArrows) {
      mArrows = document.createElement("div");
      mArrows.id = "v-media-arrows";
      frame.appendChild(mArrows);
    }
    const arrowsHtml = mediaArrowsMarkup(p, "modal");
    mArrows.innerHTML = arrowsHtml;
    mArrows.hidden = !arrowsHtml;
  }
}

function view(i) {
  if (!shown.length) return;
  current = (i + shown.length) % shown.length;
  const p = shown[current];
  const activeColor = selectedColor[p.id] || (p.boje && p.boje[0]?.naziv) || null;
  const activeVariant = selectedVariant[p.id] || (p.varijante && p.varijante[0]?.naziv) || null;
  ensureModalMediaFrame();
  const vImg = $("#v-img");
  if (vImg) {
    vImg.removeAttribute("loading");
    vImg.src = getProductImg(p, activeColor, activeVariant);
    vImg.alt = displayName(p, activeColor, activeVariant, engravingText[p.id]);
  }
  if ($("#v-name")) $("#v-name").textContent = p.naziv;
  if ($("#v-price")) {
    $("#v-price").textContent = getActivePrice(p, activeVariant);
    $("#v-price").className = priceClass(p, activeVariant);
  }
  if ($("#v-add")) $("#v-add").dataset.add = p.id;
  renderModalOptions(p);
  if ($("#product") && !$("#product").open) $("#product").showModal();
}

function fly(key, from) {
  const { id, color, variant } = parseKey(key);
  const p = byId[id];
  if (!p) return;
  const badge = $("#open");
  const done = () => { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); };
  if (still || !from || from.closest("dialog")) return done();
  const a = from.getBoundingClientRect(), b = badge.getBoundingClientRect();
  const img = Object.assign(new Image(), { src: getProductImg(p, color, variant), className: "fly", alt: "" });
  img.style.left = a.left + a.width / 2 - 40 + "px"; img.style.top = a.top - 40 + "px";
  document.body.append(img);
  img.animate([{}, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top - a.top + 20}px) scale(.2)`, opacity: .4 }],
    { duration: 700, easing: "cubic-bezier(.5,0,.7,.4)" }).onfinish = () => { img.remove(); done(); };
}

function totalText() {
  const lines = Object.entries(cart);
  if (!lines.length) return "";
  const sum = lines.reduce((s, [key, q]) => {
    const { id, variant } = parseKey(key);
    return s + getRawPrice(byId[id], variant) * q;
  }, 0);
  if (lines.some(([key]) => {
    const { id, variant } = parseKey(key);
    return isPriceOnRequest(byId[id], variant);
  })) {
    return sum ? `Ukupno: ${din(sum)} + proizvodi sa cenom na upit` : "Cenu potvrđujemo pre slanja";
  }
  return `Ukupno: ${din(sum)} (bez dostave)`;
}

function renderCart() {
  const lines = Object.entries(cart);
  $("#count").textContent = lines.reduce((s, [, q]) => s + q, 0);
  $("#items").innerHTML = lines.map(([key, q]) => {
    const { id, color, variant, engraving } = parseKey(key);
    const p = byId[id];
    if (!p) return "";
    return `
      <div class="row">
        <img src="${getProductImg(p, color, variant)}" alt="">
        <div>${displayName(p, color, variant, engraving)}<br><small class="${priceClass(p, variant)}">${getActivePrice(p, variant)}</small></div>
        <div class="qty">
          <button type="button" data-step="-1" data-id="${key}" aria-label="Smanji količinu">−</button>
          <b>${q}</b>
          <button type="button" data-step="1" data-id="${key}" aria-label="Povećaj količinu">+</button>
        </div>
      </div>`;
  }).join("");
  $("#total").textContent = totalText();
  syncEditing();
  $("#empty").hidden = lines.length > 0;
  $("#order").hidden = lines.length === 0;
  try { localStorage.setItem("minigym-korpa", JSON.stringify(cart)); } catch (e) { }
}

function change(key, d) {
  cart[key] = (cart[key] || 0) + d;
  if (cart[key] <= 0) delete cart[key];
  $("#msg").textContent = "";
  renderCart();
}

function syncProductStateEverywhere(prodId, forceIdx) {
  const p = byId[prodId];
  if (!p) return;
  const activeColor = selectedColor[prodId] || null;
  const activeVariant = selectedVariant[prodId] || null;
  const newSrc = getProductImg(p, activeColor, activeVariant, forceIdx);
  const newAlt = displayName(p, activeColor, activeVariant, engravingText[prodId]);
  const newPrice = getActivePrice(p, activeVariant);
  const newPriceCls = priceClass(p, activeVariant);

  const card = document.querySelector(`[data-prod-card="${CSS.escape(prodId)}"]`);
  if (card) {
    const cImg = card.querySelector("img");
    if (cImg) { cImg.src = newSrc; cImg.alt = newAlt; }
    const cPrice = card.querySelector(".price");
    if (cPrice) { cPrice.textContent = newPrice; cPrice.className = newPriceCls; }
    const counter = card.querySelector(".img-counter");
    const gallery = getGalleryImages(p, activeColor, activeVariant);
    if (counter && gallery.length) {
      counter.textContent = `${(selectedImgIdx[prodId] || 0) + 1}/${gallery.length}`;
    }
    card.querySelectorAll("[data-swatch-color]").forEach(btn => {
      btn.setAttribute("aria-pressed", btn.dataset.swatchColor === activeColor);
    });
    card.querySelectorAll("[data-var-name]").forEach(btn => {
      btn.setAttribute("aria-pressed", btn.dataset.varName === activeVariant);
    });
  }

  if ($("#v-add")?.dataset.add === prodId) {
    const vImg = $("#v-img");
    if (vImg) { vImg.src = newSrc; vImg.alt = newAlt; }
    if ($("#v-price")) { $("#v-price").textContent = newPrice; $("#v-price").className = newPriceCls; }
    const mCounter = $("#v-media-arrows .img-counter");
    const gallery = getGalleryImages(p, activeColor, activeVariant);
    if (mCounter && gallery.length) {
      mCounter.textContent = `${(selectedImgIdx[prodId] || 0) + 1}/${gallery.length}`;
    }
    document.querySelectorAll("[data-modal-color]").forEach(btn => {
      btn.setAttribute("aria-pressed", btn.dataset.modalColor === activeColor);
    });
    document.querySelectorAll("[data-modal-var]").forEach(btn => {
      btn.setAttribute("aria-pressed", btn.dataset.modalVar === activeVariant);
    });
  }
}

document.addEventListener("input", e => {
  const inp = e.target;
  if (inp.dataset.gravuraId) {
    engravingText[inp.dataset.gravuraId] = inp.value;
    const modalInp = document.querySelector(`[data-modal-gravura-id="${CSS.escape(inp.dataset.gravuraId)}"]`);
    if (modalInp && modalInp !== inp) modalInp.value = inp.value;
  } else if (inp.dataset.modalGravuraId) {
    engravingText[inp.dataset.modalGravuraId] = inp.value;
    const cardInp = document.querySelector(`[data-gravura-id="${CSS.escape(inp.dataset.modalGravuraId)}"]`);
    if (cardInp && cardInp !== inp) cardInp.value = inp.value;
  }
});

document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.slideDir) {
    const prodId = b.dataset.slideId;
    const nextIdx = (selectedImgIdx[prodId] || 0) + Number(b.dataset.slideDir);
    syncProductStateEverywhere(prodId, nextIdx);
    return;
  }
  if (b.dataset.modalSlideDir) {
    const prodId = b.dataset.modalSlideId;
    const nextIdx = (selectedImgIdx[prodId] || 0) + Number(b.dataset.modalSlideDir);
    syncProductStateEverywhere(prodId, nextIdx);
    return;
  }
  if (b.dataset.swatchColor) {
    selectedColor[b.dataset.swatchId] = b.dataset.swatchColor;
    syncProductStateEverywhere(b.dataset.swatchId, 0);
    return;
  }
  if (b.dataset.modalColor) {
    selectedColor[b.dataset.modalColorId] = b.dataset.modalColor;
    syncProductStateEverywhere(b.dataset.modalColorId, 0);
    return;
  }
  if (b.dataset.varName) {
    selectedVariant[b.dataset.varId] = b.dataset.varName;
    syncProductStateEverywhere(b.dataset.varId);
    return;
  }
  if (b.dataset.modalVar) {
    selectedVariant[b.dataset.modalVarId] = b.dataset.modalVar;
    syncProductStateEverywhere(b.dataset.modalVarId);
    return;
  }
  if (b.dataset.view) view(shown.findIndex(p => p.id === b.dataset.view));
  if (b.dataset.add) {
    const prodId = b.dataset.add;
    const p = byId[prodId];
    const color = p && Array.isArray(p.boje) && p.boje.length
      ? (selectedColor[prodId] || p.boje[0].naziv)
      : null;
    const variant = p && Array.isArray(p.varijante) && p.varijante.length
      ? (selectedVariant[prodId] || p.varijante[0].naziv)
      : null;
    const gravInput = document.querySelector(`[data-modal-gravura-id="${CSS.escape(prodId)}"]`)
      || document.querySelector(`[data-gravura-id="${CSS.escape(prodId)}"]`);
    const grav = p?.gravura ? (gravInput ? gravInput.value.trim() : (engravingText[prodId] || "").trim()) : "";
    const key = makeKey(prodId, color, variant, grav);
    fly(key, b);
    change(key, 1);
    const orig = b.textContent;
    b.textContent = "Dodato u korpu";
    setTimeout(() => b.textContent = orig || "Dodaj u korpu", 1200);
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
  const list = Object.entries(cart).map(([key, q]) => {
    const { id, color, variant, engraving } = parseKey(key);
    const p = byId[id];
    return `${q} x ${displayName(p, color, variant, engraving)} (${getActivePrice(p, variant)})`;
  }).join("\n");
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

if (!PROIZVODI.some(p => p.cena != null || (Array.isArray(p.varijante) && p.varijante.some(v => v.cena != null)))) {
  document.querySelectorAll('[value=up],[value=down]').forEach(o => o.remove());
}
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

const thumbs = PROIZVODI.filter(p => p.kategorija === "privesci").slice(0, 14).map(p => `<img src="${imgSrc(p.slika)}" alt="">`).join("");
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
if (burger && menu) {
  burger.onclick = () => setMenu(!menu.classList.contains("open"));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
}

const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  if ($("#progress")) $("#progress").style.transform = `scaleX(${max ? scrollY / max : 0})`;
  if ($("#up")) $("#up").hidden = scrollY < 600;
};
addEventListener("scroll", onScroll, { passive: true });
if ($("#up")) $("#up").onclick = () => scrollTo({ top: 0 });
if ($("#year")) $("#year").textContent = new Date().getFullYear();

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
const itemsText = items => Object.entries(items).filter(([key]) => byId[parseKey(key).id]).map(([key, q]) => {
  const { id, color, variant, engraving } = parseKey(key);
  const p = byId[id];
  return `${q} x ${displayName(p, color, variant, engraving)} (${getActivePrice(p, variant)})`;
}).join("\n");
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
  if ($("#editing")) $("#editing").hidden = !e;
  if (e && $("#editing-no")) $("#editing-no").textContent = e.no;
  if ($("#send")) $("#send").textContent = e ? "Pošalji izmenu" : "Pošalji porudžbinu";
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
  if ($("#forget")) $("#forget").hidden = !list.length;
  box.innerHTML = list.length ? list.map(o => `
    <article class="order"><h3>${esc(o.no)}</h3>
    <p class="meta">${esc(o.date)} ${esc(o.status)}</p>
    <p class="lines">${esc(itemsText(o.items))}</p>
    ${o.cancelled ? "" : `<div class="acts"><button type="button" data-edit="${esc(o.no)}">Izmeni</button><button type="button" data-cancel="${esc(o.no)}" class="red">Otkaži</button></div>`}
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
  <li class="reveal"><img src="${imgSrc(p.slika)}" alt="${p.naziv}" loading="lazy"><div class="info"><div class="prod-head"><h3>${p.naziv}</h3><span class="${priceClass(p)}">${getActivePrice(p)}</span></div><button type="button" class="add-btn" data-add="${p.id}">Dodaj u korpu</button></div></li>`).join("");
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

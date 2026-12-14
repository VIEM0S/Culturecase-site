// ══ DONNÉES STATIQUES ═══════════════════════════════════════════════════════
// Toutes les données viennent de Firestore (firebase-init.js).
// DS est initialisé vide — rempli dès que Firestore répond (~500ms).
const DS = [];

// stock réel par design × modèle — extrait du backup 31/05/2026
const STOCK_MAP = {
  D1: {
    "iPhone 12": 2,
    "iPhone 12 Pro Max": 0,
    "iPhone 13": 2,
    "iPhone 13 Pro": 1,
    "iPhone 13 Pro Max": 0,
    "iPhone 14": 1,
    "iPhone 14 Plus": 1,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 2,
    "iPhone 15": 1,
    "iPhone 15 Plus": 1,
    "iPhone 15 Pro": 0,
    "iPhone 15 Pro Max": 1,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 1,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 0,
    "iPhone 17 Pro": 5,
    "iPhone 17 Pro Max": 6,
  },
  D2: {
    "iPhone 12": 1,
    "iPhone 12 Pro Max": 1,
    "iPhone 13": 2,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 0,
    "iPhone 14": 1,
    "iPhone 14 Plus": 1,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 1,
    "iPhone 15": 2,
    "iPhone 15 Plus": 2,
    "iPhone 15 Pro": 0,
    "iPhone 15 Pro Max": 0,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 0,
    "iPhone 16 Pro Max": 1,
    "iPhone 17": 0,
    "iPhone 17 Air": 1,
    "iPhone 17 Pro": 1,
    "iPhone 17 Pro Max": 0,
  },
  D3: {
    "iPhone 12": 1,
    "iPhone 12 Pro Max": 1,
    "iPhone 13": 1,
    "iPhone 13 Pro": 1,
    "iPhone 13 Pro Max": 0,
    "iPhone 14": 1,
    "iPhone 14 Plus": 1,
    "iPhone 14 Pro": 1,
    "iPhone 14 Pro Max": 0,
    "iPhone 15": 2,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 0,
    "iPhone 15 Pro Max": 1,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 1,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 0,
    "iPhone 17 Pro": 0,
    "iPhone 17 Pro Max": 0,
  },
  D4: {
    "iPhone 12": 0,
    "iPhone 12 Pro Max": 0,
    "iPhone 13": 0,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 0,
    "iPhone 14": 1,
    "iPhone 14 Plus": 1,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 0,
    "iPhone 15": 0,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 0,
    "iPhone 15 Pro Max": 1,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 1,
    "iPhone 16 Pro Max": 1,
    "iPhone 17": 0,
    "iPhone 17 Air": 1,
    "iPhone 17 Pro": 1,
    "iPhone 17 Pro Max": 0,
  },
  D5: {
    "iPhone 12": 3,
    "iPhone 12 Pro Max": 1,
    "iPhone 13": 3,
    "iPhone 13 Pro": 1,
    "iPhone 13 Pro Max": 0,
    "iPhone 14": 1,
    "iPhone 14 Plus": 2,
    "iPhone 14 Pro": 1,
    "iPhone 14 Pro Max": 1,
    "iPhone 15": 1,
    "iPhone 15 Plus": 1,
    "iPhone 15 Pro": 1,
    "iPhone 15 Pro Max": 0,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 1,
    "iPhone 16 Pro Max": 1,
    "iPhone 17": 0,
    "iPhone 17 Air": 0,
    "iPhone 17 Pro": 1,
    "iPhone 17 Pro Max": 0,
  },
  D6: {
    "iPhone 12": 1,
    "iPhone 12 Pro Max": 1,
    "iPhone 13": 1,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 1,
    "iPhone 14": 2,
    "iPhone 14 Plus": 0,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 0,
    "iPhone 15": 1,
    "iPhone 15 Plus": 1,
    "iPhone 15 Pro": 1,
    "iPhone 15 Pro Max": 1,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 1,
    "iPhone 16 Pro Max": 1,
    "iPhone 17": 0,
    "iPhone 17 Air": 0,
    "iPhone 17 Pro": 1,
    "iPhone 17 Pro Max": 0,
  },
  D7: {
    "iPhone 12": 0,
    "iPhone 12 Pro Max": 1,
    "iPhone 13": 0,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 0,
    "iPhone 14": 2,
    "iPhone 14 Plus": 1,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 0,
    "iPhone 15": 1,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 1,
    "iPhone 15 Pro Max": 0,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 1,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 1,
    "iPhone 17 Pro": 0,
    "iPhone 17 Pro Max": 0,
  },
  D8: {
    "iPhone 12": 1,
    "iPhone 12 Pro Max": 1,
    "iPhone 13": 0,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 2,
    "iPhone 14": 2,
    "iPhone 14 Plus": 1,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 1,
    "iPhone 15": 0,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 1,
    "iPhone 15 Pro Max": 1,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 1,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 0,
    "iPhone 17 Pro": 1,
    "iPhone 17 Pro Max": 0,
  },
  D9: {
    "iPhone 12": 0,
    "iPhone 12 Pro Max": 0,
    "iPhone 13": 1,
    "iPhone 13 Pro": 1,
    "iPhone 13 Pro Max": 2,
    "iPhone 14": 0,
    "iPhone 14 Plus": 3,
    "iPhone 14 Pro": 1,
    "iPhone 14 Pro Max": 0,
    "iPhone 15": 1,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 0,
    "iPhone 15 Pro Max": 1,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 0,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 0,
    "iPhone 17 Pro": 1,
    "iPhone 17 Pro Max": 0,
  },
  D10: {
    "iPhone 12": 0,
    "iPhone 12 Pro Max": 0,
    "iPhone 13": 0,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 0,
    "iPhone 14": 0,
    "iPhone 14 Plus": 0,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 0,
    "iPhone 15": 0,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 0,
    "iPhone 15 Pro Max": 1,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 0,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 2,
    "iPhone 17 Pro": 1,
    "iPhone 17 Pro Max": 1,
  },
  D11: {
    "iPhone 12": 0,
    "iPhone 12 Pro Max": 0,
    "iPhone 13": 2,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 0,
    "iPhone 14": 1,
    "iPhone 14 Plus": 1,
    "iPhone 14 Pro": 1,
    "iPhone 14 Pro Max": 0,
    "iPhone 15": 1,
    "iPhone 15 Plus": 1,
    "iPhone 15 Pro": 2,
    "iPhone 15 Pro Max": 0,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 1,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 1,
    "iPhone 17 Pro": 0,
    "iPhone 17 Pro Max": 1,
  },
  D12: {
    "iPhone 12": 0,
    "iPhone 12 Pro Max": 0,
    "iPhone 13": 0,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 1,
    "iPhone 14": 0,
    "iPhone 14 Plus": 1,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 1,
    "iPhone 15": 1,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 0,
    "iPhone 15 Pro Max": 0,
    "iPhone 16": 0,
    "iPhone 16 Plus": 1,
    "iPhone 16 Pro": 0,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 0,
    "iPhone 17 Pro": 1,
    "iPhone 17 Pro Max": 9,
  },
  D13: {},
  D14: {
    "iPhone 12": 1,
    "iPhone 12 Pro Max": 1,
    "iPhone 13": 0,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 1,
    "iPhone 14": 1,
    "iPhone 14 Plus": 0,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 1,
    "iPhone 15": 0,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 1,
    "iPhone 15 Pro Max": 0,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 1,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 3,
    "iPhone 17 Pro": 1,
    "iPhone 17 Pro Max": 2,
  },
  D15: {},
  D16: {
    "iPhone 12": 0,
    "iPhone 12 Pro Max": 0,
    "iPhone 13": 0,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 0,
    "iPhone 14": 0,
    "iPhone 14 Plus": 0,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 0,
    "iPhone 15": 0,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 0,
    "iPhone 15 Pro Max": 0,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 1,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 0,
    "iPhone 17 Pro": 2,
    "iPhone 17 Pro Max": 1,
  },
  D17: {},
  D18: {},
  D19: {
    "iPhone 12": 0,
    "iPhone 12 Pro Max": 0,
    "iPhone 13": 0,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 0,
    "iPhone 14": 2,
    "iPhone 14 Plus": 0,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 0,
    "iPhone 15": 0,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 0,
    "iPhone 15 Pro Max": 0,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 0,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 1,
    "iPhone 17 Pro": 1,
    "iPhone 17 Pro Max": 0,
  },
  D20: {
    "iPhone 12": 0,
    "iPhone 12 Pro Max": 0,
    "iPhone 13": 1,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 0,
    "iPhone 14": 1,
    "iPhone 14 Plus": 2,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 0,
    "iPhone 15": 1,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 0,
    "iPhone 15 Pro Max": 0,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 2,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 0,
    "iPhone 17 Pro": 1,
    "iPhone 17 Pro Max": 0,
  },
  D21: {},
  D22: {
    "iPhone 12": 0,
    "iPhone 12 Pro Max": 0,
    "iPhone 13": 0,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 0,
    "iPhone 14": 0,
    "iPhone 14 Plus": 0,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 0,
    "iPhone 15": 0,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 0,
    "iPhone 15 Pro Max": 0,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 0,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 0,
    "iPhone 17 Pro": 0,
    "iPhone 17 Pro Max": 1,
  },
  D25: {
    "iPhone 12": 0,
    "iPhone 12 Pro Max": 1,
    "iPhone 13": 0,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 0,
    "iPhone 14": 0,
    "iPhone 14 Plus": 0,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 0,
    "iPhone 15": 1,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 0,
    "iPhone 15 Pro Max": 0,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 0,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 0,
    "iPhone 17 Pro": 1,
    "iPhone 17 Pro Max": 0,
  },
  D28: {
    "iPhone 12": 1,
    "iPhone 12 Pro Max": 1,
    "iPhone 13": 0,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 1,
    "iPhone 14": 1,
    "iPhone 14 Plus": 0,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 0,
    "iPhone 15": 0,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 0,
    "iPhone 15 Pro Max": 0,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 0,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 0,
    "iPhone 17 Pro": 2,
    "iPhone 17 Pro Max": 0,
  },
  D33: {
    "iPhone 12": 0,
    "iPhone 12 Pro Max": 0,
    "iPhone 13": 0,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 0,
    "iPhone 14": 0,
    "iPhone 14 Plus": 0,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 0,
    "iPhone 15": 0,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 0,
    "iPhone 15 Pro Max": 0,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 0,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 0,
    "iPhone 17 Pro": 2,
    "iPhone 17 Pro Max": 0,
  },
  D34: {},
  D42: {
    "iPhone 12": 0,
    "iPhone 12 Pro Max": 0,
    "iPhone 13": 0,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 0,
    "iPhone 14": 0,
    "iPhone 14 Plus": 0,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 0,
    "iPhone 15": 0,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 0,
    "iPhone 15 Pro Max": 0,
    "iPhone 16": 1,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 0,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 3,
    "iPhone 17 Pro": 2,
    "iPhone 17 Pro Max": 2,
  },
  D43: {},
  D44: {
    "iPhone 12": 0,
    "iPhone 12 Pro Max": 0,
    "iPhone 13": 0,
    "iPhone 13 Pro": 0,
    "iPhone 13 Pro Max": 0,
    "iPhone 14": 0,
    "iPhone 14 Plus": 0,
    "iPhone 14 Pro": 0,
    "iPhone 14 Pro Max": 0,
    "iPhone 15": 0,
    "iPhone 15 Plus": 0,
    "iPhone 15 Pro": 0,
    "iPhone 15 Pro Max": 0,
    "iPhone 16": 0,
    "iPhone 16 Plus": 0,
    "iPhone 16 Pro": 0,
    "iPhone 16 Pro Max": 0,
    "iPhone 17": 0,
    "iPhone 17 Air": 0,
    "iPhone 17 Pro": 1,
    "iPhone 17 Pro Max": 0,
  },
  D45: {},
  D46: {},
};

function getModelStock(designId, model) {
  const map = STOCK_MAP[designId] || {};
  return map[model] ?? -1; // -1 = pas de données
}

function getDesignGlobalStatus(designId) {
  const map = STOCK_MAP[designId] || {};
  const vals = Object.values(map);
  if (vals.length === 0) return "unknown";
  const total = vals.reduce((a, b) => a + b, 0);
  const dispo = vals.filter((v) => v > 0).length;
  if (total === 0) return "out";
  if (dispo <= 3) return "limited";
  return "available";
}

// NOTE: Ces tableaux sont mutables — Firebase les met à jour en temps réel
// MDS_G1 = modèles ≤ 3 500 FCFA | MDS_G2 = modèles > 3 500 FCFA
const MDS_G1 = [
  "iPhone 12",
  "iPhone 12 Pro Max",
  "iPhone 13",
  "iPhone 13 Pro",
  "iPhone 13 Pro Max",
];
const MDS_G2 = [
  "iPhone 14",
  "iPhone 14 Plus",
  "iPhone 14 Pro",
  "iPhone 14 Pro Max",
  "iPhone 15",
  "iPhone 15 Plus",
  "iPhone 15 Pro",
  "iPhone 15 Pro Max",
  "iPhone 16",
  "iPhone 16 Plus",
  "iPhone 16 Pro",
  "iPhone 16 Pro Max",
  "iPhone 17",
  "iPhone 17 Air",
  "iPhone 17 Pro",
  "iPhone 17 Pro Max",
];
const ALL_MDS = [...MDS_G1, ...MDS_G2]; // Firebase remplace le contenu via .length=0 + push

let curD = null,
  dQty = 1,
  prevPg = "catalogue",
  activeTag = "all",
  stockFilter = "all",
  galleryIds = []; // liste des designs parcourus (contexte de navigation détail)

function fp(n) {
  return Number(n).toLocaleString("fr-FR") + " FCFA";
}

// ticker
const tItems = [
  "BOGOLAN",
  "DJENNÉ",
  "N'KO",
  "TOUAREG",
  "AFRICA",
  "CIWARA",
  "MUNYU",
  "WAX",
  "SARAMAYA",
  "AFRO QUEEN",
  "BÈNKADI",
  "MASQUE DOGON",
  "DJOLIBA",
  "NYA",
  "SABABU",
  "WARI",
  "MONUMENT DU MALI",
];

// Le script est après le DOM — on initialise directement
const tEl = document.getElementById("ttick");
if (tEl) {
  const tH = tItems
    .map(
      (x) => `<span class="tk-item"><span class="tk-dot"></span>${x}</span>`,
    )
    .join("");
  tEl.innerHTML = tH + tH;
}
// Année dynamique dans le footer
const fyEl = document.getElementById("footer-year");
if (fyEl) fyEl.textContent = new Date().getFullYear();
initHome();

function getModelPrice(model) {
  // Source unique : prix réels Firestore via window.MODEL_PRICES
  if (window.MODEL_PRICES && window.MODEL_PRICES[model] != null)
    return Number(window.MODEL_PRICES[model]);
  return MDS_G1.includes(model) ? 3500 : 5000; // fallback statique
}
function getPrice(model) {
  return fp(getModelPrice(model));
}

function updatePrice() {
  if (!curD) return;
  const model = document.getElementById("d-mod").value;
  const sb = document.getElementById("d-stock-badge");
  const waBtn = document.getElementById("wa-order-btn");
  const waSpan = waBtn.querySelector("span");
  const cartBtn = document.getElementById("det-cart-btn");

  // Aucun modèle disponible
  if (!model) {
    sb.className = "det-stock out";
    sb.innerHTML =
      '<i class="ti ti-alert-circle"></i> Aucun modèle disponible';
    waBtn.disabled = true;
    waBtn.style.opacity = ".35";
    waBtn.style.cursor = "not-allowed";
    waSpan.textContent = "Aucun modèle disponible";
    if (cartBtn) {
      cartBtn.disabled = true;
      cartBtn.style.opacity = ".35";
    }
    document.getElementById("d-price-display").textContent = "—";
    return;
  }

  const qty = getModelStock(curD.id, model);
  const price = getModelPrice(model);

  // Ajuster dQty si dépasse le stock (ignorer si qty=-1 = pas de données)
  if (qty > 0 && dQty > qty) {
    dQty = Math.max(1, qty);
    document.getElementById("d-qty").textContent = dQty;
  }
  const plusBtn = document.querySelectorAll(".qb")[1];
  if (plusBtn)
    plusBtn.style.opacity = qty > 0 && dQty >= qty ? ".3" : "1";

  document.getElementById("d-price-display").textContent =
    fp(price) + " × " + dQty + " = " + fp(price * dQty);

  if (qty === -1) {
    // Pas de données stock — on laisse commander
    sb.className = "det-stock available";
    sb.innerHTML = '<i class="ti ti-circle-check"></i> En stock';
    waBtn.disabled = false;
    waBtn.style.opacity = "1";
    waBtn.style.cursor = "pointer";
    waSpan.textContent = "Commander";
    if (cartBtn) {
      cartBtn.disabled = false;
      cartBtn.style.opacity = "1";
    }
  } else if (qty === 0) {
    sb.className = "det-stock out";
    sb.innerHTML = '<i class="ti ti-clock"></i> Rupture pour ce modèle';
    waBtn.disabled = true;
    waBtn.style.opacity = ".35";
    waBtn.style.cursor = "not-allowed";
    waSpan.textContent = "Indisponible pour ce modèle";
    if (cartBtn) {
      cartBtn.disabled = true;
      cartBtn.style.opacity = ".35";
    }
  } else if (qty <= 2) {
    sb.className = "det-stock limited";
    sb.innerHTML = `<i class="ti ti-alert-triangle"></i> Plus que ${qty} en stock — commandez vite`;
    waBtn.disabled = false;
    waBtn.style.opacity = "1";
    waBtn.style.cursor = "pointer";
    waSpan.textContent = "Commander";
    if (cartBtn) {
      cartBtn.disabled = false;
      cartBtn.style.opacity = "1";
    }
  } else {
    sb.className = "det-stock available";
    sb.innerHTML = '<i class="ti ti-circle-check"></i> En stock';
    waBtn.disabled = false;
    waBtn.style.opacity = "1";
    waBtn.style.cursor = "pointer";
    waSpan.textContent = "Commander";
    if (cartBtn) {
      cartBtn.disabled = false;
      cartBtn.style.opacity = "1";
    }
  }
  syncMobileBar();
}

function toast(msg) {
  const el = document.getElementById("toast-el");
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2800);
}

// ══ CARROUSEL HERO LIFESTYLE ══════════════════════════════════════════════
// Photos lifestyle pilotées par cette liste — indépendantes du catalogue.
// Pour ajouter/retirer une photo, modifier HERO_SLIDES uniquement.
const HERO_SLIDES = [
  { url: "https://res.cloudinary.com/dknfqd2xp/image/upload/w_800,f_auto,q_auto/v1782184735/7_frzegl.jpg",  alt: "CultureCase au bord du Niger, coucher de soleil" },
  { url: "https://res.cloudinary.com/dknfqd2xp/image/upload/w_800,f_auto,q_auto/v1782184733/2_gqumyr.jpg",  alt: "CultureCase au stade de Bamako" },
  { url: "https://res.cloudinary.com/dknfqd2xp/image/upload/w_800,f_auto,q_auto/v1782184734/9_oy5wu3.jpg",  alt: "CultureCase dans les rues de Bamako" },
  { url: "https://res.cloudinary.com/dknfqd2xp/image/upload/w_800,f_auto,q_auto/v1782184735/6_v4obbo.jpg",  alt: "CultureCase — mains ornées de henné" },
  { url: "https://res.cloudinary.com/dknfqd2xp/image/upload/w_800,f_auto,q_auto/v1782184734/5_rgaxb8.jpg",  alt: "CultureCase — collection de designs" },
  { url: "https://res.cloudinary.com/dknfqd2xp/image/upload/w_800,f_auto,q_auto/v1782184734/3_o6nwrz.jpg",  alt: "CultureCase — groupe de mains" },
  { url: "https://res.cloudinary.com/dknfqd2xp/image/upload/w_800,f_auto,q_auto/v1782184735/8_unmxhu.jpg",  alt: "CultureCase — designs sur sable" },
];

function _shuffle(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

function _buildSlides(container, slides, activeIdx) {
  slides.forEach(function(s, i) {
    var slide = document.createElement("div");
    slide.className = "hc-slide" + (i === activeIdx ? " active" : "");
    var img = document.createElement("img");
    img.src = s.url;
    img.alt = s.alt;
    img.loading = i === activeIdx ? "eager" : "lazy";
    slide.appendChild(img);
    container.appendChild(slide);
  });
}

function _activateSlide(container, oldIdx, newIdx) {
  var els = container.querySelectorAll(".hc-slide");
  if (els[oldIdx]) els[oldIdx].classList.remove("active");
  if (els[newIdx]) els[newIdx].classList.add("active");
}

function initHeroCarousel() {
  var main    = document.getElementById("hc-track");
  var bgGhost = document.getElementById("hero-bg-ghost");
  var dotsEl  = document.getElementById("hc-dots");
  if (!main || !bgGhost) return;

  var slides = _shuffle(HERO_SLIDES);
  var len = slides.length;
  var current = 0;
  var bgCurrent = 2 % len;
  var timer = null;

  // Image principale dans hero-r
  _buildSlides(main, slides, current);
  // Ghost background plein hero — démarre 2 slides en avance
  _buildSlides(bgGhost, slides, bgCurrent);

  function goTo(n) {
    var next = (n + len) % len;
    _activateSlide(main, current, next);
    current = next;
    // Ghost background change 2.5s après la principale
    setTimeout(function() {
      var gNext = (current + 2) % len;
      _activateSlide(bgGhost, bgCurrent, gNext);
      bgCurrent = gNext;
    }, 2500);
  }

  function nextRandom() {
    var n;
    do { n = Math.floor(Math.random() * len); } while (n === current && len > 1);
    goTo(n);
  }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(nextRandom, 5000);
  }

  main.addEventListener("mouseenter", function() { clearInterval(timer); });
  main.addEventListener("mouseleave", resetTimer);

  resetTimer();
}

// ══ IMAGES STATIQUES (about uniquement) — pilotées depuis Firestore ═══════
// settings.aboutImages = [{id:"D14",w:500},{id:"D3",w:300},{id:"D28",w:300}]
const DEFAULT_ABOUT_IMAGES = [{id:"D14",w:500},{id:"D3",w:300},{id:"D28",w:300}];

function renderStaticImages(heroImages, aboutImages) {
  // heroImages et aboutImages ignorés — les deux carrousels sont autonomes
}

// ══ CARROUSEL ABOUT LIFESTYLE ══════════════════════════════════════════════
const ABOUT_SLIDES = [
  { url: "https://res.cloudinary.com/dknfqd2xp/image/upload/w_800,f_auto,q_auto/v1782187146/A_olpj2j.jpg", alt: "CultureCase — main tenant la coque dans une voiture" },
  { url: "https://res.cloudinary.com/dknfqd2xp/image/upload/w_800,f_auto,q_auto/v1782187147/B_eot8zw.jpg", alt: "CultureCase — coque dans les rues de Bamako" },
  { url: "https://res.cloudinary.com/dknfqd2xp/image/upload/w_800,f_auto,q_auto/v1782187147/C_byzepn.jpg", alt: "CultureCase — coques sur planches en bois" },
  { url: "https://res.cloudinary.com/dknfqd2xp/image/upload/w_800,f_auto,q_auto/v1782187149/D_kxjaeq.jpg", alt: "CultureCase — deux coques sur sable" },
];

function _buildAboutSlides(container, slides, activeIdx) {
  slides.forEach(function(s, i) {
    var slide = document.createElement("div");
    slide.className = "ac-slide" + (i === activeIdx ? " active" : "");
    var img = document.createElement("img");
    img.src = s.url;
    img.alt = s.alt;
    img.loading = i === activeIdx ? "eager" : "lazy";
    slide.appendChild(img);
    container.appendChild(slide);
  });
}

function initAboutCarousel() {
  var main  = document.getElementById("ac-track");
  var ghost = document.getElementById("ac-ghost");
  if (!main || !ghost) return;

  var len = ABOUT_SLIDES.length;
  var current = 0;
  var ghostCurrent = 1 % len;
  var timer = null;

  _buildAboutSlides(main,  ABOUT_SLIDES, current);
  _buildAboutSlides(ghost, ABOUT_SLIDES, ghostCurrent);

  function goTo(n) {
    var next = (n + len) % len;
    var mEls = main.querySelectorAll(".ac-slide");
    if (mEls[current]) mEls[current].classList.remove("active");
    if (mEls[next])    mEls[next].classList.add("active");
    current = next;
    // Fantôme change 2 secondes après
    setTimeout(function() {
      var gNext = (current + 1) % len;
      var gEls = ghost.querySelectorAll(".ac-slide");
      if (gEls[ghostCurrent]) gEls[ghostCurrent].classList.remove("active");
      if (gEls[gNext])        gEls[gNext].classList.add("active");
      ghostCurrent = gNext;
    }, 2500);
  }

  function next() { goTo(current + 1); }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(next, 7000);
  }

  main.addEventListener("mouseenter", function() { clearInterval(timer); });
  main.addEventListener("mouseleave", resetTimer);

  resetTimer();
}

// ══ CLOUDINARY — optimisation automatique des images ══════════════════════
// Injecte w_auto,f_auto,q_auto dans les URLs Cloudinary pour 3-5x moins de poids
function cldImg(url, w) {
  if (!url) return ""; // guard — pas de requête vide
  if (!url.includes("cloudinary.com")) return url;
  var width = w || 500;
  return url.replace(
    "/upload/",
    "/upload/w_" + width + ",f_auto,q_auto/",
  );
}

// ══ BLOG — Firestore (géré depuis culturecase-gs) ══════════════════════════
let BLOG = []; // rempli en temps réel depuis la collection blog_posts

// ── Échappement HTML anti-XSS pour le contenu utilisateur/Firestore ───────
function escapeHTML(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ── Rendu markdown minimal pour le contenu des articles de blog ───────────
function renderMarkdown(md, images) {
  if (!md) return "";
  const imgs = images || [];
  let html = escapeHTML(md);

  // Titres
  html = html.replace(/^#### (.*)$/gm, "<h4>$1</h4>");
  html = html.replace(/^### (.*)$/gm, "<h3>$1</h3>");
  html = html.replace(/^## (.*)$/gm, "<h2>$1</h2>");
  html = html.replace(/^# (.*)$/gm, "<h1>$1</h1>");

  // Gras + italique (gras+italique combiné en premier)
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>");
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");

  // Citation
  html = html.replace(/^&gt; (.+)$/gm, "<blockquote>$1</blockquote>");

  // Séparateur
  html = html.replace(/^---$/gm, "<hr>");

  // Listes non ordonnées
  html = html.replace(/^[*-] (.+)$/gm, "<li>$1</li>");
  html = html.replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`);

  // Sécurité : n'autoriser que des URLs http(s), relatives, ou mailto —
  // bloque les schémas exécutables (javascript:, data:, vbscript:, etc.)
  const _safeUrl = (u) => {
    const url = String(u || "").trim();
    if (/^(https?:\/\/|mailto:|\/)/i.test(url)) return url;
    return "#";
  };

  // Images par URL directe (legacy) — DOIT être traité avant les liens, car
  // ![alt](url) contient un [alt](url) que la regex de lien matcherait sinon.
  html = html.replace(
    /!\[(.+?)\]\((.+?)\)/g,
    (m, alt, url) => `<img src="${_safeUrl(url)}" alt="${alt}" loading="lazy">`,
  );

  // Liens — escapeHTML a déjà transformé les caractères, on cible la forme échappée
  html = html.replace(
    /\[(.+?)\]\((.+?)\)/g,
    (m, txt, url) => `<a href="${_safeUrl(url)}" target="_blank" rel="noopener">${txt}</a>`,
  );

  // Repères de galerie {img:N} → résolus depuis le tableau images de l'article
  html = html.replace(/\{img:(\d+)\}/g, (m, n) => {
    const url = imgs[parseInt(n, 10) - 1];
    if (!url) return "";
    const safeUrl = escapeHTML(cldImg(url, 800));
    return `<img src="${safeUrl}" alt="Image ${n}" loading="lazy">`;
  });

  // Code inline
  html = html.replace(/`(.+?)`/g, "<code>$1</code>");

  // Paragraphes — ligne par ligne, on saute les lignes déjà transformées en bloc HTML
  html = html
    .split("\n")
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return "";
      if (/^<(h[1-4]|ul|ol|li|blockquote|hr|img|p|a)/.test(trimmed))
        return trimmed;
      return `<p>${trimmed}</p>`;
    })
    .join("\n");

  return html;
}

// ── Estimation du temps de lecture (≈200 mots/min) ─────────────────────────
function estimateReadTime(text) {
  if (!text) return "1 min";
  const words = text.trim().split(/\s+/).length;
  const mins = Math.max(1, Math.round(words / 200));
  return mins + " min";
}

// ── Conversion Firestore Timestamp → date FR lisible ────────────────────
function formatBlogDate(ts) {
  try {
    const d = ts && typeof ts.toDate === "function" ? ts.toDate() : new Date(ts);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  } catch (e) {
    return "";
  }
}

function listenBlog() {
  if (window.__blogListening) return;
  window.__blogListening = true;

  const { collection, query, where, orderBy, onSnapshot } =
    window.__firestoreAPI;
  const q = query(
    collection(window.__db, "blog_posts"),
    where("published", "==", true),
    orderBy("createdAt", "desc"),
  );

  onSnapshot(
    q,
    function (snap) {
      BLOG = snap.docs.map(function (d) {
        const data = d.data();
        return {
          id: d.id,
          title: data.title || "",
          excerpt: data.excerpt || "",
          content: data.content || "",
          images: data.images || [],
          img: data.cover || data.img || "",
          tag: data.tags?.[0] || "culture",
          tags: data.tags || [],
          createdAt: data.createdAt,
          date: formatBlogDate(data.createdAt),
          read: estimateReadTime(data.content),
          published: data.published,
        };
      });
      if (document.querySelector(".pg.on")?.id === "pg-blog")
        renderBlog();
    },
    function (err) {
      console.error("[CultureCase] Blog Firestore error:", err);
    },
  );
}

let activeBlogTag = "all";

function filterBlog(tag, btn) {
  activeBlogTag = tag;
  document
    .querySelectorAll(".blog-cats .ftag")
    .forEach((x) => x.classList.remove("on"));
  if (btn) btn.classList.add("on");
  renderBlog();
}

function renderBlog() {
  if (!BLOG || BLOG.length === 0) return; // garde — laisse le skeleton visible tant que Firestore n'a pas répondu
  const filtered = BLOG.filter(
    (b) => activeBlogTag === "all" || b.tag === activeBlogTag,
  );
  const grid = document.getElementById("blog-grid");
  if (!grid) return;
  let html = "";
  filtered.forEach((b, i) => {
    const eid = escapeHTML(b.id);
    const etitle = escapeHTML(b.title);
    const etag = escapeHTML(b.tag);
    const eexcerpt = escapeHTML(b.excerpt);
    const edate = escapeHTML(b.date);
    const eread = escapeHTML(b.read);
    if (i === 0 && activeBlogTag === "all") {
      html += `<div class="blog-featured" data-blog-id="${eid}" style="cursor:pointer">
  <div class="bf-img"><img src="${cldImg(b.img, 600)}" alt="${etitle}" loading="lazy"></div>
  <div class="bf-body">
    <span class="bf-tag">${etag}</span>
    <div class="bf-title">${etitle}</div>
    <div class="bf-excerpt">${eexcerpt}</div>
    <div class="bf-meta"><span class="bf-date">${edate}</span><span>·</span><span>${eread}</span></div>
  </div>
</div>`;
    } else {
      html += `<div class="bcard" data-blog-id="${eid}" style="cursor:pointer">
  <div class="bc-img"><img src="${cldImg(b.img, 600)}" alt="${etitle}" loading="lazy"></div>
  <div class="bc-body">
    <span class="bc-tag">${etag}</span>
    <div class="bc-title">${etitle}</div>
    <div class="bc-excerpt">${eexcerpt}</div>
    <div class="bc-meta"><span class="bc-date">${edate}</span><span>·</span><span>${eread}</span></div>
  </div>
</div>`;
    }
  });
  grid.innerHTML =
    html ||
    `<p style="grid-column:1/-1;text-align:center;padding:4rem;color:var(--muted)">Aucun article dans cette catégorie pour l'instant.</p>`;
  grid.onclick = function (e) {
    const card = e.target.closest("[data-blog-id]");
    if (card) openBlog(card.dataset.blogId);
  };
}

function openBlog(id) {
  const b = BLOG.find((x) => x.id === id);
  if (!b) return;
  document.getElementById("bd-tag").textContent = b.tag;
  document.getElementById("bd-title").textContent = b.title;
  document.getElementById("bd-date").textContent = b.date;
  document.getElementById("bd-read").textContent = b.read;
  document.getElementById("bd-img").src = cldImg(b.img, 900);
  document.getElementById("bd-content").innerHTML = renderMarkdown(
    b.content,
    b.images,
  );
  // related
  const rel = BLOG.filter((x) => x.id !== id).slice(0, 3);
  const relGrid = document.getElementById("bd-related");
  relGrid.innerHTML = rel
    .map(
      (r) => `<div class="bcard" data-blog-id="${escapeHTML(r.id)}" style="cursor:pointer">
    <div class="bc-img"><img src="${cldImg(r.img, 400)}" alt="${escapeHTML(r.title)}" loading="lazy"></div>
    <div class="bc-body"><span class="bc-tag">${escapeHTML(r.tag)}</span><div class="bc-title">${escapeHTML(r.title)}</div><div class="bc-meta"><span class="bc-date">${escapeHTML(r.date)}</span><span>·</span><span>${escapeHTML(r.read)}</span></div></div>
  </div>`,
    )
    .join("");
  relGrid.onclick = function (e) {
    const card = e.target.closest("[data-blog-id]");
    if (card) openBlog(card.dataset.blogId);
  };
  go("blogdet", { crumbExtra: b.title });
  // Écrire l'ID dans l'URL pour que le lien soit partageable et survivre au rafraîchissement
  history.replaceState(null, "", "#/blog/" + encodeURIComponent(id));
  updatePageTitle(
    null,
    b.title + " — Blog CultureCase",
    b.excerpt || undefined,
    "#/blog/" + encodeURIComponent(id),
  );
}

function toggleMobileMenu() {
  const ham = document.getElementById("nav-ham");
  const menu = document.getElementById("nav-mobile");
  ham.classList.toggle("open");
  menu.classList.toggle("open");
}

// ── Envoi commande directe vers CultureCaseGS (Firestore) ────────────────────
// Remplace l'ancien flux WhatsApp : la commande arrive directement dans
// CultureCaseGS, collection "webOrders", en attente de validation par l'admin.
// Le prix affiché ici est indicatif — le prix réel facturé est recalculé
// côté admin à partir du catalogue CultureCaseGS au moment de la validation.
async function submitWebOrder(items, client, onSlow) {
  // Attendre que Firestore soit prêt (auth anonyme + listeners démarrés),
  // avec un délai max pour ne pas bloquer indéfiniment si hors-ligne.
  const waitForFirestore = () =>
    new Promise((resolve, reject) => {
      const start = Date.now();
      const check = () => {
        if (window.__firestoreAPI && window.__firestoreAPI.addDoc && window.__db) {
          resolve();
        } else if (Date.now() - start > 20000) {
          reject(new Error("Firestore indisponible"));
        } else {
          setTimeout(check, 150);
        }
      };
      check();
    });

  await waitForFirestore();
  const { collection, addDoc, serverTimestamp } = window.__firestoreAPI;

  const payload = {
    status: "pending",
    createdAt: serverTimestamp(),
    source: "site",
    client: {
      nom: client.nom || "",
      tel: client.tel || "",
      quartier: client.quartier || "",
    },
    // Choix explicite (toggle "Livraison"/"Je viens chercher"), plus fiable
    // qu'une déduction à partir du champ quartier (rempli ou vide) — un champ
    // pré-rempli d'une commande précédente pouvait donner un statut faux.
    delivery: client.delivery === true,
    items: items.map((it) => ({
      designId: it.designId,
      designName: it.name,
      model: it.model,
      qty: it.qty,
      unitPrice: it.price,
      total: it.price * it.qty,
    })),
    total: items.reduce((s, it) => s + it.price * it.qty, 0),
  };

  // Connexion « ouverte mais morte » (réseau mobile instable) : addDoc ne se
  // termine ni en succès ni en erreur. On NE renvoie PAS automatiquement (risque
  // de commande en double si la 1re finit par partir) : au bout de 12 s on
  // prévient le client, qui garde la page ouverte ; la commande part dès que le
  // réseau repart et la confirmation s'affiche alors normalement.
  const slowTimer = setTimeout(() => { try { onSlow && onSlow(); } catch (e) {} }, 12000);
  let docRef;
  try {
    docRef = await addDoc(collection(window.__db, "webOrders"), payload);
  } finally {
    clearTimeout(slowTimer);
  }

  // Mémoriser l'ID pour que le client retrouve sa commande même sans le lien
  // (ex. lien perdu, nouvel onglet) — jeton de suivi = l'ID du document.
  try {
    const raw = localStorage.getItem("cc_my_orders");
    const list = raw ? JSON.parse(raw) : [];
    list.unshift({ id: docRef.id, date: Date.now() });
    localStorage.setItem("cc_my_orders", JSON.stringify(list.slice(0, 15)));
  } catch (e) {}

  return docRef.id;
}

// ══════════════════════════════════════════════════════════════════════════════
// SUIVI DE COMMANDE — via le jeton de suivi (ID du document webOrders)
// ══════════════════════════════════════════════════════════════════════════════
// Sécurité : les règles Firestore autorisent la lecture d'UN document précis
// (get) à quiconque connaît son ID, mais interdisent tout listing — sans le
// lien exact reçu après commande, une commande est invisible. Tant que le
// statut est "pending", le client peut modifier les quantités/articles ou
// annuler ; une fois traitée par l'admin (accepted/rejected), plus aucune
// action côté client — direction WhatsApp pour tout changement.

const SUIVI_STATUS = {
  pending:   { label: "En attente de confirmation", icon: "⏳", bg: "rgba(199,146,58,.14)" },
  accepted:  { label: "Confirmée — en préparation",  icon: "✅", bg: "rgba(47,168,79,.14)" },
  rejected:  { label: "Non retenue",                 icon: "❌", bg: "rgba(192,57,43,.14)" },
  cancelled: { label: "Annulée",                     icon: "↩️", bg: "rgba(154,120,72,.14)" },
};
const _suiviBtnBase =
  "padding:11px 16px;border-radius:var(--radius);font-size:13px;font-weight:600;" +
  "cursor:pointer;font-family:inherit;flex:1";
const _suiviBtnPrimary = _suiviBtnBase + ";background:var(--ember);color:#fff;border:none";
const _suiviBtnOutline = _suiviBtnBase + ";background:transparent;border:1px solid var(--border);color:var(--ink)";
const _suiviBtnDanger  = _suiviBtnBase + ";background:transparent;border:1px solid #c0392b;color:#c0392b";
const _suiviQtyBtn =
  "width:26px;height:26px;border-radius:50%;border:1px solid var(--border);" +
  "background:#fff;cursor:pointer;font-size:14px;line-height:1;color:var(--ink)";

let _suiviOrder = null;      // commande actuellement affichée { id, ...data }
let _suiviEditItems = null;  // copie modifiable des items pendant l'édition
let _suiviBusy = false;

function _waitForSuiviAPI() {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const check = () => {
      const api = window.__firestoreAPI;
      if (api && api.doc && api.getDoc && api.updateDoc) resolve(api);
      else if (Date.now() - start > 8000) reject(new Error("Firestore indisponible"));
      else setTimeout(check, 150);
    };
    check();
  });
}

async function openSuivi(id) {
  const body = document.getElementById("suivi-body");
  if (!body) return;
  _suiviOrder = null;
  _suiviEditItems = null;
  body.innerHTML = `<div style="text-align:center;padding:3rem 0;color:var(--muted)">Chargement…</div>`;

  try {
    const api = await _waitForSuiviAPI();
    const snap = await api.getDoc(api.doc(window.__db, "webOrders", id));
    if (!snap.exists()) {
      body.innerHTML = _suiviNotFoundHTML();
      return;
    }
    _suiviOrder = { id: snap.id, ...snap.data() };
    renderSuivi();
  } catch (e) {
    console.error("[CultureCase] Erreur suivi commande:", e);
    body.innerHTML = _suiviNotFoundHTML();
  }
}

function _suiviNotFoundHTML() {
  return `
    <div style="text-align:center;padding:3rem 1rem;color:var(--muted)">
      <div style="font-size:48px;margin-bottom:1rem;opacity:.4">🔍</div>
      <p>Commande introuvable.<br>Vérifie le lien reçu après ta commande, ou contacte-nous sur WhatsApp.</p>
    </div>`;
}

function renderSuivi() {
  const body = document.getElementById("suivi-body");
  if (!body || !_suiviOrder) return;
  const o = _suiviOrder;
  const st = SUIVI_STATUS[o.status] || SUIVI_STATUS.pending;
  const editing = !!_suiviEditItems;
  const items = editing ? _suiviEditItems : (o.items || []);
  const total = items.reduce((s, it) => s + it.unitPrice * it.qty, 0);
  const canAct = o.status === "pending";

  const itemsHTML = items.map((it, idx) => `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:.75rem;padding:.75rem 0;${idx > 0 ? "border-top:1px solid var(--border)" : ""}">
      <div style="flex:1;min-width:0">
        <div style="font-weight:600;color:var(--ink);font-size:14px">${escapeHTML(it.designName)} — ${escapeHTML(it.model)}</div>
        <div style="font-size:12px;color:var(--muted)">${fp(it.unitPrice)} / unité</div>
      </div>
      ${editing ? `
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
          <button onclick="suiviQty(${idx},-1)" style="${_suiviQtyBtn}">−</button>
          <span style="min-width:18px;text-align:center;font-weight:600">${it.qty}</span>
          <button onclick="suiviQty(${idx},1)" style="${_suiviQtyBtn}">+</button>
          <button onclick="suiviRemoveItem(${idx})" title="Retirer" style="background:none;border:none;color:#c0392b;cursor:pointer;font-size:16px;margin-left:2px">✕</button>
        </div>
      ` : `<div style="font-weight:700;color:var(--ink);flex-shrink:0">×${it.qty}</div>`}
    </div>
  `).join("");

  body.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:1.5rem">
      <div style="width:44px;height:44px;border-radius:50%;background:${st.bg};display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0">${st.icon}</div>
      <div>
        <div style="font-family:'Bebas Neue',sans-serif;font-size:1.4rem;color:var(--ink);line-height:1.1">${st.label}</div>
        <div style="font-size:12px;color:var(--muted)">Commande #${o.id.slice(0, 6).toUpperCase()}</div>
      </div>
    </div>

    <button onclick="location.hash='#/mes-commandes'"
      style="background:none;border:none;color:var(--muted);font-size:12px;text-decoration:underline;cursor:pointer;font-family:inherit;padding:0;margin-bottom:1.25rem;display:block">
      Voir toutes mes commandes →
    </button>

    ${o.status === "rejected" && o.rejectReason ? `<div style="background:#fdecea;border-radius:var(--radius);padding:.85rem 1rem;font-size:13px;color:#c0392b;margin-bottom:1.25rem">Motif : ${escapeHTML(o.rejectReason)}</div>` : ""}
    ${o.status === "accepted" ? `<div style="background:var(--sand);border-radius:var(--radius);padding:.85rem 1rem;font-size:13px;color:var(--muted);margin-bottom:1.25rem">Ta commande est en préparation. Pour tout changement, contacte-nous sur WhatsApp.</div>` : ""}
    ${o.status === "cancelled" ? `<div style="background:var(--sand);border-radius:var(--radius);padding:.85rem 1rem;font-size:13px;color:var(--muted);margin-bottom:1.25rem">Cette commande a été annulée. Tu peux repasser commande à tout moment.</div>` : ""}

    <div style="border:1px solid var(--border);border-radius:var(--radius-lg);padding:0 1.1rem;margin-bottom:1.25rem">
      ${itemsHTML}
    </div>
    <div style="display:flex;justify-content:space-between;font-size:15px;font-weight:700;color:var(--ink);margin-bottom:1.5rem">
      <span>Total</span><span>${fp(total)}</span>
    </div>

    ${!canAct ? "" : editing ? `
      <div style="display:flex;gap:8px">
        <button onclick="suiviSaveEdit()" style="${_suiviBtnPrimary}">Enregistrer les modifications</button>
        <button onclick="suiviCancelEdit()" style="${_suiviBtnOutline}">Annuler</button>
      </div>
    ` : `
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button onclick="suiviStartEdit()" style="${_suiviBtnOutline}">✏️ Modifier</button>
        <button onclick="suiviCancelOrder()" style="${_suiviBtnDanger}">Annuler la commande</button>
      </div>
    `}
  `;
}

function suiviStartEdit() {
  if (!_suiviOrder) return;
  _suiviEditItems = (_suiviOrder.items || []).map((it) => ({ ...it }));
  renderSuivi();
}
function suiviCancelEdit() {
  _suiviEditItems = null;
  renderSuivi();
}
function suiviQty(idx, delta) {
  if (!_suiviEditItems || !_suiviEditItems[idx]) return;
  _suiviEditItems[idx].qty = Math.max(1, _suiviEditItems[idx].qty + delta);
  renderSuivi();
}
function suiviRemoveItem(idx) {
  if (!_suiviEditItems) return;
  _suiviEditItems.splice(idx, 1);
  renderSuivi();
}

async function suiviSaveEdit() {
  if (_suiviBusy || !_suiviOrder || !_suiviEditItems) return;
  if (_suiviEditItems.length === 0) {
    toast("⚠️ Ajoute au moins un article, ou annule la commande");
    return;
  }
  _suiviBusy = true;
  try {
    const api = await _waitForSuiviAPI();
    const items = _suiviEditItems.map((it) => ({ ...it, total: it.unitPrice * it.qty }));
    const total = items.reduce((s, it) => s + it.total, 0);
    await api.updateDoc(api.doc(window.__db, "webOrders", _suiviOrder.id), { items, total });
    _suiviOrder = { ..._suiviOrder, items, total };
    _suiviEditItems = null;
    toast("✓ Commande mise à jour");
    renderSuivi();
  } catch (e) {
    console.error("[CultureCase] Erreur modification commande:", e);
    toast("❌ Erreur — réessaie dans un instant");
  } finally {
    _suiviBusy = false;
  }
}

async function suiviCancelOrder() {
  if (_suiviBusy || !_suiviOrder) return;
  if (!confirm("Annuler définitivement cette commande ?")) return;
  _suiviBusy = true;
  try {
    const api = await _waitForSuiviAPI();
    await api.updateDoc(api.doc(window.__db, "webOrders", _suiviOrder.id), { status: "cancelled" });
    _suiviOrder = { ..._suiviOrder, status: "cancelled" };
    _suiviEditItems = null;
    toast("↩️ Commande annulée");
    renderSuivi();
  } catch (e) {
    console.error("[CultureCase] Erreur annulation commande:", e);
    toast("❌ Erreur — réessaie dans un instant");
  } finally {
    _suiviBusy = false;
  }
}

// ══════════════════════════════════════════════════════════════════════════════
// MES COMMANDES — historique local, sans recherche par téléphone
// ══════════════════════════════════════════════════════════════════════════════
// Chaque commande passée sur cet appareil laisse son ID dans localStorage
// (cc_my_orders, voir submitWebOrder). Cette page relit chacun de ces IDs
// via getDoc (même mécanisme public que le suivi individuel) pour donner
// une vue d'ensemble — utile quand le client commande plusieurs fois de
// suite sans passer par le panier (donc sans jamais voir tout regroupé).
// Rien n'est stocké côté serveur pour permettre ça : uniquement ce que le
// navigateur du client garde déjà. Si le cache est vidé ou l'appareil
// change, cet historique disparaît — seuls les liens de suivi individuels
// sauvegardés ailleurs (WhatsApp, notes...) continuent de fonctionner.

async function openMesCommandes() {
  const body = document.getElementById("mescommandes-body");
  if (!body) return;

  let list = [];
  try {
    const raw = localStorage.getItem("cc_my_orders");
    list = raw ? JSON.parse(raw) : [];
  } catch (e) {}

  if (!Array.isArray(list) || list.length === 0) {
    body.innerHTML = `
      <div style="text-align:center;padding:3rem 1rem;color:var(--muted)">
        <div style="font-size:48px;margin-bottom:1rem;opacity:.4">🛍️</div>
        <p>Aucune commande trouvée sur cet appareil.<br>Passe une commande pour la voir apparaître ici.</p>
      </div>`;
    return;
  }

  body.innerHTML = `<div style="text-align:center;padding:3rem 0;color:var(--muted)">Chargement…</div>`;

  try {
    const api = await _waitForSuiviAPI();
    const results = await Promise.all(list.map(async (entry) => {
      try {
        const snap = await api.getDoc(api.doc(window.__db, "webOrders", entry.id));
        return snap.exists() ? { id: snap.id, ...snap.data() } : null;
      } catch (e) {
        return null;
      }
    }));
    const orders = results.filter(Boolean);
    if (orders.length === 0) {
      body.innerHTML = `
        <div style="text-align:center;padding:3rem 1rem;color:var(--muted)">
          <div style="font-size:48px;margin-bottom:1rem;opacity:.4">🔍</div>
          <p>Aucune commande retrouvée.<br>Contacte-nous sur WhatsApp si besoin.</p>
        </div>`;
      return;
    }
    renderMesCommandes(orders);
  } catch (e) {
    console.error("[CultureCase] Erreur mes commandes:", e);
    body.innerHTML = `
      <div style="text-align:center;padding:3rem 1rem;color:var(--muted)">
        <p>Impossible de charger tes commandes pour le moment.<br>Réessaie dans un instant.</p>
      </div>`;
  }
}

function renderMesCommandes(orders) {
  const body = document.getElementById("mescommandes-body");
  if (!body) return;

  const cards = orders.map((o) => {
    const st = SUIVI_STATUS[o.status] || SUIVI_STATUS.pending;
    const items = o.items || [];
    const total = items.reduce((s, it) => s + it.unitPrice * it.qty, 0);
    const itemsLabel = items.map((it) => `${it.designName} ×${it.qty}`).join(", ");
    const dateLabel = o.createdAt && typeof o.createdAt.toDate === "function"
      ? o.createdAt.toDate().toLocaleDateString("fr-FR", { day: "numeric", month: "short" })
      : "";
    return `
      <button onclick="location.hash='#/suivi/${o.id}'"
        style="display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:1rem;border:1px solid var(--border);border-radius:var(--radius-lg);background:#fff;cursor:pointer;font-family:inherit;margin-bottom:.75rem">
        <div style="width:38px;height:38px;border-radius:50%;background:${st.bg};display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0">${st.icon}</div>
        <div style="flex:1;min-width:0">
          <div style="font-weight:600;color:var(--ink);font-size:14px">${st.label}</div>
          <div style="font-size:12px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHTML(itemsLabel)}${dateLabel ? " · " + dateLabel : ""}</div>
        </div>
        <div style="font-weight:700;color:var(--ink);font-size:13px;flex-shrink:0">${fp(total)}</div>
      </button>`;
  }).join("");

  body.innerHTML = `
    <div style="font-family:'Bebas Neue',sans-serif;font-size:1.6rem;color:var(--ink);margin-bottom:1.5rem">Mes commandes</div>
    ${cards}`;
}

// ── Sticky mobile order bar ───────────────────────────────────────────────
var CART = []; // [{ designId, name, img, model, qty, price }]

// ── Persistance panier (localStorage) ────────────────────────────────────────
function saveCart() {
  try {
    localStorage.setItem("cc_cart", JSON.stringify(CART));
  } catch (e) {}
}
function loadCart() {
  try {
    const raw = localStorage.getItem("cc_cart");
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      CART.length = 0;
      parsed.forEach((i) => CART.push(i));
    }
  } catch (e) {}
}
loadCart(); // Restaurer au chargement
function syncMobileBar() {
  if (typeof CART !== "undefined") updateCartBadge();
  if (window.innerWidth > 640) return;
  const bar = document.getElementById("mobile-order-bar");
  const pg = document.querySelector(".pg.on")?.id;
  if (!bar) return;

  // Masquer si pas sur page détail ou curD pas défini
  if (pg !== "pg-detail" || !curD) {
    bar.style.display = "none";
    return;
  }

  // Masquer si toutes ruptures de stock
  const hasStock = ALL_MDS.some((m) => getModelStock(curD.id, m) > 0);
  if (!hasStock) {
    bar.style.display = "none";
    return;
  }

  bar.style.display = "block";
  const nameEl = document.getElementById("mob-design-name");
  const priceEl = document.getElementById("mob-price");
  if (nameEl) nameEl.textContent = curD.name;
  if (priceEl) {
    const priceBox = document.getElementById("d-price-display");
    priceEl.textContent = priceBox ? priceBox.textContent : "";
  }
}

// Fermer le menu si clic en dehors
document.addEventListener("click", function (e) {
  const ham = document.getElementById("nav-ham");
  const menu = document.getElementById("nav-mobile");
  if (
    ham &&
    menu &&
    !ham.contains(e.target) &&
    !menu.contains(e.target)
  ) {
    ham.classList.remove("open");
    menu.classList.remove("open");
  }
});

// Afficher hamburger sur mobile
function checkMobile() {
  const ham = document.getElementById("nav-ham");
  if (ham) ham.style.display = window.innerWidth <= 640 ? "flex" : "none";
  syncMobileBar();
}
window.addEventListener("resize", checkMobile);
checkMobile();

// Fil d'Ariane — libellés courts des pages statiques. "detail"/"blogdet"
// (produit/article) n'ont pas d'entrée fixe ici : leur miette finale est
// injectée dynamiquement via opts.crumbExtra (nom du produit / titre de
// l'article), voir openDet()/openBlog().
const BREADCRUMB_LABELS = {
  catalogue: "Catalogue",
  about: "À propos",
  blog: "Blog",
  contact: "Contact",
  faq: "FAQ",
  livraison: "Livraison & retours",
  politique: "Politique commerciale",
  paiement: "Modes de paiement",
  suivi: "Suivi de commande",
  mescommandes: "Mes commandes",
};
function renderBreadcrumb(p, extra) {
  const bar = document.getElementById("breadcrumb-bar");
  if (!bar) return;
  if (p === "home" || (!BREADCRUMB_LABELS[p] && p !== "detail" && p !== "blogdet")) {
    bar.style.display = "none";
    bar.innerHTML = "";
    return;
  }
  const parts = [`<a href="#/" onclick="go('home');return false">Accueil</a>`];
  if (p === "detail") {
    parts.push(`<a href="#/catalogue" onclick="go('catalogue');return false">Catalogue</a>`);
    if (extra) parts.push(`<span aria-current="page">${escapeHTML(extra)}</span>`);
  } else if (p === "blogdet") {
    parts.push(`<a href="#/blog" onclick="go('blog');return false">Blog</a>`);
    if (extra) parts.push(`<span aria-current="page">${escapeHTML(extra)}</span>`);
  } else {
    parts.push(`<span aria-current="page">${BREADCRUMB_LABELS[p]}</span>`);
  }
  bar.style.display = "flex";
  bar.innerHTML = parts.join('<span class="bc-sep" aria-hidden="true">›</span>');
}

function go(p, opts) {
  var target = document.getElementById("pg-" + p);
  if (!target) {
    toast("⚠️ Page introuvable");
    return;
  }
  document
    .querySelectorAll(".pg")
    .forEach((x) => x.classList.remove("on"));
  target.classList.add("on");
  document
    .querySelectorAll(".nb")
    .forEach((x) => x.classList.remove("on"));
  var nb = document.getElementById("nm-" + p);
  if (nb) nb.classList.add("on");
  var nbm = document.getElementById("nm-" + p + "-m");
  if (nbm) nbm.classList.add("on");
  window.scrollTo(0, 0);
  if (p === "catalogue") initCat();
  if (p === "home") initHome();
  if (p === "blog") renderBlog();
  syncMobileBar();
  updatePageTitle(p);
  renderBreadcrumb(p, opts && opts.crumbExtra);
  // Écrire le hash sans déclencher un nouveau hashchange
  if (!opts || !opts.silent) {
    var newHash = (p === "home") ? "#/" : "#/" + p;
    if (location.hash !== newHash) history.pushState(null, "", newHash);
  }
}

const PAGE_TITLES = {
  home: "CultureCase — Coques iPhone · Bamako, Mali",
  catalogue: "Catalogue — CultureCase",
  about: "À propos — CultureCase",
  blog: "Blog — CultureCase",
  contact: "Contact — CultureCase",
  faq: "FAQ — CultureCase",
  livraison: "Livraison & Retours — CultureCase",
  politique: "Politique commerciale — CultureCase",
  paiement: "Modes de paiement — CultureCase",
  suivi: "Suivi de commande — CultureCase",
  mescommandes: "Mes commandes — CultureCase",
  404: "Page introuvable — CultureCase",
};
const PAGE_DESCRIPTIONS = {
  home: "Coques iPhone aux designs culturels africains. Bogolan, N'Ko, Ciwara — patrimoine malien en impression HD. Livraison à Bamako.",
  catalogue: "Découvrez tout le catalogue de coques iPhone CultureCase : designs Bogolan, N'Ko, Ciwara et bien d'autres motifs culturels maliens.",
  about: "L'histoire et la mission de CultureCase : valoriser le patrimoine culturel malien à travers des coques iPhone de qualité.",
  blog: "Articles CultureCase sur la culture malienne, nos designs et les coulisses de la marque.",
  contact: "Contactez CultureCase pour toute question sur nos coques iPhone ou votre commande.",
  faq: "Réponses aux questions fréquentes sur les commandes, la livraison et les designs CultureCase.",
  livraison: "Modalités de livraison et de retour des commandes CultureCase à Bamako et au Mali.",
  politique: "Politique commerciale de CultureCase : garanties, échanges et conditions de vente.",
  paiement: "Modes de paiement acceptés par CultureCase pour vos commandes de coques iPhone.",
  suivi: "Suis ta commande CultureCase en temps réel : statut, articles, et possibilité d'annuler ou modifier tant qu'elle est en attente.",
  mescommandes: "Retrouve toutes tes commandes CultureCase passées depuis cet appareil.",
  404: "Cette page n'existe pas ou plus. Retourne à l'accueil ou au catalogue CultureCase.",
};
const SITE_BASE_URL = "https://viem0s.github.io/Culturecase-site";

function updatePageTitle(p, override, overrideDesc, overridePath) {
  const title = override || PAGE_TITLES[p] || PAGE_TITLES.home;
  const desc = overrideDesc || PAGE_DESCRIPTIONS[p] || PAGE_DESCRIPTIONS.home;
  document.title = title;

  const descEl = document.getElementById("meta-desc");
  if (descEl) descEl.setAttribute("content", desc);
  const ogTitleEl = document.getElementById("meta-og-title");
  if (ogTitleEl) ogTitleEl.setAttribute("content", title);
  const ogDescEl = document.getElementById("meta-og-desc");
  if (ogDescEl) ogDescEl.setAttribute("content", desc);

  const path = overridePath || (p === "home" ? "" : "#/" + (p || ""));
  const url = SITE_BASE_URL + path;
  const canonicalEl = document.getElementById("link-canonical");
  if (canonicalEl) canonicalEl.setAttribute("href", url);
  const ogUrlEl = document.getElementById("meta-og-url");
  if (ogUrlEl) ogUrlEl.setAttribute("content", url);
}

function card(d) {
  const gmEl = document.getElementById("global-model");
  const gm = gmEl ? gmEl.value : "";

  // Badge dispo si modèle sélectionné
  let availBadge = "";
  let stockDot = '<span class="pc-stock-dot dot-ok"></span>';
  let stockHint = "Disponible";
  if (gm) {
    const qty = getModelStock(d.id, gm);
    if (qty === -1) {
      // Pas de données stock pour ce design × modèle
      availBadge = "";
      stockDot = '<span class="pc-stock-dot dot-out"></span>';
      stockHint = `Stock inconnu pour ${gm}`;
    } else if (qty > 0 && qty <= 3) {
      availBadge = `<div class="stock-badge stock-limited">Derniers</div>`;
      stockDot = '<span class="pc-stock-dot dot-lim"></span>';
      stockHint = `${qty} restant${qty > 1 ? "s" : ""} pour ${gm}`;
    } else if (qty > 3) {
      availBadge = `<div class="stock-badge stock-available">Dispo</div>`;
      stockHint = `En stock pour ${gm}`;
    } else {
      availBadge = `<div class="stock-badge stock-out">Rupture</div>`;
      stockDot = '<span class="pc-stock-dot dot-out"></span>';
      stockHint = `Rupture pour ${gm}`;
    }
  }

  const price = gm
    ? getPrice(gm)
    : "3 500 – 5 000 FCFA";
  const isOut = gm && getModelStock(d.id, gm) === 0;

  return `<div class="pcard${isOut ? " is-out" : ""}" tabindex="0" role="button" aria-label="Voir le design ${d.name}" onclick="openDet('${d.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openDet('${d.id}')}">
    <div class="pc-img">
<img src="${cldImg(d.img, 400)}" alt="${d.name}" loading="lazy" onerror="this.parentNode.style.background='var(--sand)'">
<div class="pc-overlay">
  <button class="pc-ov-btn" onclick="event.stopPropagation();openDet('${d.id}')">Voir le design</button>
</div>
${availBadge}
    </div>
    <div class="pc-body">
<div class="pc-name">${d.name}</div>
<div class="pc-hint">${stockDot}${stockHint}</div>
<div class="pc-row">
  <div class="pc-price">${price}</div>
</div>
    </div>
  </div>`;
}

function goToCatalogueWithModel(model) {
  go("catalogue");
  if (model) {
    setTimeout(() => {
      const sel = document.getElementById("global-model");
      if (sel) {
        sel.value = model;
        onGlobalModelChange();
      }
    }, 100);
  }
}

function initHome() {
  if (!DS || DS.length === 0) return; // garde — laisse le skeleton visible tant que Firestore n'a pas répondu
  const grid = document.getElementById("home-grid");
  if (grid) grid.innerHTML = DS.slice(0, 8).map(card).join("");
  galleryIds = DS.slice(0, 8).map((d) => d.id);
  // Stats dynamiques
  const statD = document.getElementById("stat-designs");
  const statM = document.getElementById("stat-models");
  if (statD) statD.textContent = DS.length;
  if (statM) statM.textContent = ALL_MDS.length;
}

function initCat() {
  filt();
}

var activeSort = "popular"; // 'popular' | 'new'

function setSort(sort, btn) {
  activeSort = sort;
  document
    .querySelectorAll("#sort-pop, #sort-new")
    .forEach((b) => b.classList.remove("on"));
  btn.classList.add("on");
  const label = document.getElementById("cat-sort-label");
  if (label)
    label.textContent =
      sort === "popular"
        ? "Tous les designs"
        : "✦ Les 6 derniers ajoutés";
  filt();
}

function toggleDispo(btn) {
  const gm = document.getElementById("global-model")?.value || "";
  if (!gm) return; // guard — le bouton est disabled mais au cas où
  stockFilter = stockFilter === "available" ? "all" : "available";
  btn.classList.toggle("on");
  filt();
}

function onGlobalModelChange() {
  const sel = document.getElementById("global-model");
  const m = sel.value;
  sel.classList.toggle("chosen", !!m);
  const hint = document.getElementById("mb-price-hint");
  const info = document.getElementById("mb-info");
  // Activer/désactiver le bouton "Disponible" selon si un modèle est choisi
  const dispoBtn = document.getElementById("dispo-btn");
  if (dispoBtn) {
    if (m) {
      dispoBtn.disabled = false;
      dispoBtn.style.opacity = "1";
      dispoBtn.style.cursor = "pointer";
      dispoBtn.title = "";
    } else {
      dispoBtn.disabled = true;
      dispoBtn.style.opacity = ".38";
      dispoBtn.style.cursor = "not-allowed";
      dispoBtn.title = "Choisis d'abord ton modèle iPhone";
      // Désactiver le filtre si actif
      if (stockFilter === "available") {
        stockFilter = "all";
        dispoBtn.classList.remove("on");
      }
    }
  }
  if (m) {
    hint.textContent = Number(getModelPrice(m)).toLocaleString("fr-FR") + " FCFA";
    const dispo = DS.filter((d) => getModelStock(d.id, m) > 0).length;
    info.innerHTML = `<strong>${dispo} design${dispo > 1 ? "s" : ""}</strong> disponibles pour ${m}`;
  } else {
    if (hint) hint.textContent = "";
    if (info) info.textContent = "";
  }
  filt();
}

function filt() {
  if (!DS || DS.length === 0) return;
  const q = (document.getElementById("sinp")?.value || "")
    .trim()
    .toLowerCase();
  const gm = document.getElementById("global-model")?.value || "";
  let res = DS.filter((d) => {
    if (
      stockFilter === "available" &&
      gm &&
      getModelStock(d.id, gm) === 0
    )
      return false;
    if (q && !d.name.toLowerCase().includes(q)) return false;
    return true;
  });

  // Tri selon activeSort
  if (activeSort === "popular") {
    // TOUS — ordre éditorial DS[], ruptures totales en fin de liste
    const dsOrder = DS.map((d) => d.id);
    res.sort((a, b) => {
      const aOut = ALL_MDS.every((m) => getModelStock(a.id, m) === 0);
      const bOut = ALL_MDS.every((m) => getModelStock(b.id, m) === 0);
      if (aOut !== bOut) return aOut ? 1 : -1;
      return dsOrder.indexOf(a.id) - dsOrder.indexOf(b.id);
    });
  } else if (activeSort === "new") {
    // NOUVEAUTÉS — les 6 derniers ajoutés (fin de DS[]), du plus récent au plus ancien
    res = [...res].reverse().slice(0, 6);
  }

  // Compteur
  let countTxt = `${res.length} design${res.length > 1 ? "s" : ""}`;
  if (gm) {
    const dispo = res.filter((d) => getModelStock(d.id, gm) > 0).length;
    countTxt += ` · <span style="color:var(--leaf);font-weight:600">${dispo} disponible${dispo > 1 ? "s" : ""} pour ${gm}</span>`;
  }
  document.getElementById("cat-count").innerHTML = countTxt;
  document.getElementById("cat-grid").innerHTML = res.length
    ? res.map(card).join("")
    : `<p style="grid-column:1/-1;text-align:center;padding:4rem;color:var(--muted)">Aucun résultat.</p>`;
  galleryIds = res.map((d) => d.id);
}

function openDet(id, opts) {
  opts = opts || {};
  prevPg =
    document.querySelector(".pg.on")?.id?.replace("pg-", "") ||
    "catalogue";
  curD = DS.find((d) => d.id === id);
  if (!curD) return;
  dQty = 1;
  const imgEl = document.getElementById("d-img");
  imgEl.style.opacity = "0";
  imgEl.src = cldImg(curD.img, 800);
  requestAnimationFrame(() => { imgEl.style.opacity = "1"; });
  document.getElementById("d-name").textContent = curD.name;
  document.getElementById("d-story").textContent = curD.story;
  document.getElementById("d-qty").textContent = "1";
  // sélecteur avec stock visible par modèle
  const sel = document.getElementById("d-mod");
  sel.innerHTML = ALL_MDS.map((m) => {
    const qty = getModelStock(curD.id, m);
    if (qty === 0) return "";
    let label = m;
    if (qty === 1) label += " — 1 restant";
    else if (qty <= 3) label += " — " + qty + " restants";
    return `<option value="${m}">${label}</option>`;
  })
    .filter(Boolean)
    .join("");
  if (!sel.innerHTML)
    sel.innerHTML = '<option value="">Aucun modèle disponible</option>';
  // pré-sélectionner le modèle global si choisi, sinon le premier dispo
  const gm = document.getElementById("global-model")?.value || "";
  // Utiliser gm seulement si ce modèle est bien disponible pour ce design
  const gmAvail = gm && getModelStock(curD.id, gm) > 0;
  const firstAvail = gmAvail
    ? gm
    : ALL_MDS.find((m) => getModelStock(curD.id, m) > 0) || "";
  if (firstAvail) sel.value = firstAvail;
  // pré-remplir infos client si mémorisées
  try {
    const sn = localStorage.getItem("cc_nom") || "";
    const st = localStorage.getItem("cc_tel") || "";
    if (sn) document.getElementById("lf-nom").value = sn;
    if (st) document.getElementById("lf-tel").value = st;
  } catch (e) {}
  toggleLfQuartier();
  updatePrice();
  // Écrire le hash avant go() pour que go() ne l'écrase pas
  var detHash = "#/design/" + curD.id;
  if (opts.nav) {
    if (location.hash !== detHash) history.replaceState(null, "", detHash);
  } else if (location.hash !== detHash) {
    history.pushState(null, "", detHash);
  }
  // Schema Product dynamique pour Google rich results
  injectProductSchema(curD);
  go("detail", { silent: true, crumbExtra: curD.name });
  updatePageTitle(
    null,
    curD.name + " — CultureCase",
    curD.story || undefined,
    detHash,
  );
  renderDetNav();
}

function detNavContext() {
  var ids = galleryIds.length ? galleryIds : DS.map((d) => d.id);
  var idx = ids.indexOf(curD.id);
  if (idx === -1) {
    // design ouvert hors contexte (lien direct) — fallback catalogue complet
    ids = DS.map((d) => d.id);
    idx = ids.indexOf(curD.id);
  }
  return { ids: ids, idx: idx };
}

function renderDetNav() {
  var nav = document.getElementById("det-nav");
  if (!nav || !curD) return;
  var ctx = detNavContext();
  if (ctx.ids.length <= 1) {
    nav.style.display = "none";
    return;
  }
  nav.style.display = "flex";
  document.getElementById("det-nav-count").textContent =
    "Design " + (ctx.idx + 1) + " / " + ctx.ids.length;
}

function navDet(delta) {
  if (!curD) return;
  var ctx = detNavContext();
  if (ctx.ids.length <= 1) return;
  var nextIdx = (ctx.idx + delta + ctx.ids.length) % ctx.ids.length;
  openDet(ctx.ids[nextIdx], { nav: true });
}

function _detNavKeyHandler(e) {
  if (!document.getElementById("pg-detail")?.classList.contains("on")) return;
  var tag = (document.activeElement && document.activeElement.tagName) || "";
  if (["INPUT", "SELECT", "TEXTAREA"].includes(tag)) return;
  if (e.key === "ArrowLeft") navDet(-1);
  if (e.key === "ArrowRight") navDet(1);
}
document.addEventListener("keydown", _detNavKeyHandler);

function injectProductSchema(d) {
  // Supprimer l'éventuel schema précédent
  var old = document.getElementById("schema-product");
  if (old) old.remove();
  // Déterminer disponibilité et prix selon le modèle sélectionné
  var sel = document.getElementById("d-mod");
  var model = sel ? sel.value : "";
  var isG2 = model && MDS_G2.indexOf(model) !== -1;
  var price = String(getModelPrice(model) || (isG2 ? 5000 : 3500));
  var status = getDesignGlobalStatus(d.id);
  var availability = status === "out"
    ? "https://schema.org/OutOfStock"
    : "https://schema.org/InStock";
  var img = cldImg(d.img, 800);
  var url = SITE_BASE_URL + "/#/design/" + d.id;
  var schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "CultureCase — " + d.name,
    "description": d.story,
    "image": img,
    "url": url,
    "brand": { "@type": "Brand", "name": "CultureCase" },
    "category": "Coque iPhone",
    "offers": {
      "@type": "Offer",
      "url": url,
      "priceCurrency": "XOF",
      "price": price,
      "availability": availability,
      "seller": { "@type": "Organization", "name": "CultureCase" }
    }
  };
  var script = document.createElement("script");
  script.id = "schema-product";
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}

function goBack() {
  if (history.length > 1) {
    history.back();
  } else {
    go(prevPg);
  }
}
function dq(d) {
  dQty = Math.max(1, dQty + d);
  document.getElementById("d-qty").textContent = dQty;
  updatePrice();
}

// Affiche/masque le champ quartier selon le mode choisi (fiche produit).
function toggleLfQuartier() {
  const isDelivery = (document.querySelector('input[name="lf-mode"]:checked')?.value || "livraison") === "livraison";
  const wrap = document.getElementById("lf-quartier-wrap");
  if (wrap) wrap.style.display = isDelivery ? "" : "none";
}

var _orderWALock = false;
function orderWA() {
  if (!curD) return;
  if (_orderWALock) return; // évite le double-envoi sur double-clic
  const model = document.getElementById("d-mod").value;
  if (!model) {
    toast("⚠️ Choisis un modèle iPhone d'abord");
    return;
  }
  const nom = (document.getElementById("lf-nom").value || "").trim();
  const tel = (document.getElementById("lf-tel").value || "").trim();
  const isDelivery = (document.querySelector('input[name="lf-mode"]:checked')?.value || "livraison") === "livraison";
  const quartier = (
    document.getElementById("lf-quartier").value || ""
  ).trim();
  if (!nom) {
    toast("⚠️ Indique ton prénom pour qu'on te retrouve");
    return;
  }
  if (!tel) {
    toast("⚠️ Indique ton numéro de téléphone");
    return;
  }
  if (isDelivery && !quartier) {
    toast("⚠️ Indique ton quartier pour la livraison");
    return;
  }
  _orderWALock = true;
  try {
    localStorage.setItem("cc_nom", nom);
    localStorage.setItem("cc_tel", tel);
    if (isDelivery && quartier) localStorage.setItem("cc_quartier", quartier);
  } catch (e) {}
  const safeQty = typeof dQty === "number" && dQty > 0 ? dQty : 1;
  const unitPrice = getModelPrice(model);

  submitWebOrder(
    [{ designId: curD.id, name: curD.name, model, qty: safeQty, price: unitPrice }],
    { nom, tel, quartier: isDelivery ? quartier : "", delivery: isDelivery },
    () => toast("⏳ Connexion lente — ta commande part dès que le réseau repart. Garde cette page ouverte (ou écris-nous sur WhatsApp)."),
  )
    .then((orderId) => {
      showQuickOrderConfirmation(nom, orderId);
      _orderWALock = false;
    })
    .catch((e) => {
      console.error("[CultureCase] Erreur envoi commande:", e);
      toast("❌ Erreur d'envoi — réessaie ou contacte-nous sur WhatsApp");
      _orderWALock = false;
    });
}

function orderQuick(id) {
  const d = DS.find((x) => x.id === id);
  if (!d) return;
  const gm = document.getElementById("global-model")?.value || "";
  if (!gm) {
    toast("⚠️ Choisis un modèle iPhone d'abord");
    return;
  }
  // Commande rapide = ajout au panier + ouverture du panier pour
  // renseigner les coordonnées (nécessaires pour valider une commande directe).
  _doAddToCart(id, gm);
  openCart();
}

// ══════════════════════════════════════════════════════════════════════════════
// SYSTÈME DE PANIER
// ══════════════════════════════════════════════════════════════════════════════

function getCartPrice(model) {
  return getModelPrice(model); // source unique via MODEL_PRICES
}

function cartTotal() {
  return CART.reduce((s, item) => s + item.price * item.qty, 0);
}

function updateCartBadge() {
  const total = CART.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById("cart-badge");
  const label = document.getElementById("cart-count-label");
  if (!badge) return;
  if (total > 0) {
    badge.textContent = total;
    badge.classList.add("visible");
    if (label)
      label.textContent = total + " article" + (total > 1 ? "s" : "");
  } else {
    badge.classList.remove("visible");
    if (label) label.textContent = "Panier";
  }
  document.getElementById("cart-total") &&
    (document.getElementById("cart-total").textContent = fp(cartTotal()));
}

function showCartToast(msg) {
  const t = document.getElementById("cart-toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

let _pickDesignId = null; // design en attente de choix de modèle

function addToCart(designId, modelOverride) {
  const d = DS.find((x) => x.id === designId);
  if (!d) return;

  // Bloquer si rupture totale sur tous les modèles
  const hasAnyStock = ALL_MDS.some((m) => getModelStock(designId, m) > 0);
  if (!hasAnyStock) {
    showCartToast("❌ " + d.name + " est épuisé");
    return;
  }

  const gm = document.getElementById("global-model")?.value || "";

  // Si modèle déjà connu ET en stock → ajout direct fluide
  if (modelOverride || gm) {
    const model = modelOverride || gm;
    // Vérifier le stock pour ce modèle précis
    if (getModelStock(designId, model) === 0) {
      // Ce modèle est épuisé → ouvrir la popup pour choisir un autre
      showCartToast("⚠️ " + model + " épuisé pour ce design");
      // Continuer vers la popup
    } else {
      _doAddToCart(designId, model);
      return;
    }
  }

  // Sinon → ouvrir la popup légère de choix de modèle
  _pickDesignId = designId;
  const nameEl = document.getElementById("model-pick-name");
  if (nameEl) nameEl.textContent = d.name;

  const sel = document.getElementById("model-pick-sel");
  if (sel) {
    sel.innerHTML = ALL_MDS.map((m) => {
      const stock = getModelStock(designId, m);
      if (stock === 0) return ""; // masquer complètement les ruptures
      const label =
        stock <= 2
          ? m + " — " + stock + " restant" + (stock > 1 ? "s" : "")
          : m;
      return `<option value="${m}">${label}</option>`;
    })
      .filter(Boolean)
      .join("");
    if (!sel.innerHTML)
      sel.innerHTML = '<option value="">Aucun modèle disponible</option>';
    // Pré-sélectionner le dernier modèle utilisé si dispo
    const lastModel = localStorage.getItem("cc_last_model");
    const firstDispo =
      lastModel && getModelStock(designId, lastModel) > 0
        ? lastModel
        : ALL_MDS.find((m) => getModelStock(designId, m) > 0);
    if (firstDispo) sel.value = firstDispo;
  }

  // Afficher la popup
  const overlay = document.getElementById("model-pick-overlay");
  const popup = document.getElementById("model-pick-popup");
  if (overlay) overlay.style.display = "block";
  if (popup) {
    popup.style.display = "block";
    setTimeout(() => (popup.style.transform = "translateY(0)"), 10);
  }
}

function closeModelPick() {
  const overlay = document.getElementById("model-pick-overlay");
  const popup = document.getElementById("model-pick-popup");
  if (popup) popup.style.transform = "translateY(100%)";
  setTimeout(() => {
    if (overlay) overlay.style.display = "none";
    if (popup) popup.style.display = "none";
  }, 300);
  _pickDesignId = null;
}

function confirmModelPick() {
  if (!_pickDesignId) return;
  const sel = document.getElementById("model-pick-sel");
  const model = sel ? sel.value : "";
  if (!model || model === "") {
    showCartToast("⚠️ Choisis un modèle");
    return;
  }
  try {
    localStorage.setItem("cc_last_model", model);
  } catch (e) {}
  const designId = _pickDesignId; // capturer avant closeModelPick() qui nullifie _pickDesignId
  closeModelPick();
  setTimeout(() => _doAddToCart(designId, model), 320);
}

function _doAddToCart(designId, model) {
  const d = DS.find((x) => x.id === designId);
  if (!d || !model) return;
  const price = getCartPrice(model);

  const existing = CART.find(
    (i) => i.designId === designId && i.model === model,
  );
  if (existing) {
    existing.qty++;
  } else {
    CART.push({
      designId,
      name: d.name,
      img: d.img,
      model,
      qty: 1,
      price,
    });
  }

  updateCartBadge();
  renderCartItems();
  saveCart();
  showCartToast("✓ " + d.name + " · " + model + " ajouté");
}

function removeFromCart(idx) {
  CART.splice(idx, 1);
  updateCartBadge();
  renderCartItems();
  saveCart();
}

function updateCartQty(idx, delta) {
  const item = CART[idx];
  if (!item) return;
  const _s = getModelStock(item.designId, item.model);
  const maxQty = _s > 0 ? _s : 99; // -1 = pas de données → on laisse libre
  item.qty = Math.min(maxQty, Math.max(1, item.qty + delta));
  updateCartBadge();
  renderCartItems();
  saveCart();
}

function renderCartItems() {
  const container = document.getElementById("cart-items");
  const footer = document.getElementById("cart-footer");
  if (!container) return;

  if (CART.length === 0) {
    container.innerHTML = `
<div class="cart-empty">
  <div class="cart-empty-icon">🛒</div>
  <p>Ton panier est vide.<br>Ajoute des designs pour commander.</p>
  <button class="cart-empty-cta" onclick="closeCart();go('catalogue')">
    Voir le catalogue
  </button>
</div>`;
    if (footer) footer.style.display = "none";
    return;
  }

  // Pré-remplir les champs avec localStorage
  try {
    const sn = localStorage.getItem("cc_nom") || "";
    const st = localStorage.getItem("cc_tel") || "";
    const sq = localStorage.getItem("cc_quartier") || "";
    setTimeout(() => {
      if (
        sn &&
        document.getElementById("cart-nom") &&
        !document.getElementById("cart-nom").value
      )
        document.getElementById("cart-nom").value = sn;
      if (
        st &&
        document.getElementById("cart-tel") &&
        !document.getElementById("cart-tel").value
      )
        document.getElementById("cart-tel").value = st;
      if (
        sq &&
        document.getElementById("cart-quartier") &&
        !document.getElementById("cart-quartier").value
      )
        document.getElementById("cart-quartier").value = sq;
    }, 50);
  } catch (e) {}

  // Construction sécurisée anti-XSS (textContent pour les données utilisateur)
  container.innerHTML = "";
  CART.forEach((item, idx) => {
    const wrap = document.createElement("div");
    wrap.className = "cart-item";

    const imgBox = document.createElement("div");
    imgBox.className = "cart-item-img";
    if (item.img) {
      const img = document.createElement("img");
      img.src = cldImg(item.img, 120);
      img.alt = item.name;
      img.loading = "lazy";
      const fallback = document.createElement("span");
      fallback.style.cssText =
        "font-size:28px;display:none;align-items:center;justify-content:center;width:100%;height:100%";
      fallback.textContent = "📱";
      img.onerror = function () {
        this.style.display = "none";
        fallback.style.display = "flex";
      };
      imgBox.appendChild(img);
      imgBox.appendChild(fallback);
    } else {
      const fallback = document.createElement("span");
      fallback.style.cssText =
        "font-size:28px;display:flex;align-items:center;justify-content:center;width:100%;height:100%";
      fallback.textContent = "📱";
      imgBox.appendChild(fallback);
    }

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const nameEl = document.createElement("div");
    nameEl.className = "cart-item-name";
    nameEl.textContent = item.name;

    const modelEl = document.createElement("div");
    modelEl.className = "cart-item-model";
    modelEl.textContent = item.model;

    const bottom = document.createElement("div");
    bottom.className = "cart-item-bottom";

    const priceEl = document.createElement("div");
    priceEl.className = "cart-item-price";
    priceEl.textContent = fp(item.price * item.qty);

    const qtyEl = document.createElement("div");
    qtyEl.className = "cart-item-qty";
    qtyEl.innerHTML = `<button onclick="updateCartQty(${idx},-1)">−</button><span>${item.qty}</span><button onclick="updateCartQty(${idx},+1)">+</button>`;

    bottom.appendChild(priceEl);
    bottom.appendChild(qtyEl);
    info.appendChild(nameEl);
    info.appendChild(modelEl);
    info.appendChild(bottom);

    const del = document.createElement("button");
    del.className = "cart-item-del";
    del.title = "Retirer";
    del.textContent = "✕";
    del.onclick = () => removeFromCart(idx);

    wrap.appendChild(imgBox);
    wrap.appendChild(info);
    wrap.appendChild(del);
    container.appendChild(wrap);
  });

  if (footer) {
    footer.style.display = "block";
    document.getElementById("cart-total").textContent = fp(cartTotal());
  }
}

function showOrderConfirmation(nom, orderId) {
  const items = document.getElementById("cart-items");
  const footer = document.getElementById("cart-footer");
  if (!items) return;
  if (footer) footer.style.display = "none";

  const prenom = escapeHTML(nom.split(" ")[0]);
  items.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2.5rem 1.5rem;text-align:center;flex:1;gap:1rem">
<div style="width:64px;height:64px;background:rgba(37,211,102,.12);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:32px">✓</div>
<div>
  <div style="font-family:'Bebas Neue',sans-serif;font-size:1.6rem;color:var(--ink);margin-bottom:.3rem">Commande envoyée !</div>
  <div style="font-size:13px;color:var(--muted);line-height:1.6">Merci ${prenom} 🙏<br>Ta commande a bien été reçue.<br>On te confirme <strong style="color:var(--ink)">sous 30 min</strong>.</div>
</div>
<div style="background:var(--sand);border-radius:var(--radius-lg);padding:1rem 1.25rem;width:100%;font-size:12px;color:var(--muted);line-height:1.8;text-align:left">
  <div style="font-weight:700;color:var(--ink);margin-bottom:.4rem;font-size:11px;letter-spacing:1px">ET APRÈS ?</div>
  <div>✅ On vérifie ta commande de notre côté</div>
  <div>⏱ On te répond sous 30 min avec confirmation</div>
  <div>🛵 Livraison le jour même ou le lendemain</div>
</div>
${orderId ? `
<button onclick="closeCart();location.hash='#/suivi/${orderId}'"
  style="width:100%;padding:10px;background:transparent;border:1px solid var(--ember);color:var(--ember);border-radius:var(--radius);font-size:13px;font-weight:600;cursor:pointer;font-family:inherit">
  🔎 Suivre ma commande
</button>` : ""}
<div style="display:flex;gap:8px;width:100%">
  <button onclick="closeCart();go('catalogue')"
    style="flex:1;padding:10px;background:var(--ember);color:#fff;border:none;border-radius:var(--radius);font-size:13px;font-weight:600;cursor:pointer;font-family:inherit">
    Continuer les achats
  </button>
  <button onclick="closeCart()"
    style="padding:10px 16px;background:transparent;border:1px solid var(--border);color:var(--muted);border-radius:var(--radius);font-size:13px;cursor:pointer;font-family:inherit">
    Fermer
  </button>
</div>
    </div>`;
}

// Confirmation de commande rapide (fiche produit, hors panier) — même
// contenu/copy que showOrderConfirmation, mais en overlay autonome puisque
// ce chemin n'a pas de tiroir panier dans lequel s'afficher.
function showQuickOrderConfirmation(nom, orderId) {
  const old = document.getElementById("quick-order-confirm-overlay");
  if (old) old.remove();

  const prenom = escapeHTML(nom.split(" ")[0]);
  const overlay = document.createElement("div");
  overlay.id = "quick-order-confirm-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.style.cssText =
    "position:fixed;inset:0;background:rgba(15,7,0,.55);z-index:500;display:flex;align-items:center;justify-content:center;padding:16px;";
  overlay.innerHTML = `
    <div style="background:#fff;border-radius:var(--radius-lg);max-width:360px;width:100%;padding:2rem 1.5rem;display:flex;flex-direction:column;align-items:center;text-align:center;gap:1rem;box-shadow:0 24px 64px rgba(15,7,0,.35)">
      <div style="width:64px;height:64px;background:rgba(37,211,102,.12);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:32px">✓</div>
      <div>
        <div style="font-family:'Bebas Neue',sans-serif;font-size:1.6rem;color:var(--ink);margin-bottom:.3rem">Commande envoyée !</div>
        <div style="font-size:13px;color:var(--muted);line-height:1.6">Merci ${prenom} 🙏<br>Ta commande a bien été reçue.<br>On te confirme <strong style="color:var(--ink)">sous 30 min</strong>.</div>
      </div>
      <div style="background:var(--sand);border-radius:var(--radius-lg);padding:1rem 1.25rem;width:100%;font-size:12px;color:var(--muted);line-height:1.8;text-align:left">
        <div style="font-weight:700;color:var(--ink);margin-bottom:.4rem;font-size:11px;letter-spacing:1px">ET APRÈS ?</div>
        <div>✅ On vérifie ta commande de notre côté</div>
        <div>⏱ On te répond sous 30 min avec confirmation</div>
        <div>🛵 Livraison le jour même ou le lendemain</div>
      </div>
      ${orderId ? `
      <button onclick="closeQuickOrderConfirmation();location.hash='#/suivi/${orderId}'"
        style="width:100%;padding:10px;background:transparent;border:1px solid var(--ember);color:var(--ember);border-radius:var(--radius);font-size:13px;font-weight:600;cursor:pointer;font-family:inherit">
        🔎 Suivre ma commande
      </button>` : ""}
      <div style="display:flex;gap:8px;width:100%">
        <button onclick="closeQuickOrderConfirmation();go('catalogue')"
          style="flex:1;padding:10px;background:var(--ember);color:#fff;border:none;border-radius:var(--radius);font-size:13px;font-weight:600;cursor:pointer;font-family:inherit">
          Continuer les achats
        </button>
        <button onclick="closeQuickOrderConfirmation()"
          style="padding:10px 16px;background:transparent;border:1px solid var(--border);color:var(--muted);border-radius:var(--radius);font-size:13px;cursor:pointer;font-family:inherit">
          Fermer
        </button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  document.body.style.overflow = "hidden";
  document.addEventListener("keydown", _quickOrderConfirmEscHandler);
}
function closeQuickOrderConfirmation() {
  const overlay = document.getElementById("quick-order-confirm-overlay");
  if (overlay) overlay.remove();
  document.body.style.overflow = "";
  document.removeEventListener("keydown", _quickOrderConfirmEscHandler);
}
function _quickOrderConfirmEscHandler(e) {
  if (e.key === "Escape") closeQuickOrderConfirmation();
}

function openCart() {
  renderCartItems();
  toggleCartQuartier();
  document.getElementById("cart-overlay").classList.add("open");
  document.getElementById("cart-drawer").classList.add("open");
  document.body.style.overflow = "hidden";
  document.addEventListener("keydown", _cartEscHandler);
}

function closeCart() {
  document.getElementById("cart-overlay").classList.remove("open");
  document.getElementById("cart-drawer").classList.remove("open");
  document.body.style.overflow = "";
  document.removeEventListener("keydown", _cartEscHandler);
}
function _cartEscHandler(e) {
  if (e.key === "Escape") closeCart();
}

// Affiche/masque le champ quartier selon le mode choisi (panier).
function toggleCartQuartier() {
  const isDelivery = (document.querySelector('input[name="cart-mode"]:checked')?.value || "livraison") === "livraison";
  const wrap = document.getElementById("cart-quartier-wrap");
  if (wrap) wrap.style.display = isDelivery ? "" : "none";
}

var _cartOrderLock = false;
function cartOrderWA() {
  if (CART.length === 0) return;
  if (_cartOrderLock) return;
  const nom = (document.getElementById("cart-nom").value || "").trim();
  const tel = (document.getElementById("cart-tel").value || "").trim();
  const isDelivery = (document.querySelector('input[name="cart-mode"]:checked')?.value || "livraison") === "livraison";
  const quartier = (
    document.getElementById("cart-quartier").value || ""
  ).trim();

  // Validation minimale
  if (!nom) {
    showCartToast("⚠️ Indique ton prénom pour qu'on te retrouve");
    return;
  }
  if (!tel) {
    showCartToast("⚠️ Indique ton numéro de téléphone");
    return;
  }
  if (isDelivery && !quartier) {
    showCartToast("⚠️ Indique ton quartier pour la livraison");
    return;
  }

  // Mémoriser infos client
  try {
    localStorage.setItem("cc_nom", nom);
    localStorage.setItem("cc_tel", tel);
    if (isDelivery && quartier) localStorage.setItem("cc_quartier", quartier);
  } catch (e) {}

  _cartOrderLock = true;
  const itemsSnapshot = CART.map((i) => ({ ...i }));

  submitWebOrder(
    itemsSnapshot,
    { nom, tel, quartier: isDelivery ? quartier : "", delivery: isDelivery },
    () => showCartToast("⏳ Connexion lente — ta commande part dès que le réseau repart. Garde cette page ouverte (ou écris-nous sur WhatsApp)."),
  )
    .then((orderId) => {
      // Vider le panier et afficher confirmation seulement après succès
      CART.length = 0;
      saveCart();
      updateCartBadge();
      showOrderConfirmation(nom, orderId);
      _cartOrderLock = false;
    })
    .catch((e) => {
      console.error("[CultureCase] Erreur envoi commande:", e);
      showCartToast("❌ Erreur d'envoi — réessaie dans un instant");
      _cartOrderLock = false;
    });
}

// Ajouter depuis la page détail au panier
function addToCartFromDet() {
  if (!curD) return;
  const model = document.getElementById("d-mod").value;
  if (!model) {
    showCartToast("⚠️ Choisis un modèle iPhone d'abord");
    return;
  }
  const stock = getModelStock(curD.id, model);
  if (stock === 0) {
    showCartToast("❌ Ce modèle est épuisé");
    return;
  }
  const price = getCartPrice(model);
  const existing = CART.find(
    (i) => i.designId === curD.id && i.model === model,
  );
  if (existing) {
    const newQty = existing.qty + dQty;
    existing.qty = stock > 0 ? Math.min(newQty, stock) : newQty;
  } else {
    const qty = stock > 0 ? Math.min(dQty, stock) : dQty;
    CART.push({
      designId: curD.id,
      name: curD.name,
      img: curD.img,
      model,
      qty,
      price,
    });
  }
  updateCartBadge();
  renderCartItems();
  saveCart();
  showCartToast("✓ " + curD.name + " · " + model + " ajouté au panier");
  openCart();
}

function sendContact() {
  const n = document.getElementById("cf-n").value.trim();
  const m = document.getElementById("cf-m").value.trim();
  if (!n) {
    toast("⚠️ Votre nom est requis");
    return;
  }
  if (m.length < 10) {
    toast("⚠️ Votre message est trop court");
    return;
  }
  const msg = encodeURIComponent(
    `Bonjour CultureCase 👋\nNom : ${n}\nTéléphone : ${document.getElementById("cf-p").value}\n\n${m}`,
  );
  window.open("https://wa.me/22375992482?text=" + msg, "_blank");
}

// ══ SYSTÈME D'AVIS ═══════════════════════════════════════════════════════════
var _stars = 0;

function pickStar(n) {
  _stars = n;
  document.querySelectorAll("#star-row span").forEach(function (s, i) {
    s.style.color = n > 0 && i < n ? "var(--gold)" : "var(--border2)";
  });
}

function submitAvis() {
  var nom = (document.getElementById("av-nom").value || "").trim();
  var loc = (document.getElementById("av-loc").value || "").trim();
  var txt = (document.getElementById("av-txt").value || "").trim();
  var err = document.getElementById("av-err");
  if (!_stars) {
    err.textContent = "Veuillez choisir une note.";
    err.style.display = "block";
    return;
  }
  if (!nom) {
    err.textContent = "Veuillez indiquer votre prénom.";
    err.style.display = "block";
    return;
  }
  if (txt.length < 15) {
    err.textContent = "Votre avis doit faire au moins 15 caractères.";
    err.style.display = "block";
    return;
  }
  err.style.display = "none";

  // Désactiver le bouton pendant l'envoi
  var btn = document.querySelector(
    '#av-err ~ button, .cf-btn[onclick="submitAvis()"]',
  );
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Envoi…";
  }

  var payload = {
    nom: nom,
    loc: loc || "Bamako, Mali",
    txt: txt,
    stars: _stars,
    status: "pending", // en attente de modération dans le back-office
    createdAt:
      window.__firestoreAPI && window.__firestoreAPI.serverTimestamp
        ? window.__firestoreAPI.serverTimestamp()
        : new Date().toISOString(),
  };

  var db = window.__db;
  var api = window.__firestoreAPI;

  if (db && api && api.addDoc && api.collection) {
    api
      .addDoc(api.collection(db, "reviews"), payload)
      .then(function () {
        _resetAvisForm();
        toast(
          "Merci " +
            nom.split(" ")[0] +
            " ! Votre avis est en cours de vérification. ✨",
        );
        go("home");
      })
      .catch(function (e) {
        console.error("[CultureCase] submitAvis error:", e);
        if (btn) {
          btn.disabled = false;
          btn.textContent = "Publier mon avis →";
        }
        err.textContent = "Erreur d'envoi — vérifiez votre connexion.";
        err.style.display = "block";
      });
  } else {
    // Firestore pas encore prêt (rare) — on réessaie dans 2s
    setTimeout(submitAvis, 2000);
  }
}

function _resetAvisForm() {
  document.getElementById("av-nom").value = "";
  document.getElementById("av-loc").value = "";
  document.getElementById("av-txt").value = "";
  pickStar(0);
  var btn = document.querySelector('.cf-btn[onclick="submitAvis()"]');
  if (btn) {
    btn.disabled = false;
    btn.textContent = "Publier mon avis →";
  }
}

// ══ HASH ROUTING ════════════════════════════════════════════════════════════
function routeFromHash() {
  var hash = location.hash || "#/";
  // #/design/D12
  var detMatch = hash.match(/^#\/design\/(D\d+)$/);
  if (detMatch) {
    var id = detMatch[1];
    // DS peut ne pas encore être peuplé par Firebase — on attend si nécessaire
    var d = DS.find(function(x) { return x.id === id; });
    if (d) {
      openDet(id);
    } else {
      // Firebase pas encore prêt — réessayer après chargement
      var attempts = 0;
      var retry = setInterval(function() {
        attempts++;
        var d2 = DS.find(function(x) { return x.id === id; });
        if (d2) { clearInterval(retry); openDet(id); }
        if (attempts > 20) { clearInterval(retry); go("catalogue"); }
      }, 200);
    }
    return;
  }
  // #/blog/<id> — lien article direct (partage WhatsApp, rafraîchissement)
  var blogMatch = hash.match(/^#\/blog\/(.+)$/);
  if (blogMatch) {
    var blogId = decodeURIComponent(blogMatch[1]);
    var found = BLOG.find(function(x) { return x.id === blogId; });
    if (found) {
      openBlog(blogId);
    } else {
      // BLOG pas encore chargé — réessayer
      var bAttempts = 0;
      var bRetry = setInterval(function() {
        bAttempts++;
        var b2 = BLOG.find(function(x) { return x.id === blogId; });
        if (b2) { clearInterval(bRetry); openBlog(blogId); }
        if (bAttempts > 25) { clearInterval(bRetry); go("blog"); }
      }, 200);
    }
    return;
  }
  // #/suivi/<orderId> — lien de suivi envoyé au client après sa commande
  var suiviMatch = hash.match(/^#\/suivi\/(.+)$/);
  if (suiviMatch) {
    var orderId = decodeURIComponent(suiviMatch[1]);
    go("suivi", { silent: true });
    openSuivi(orderId);
    return;
  }
  // #/mes-commandes — historique des commandes passées depuis cet appareil
  // (localStorage cc_my_orders), aucune recherche par téléphone côté serveur.
  if (hash === "#/mes-commandes") {
    go("mescommandes", { silent: true });
    openMesCommandes();
    return;
  }
  // #/catalogue, #/blog, #/about, #/contact, etc.
  var pageMatch = hash.match(/^#\/([a-z]+)$/);
  if (pageMatch) {
    var pg = pageMatch[1];
    var known = ["home","catalogue","about","blog","contact","faq","livraison","politique","paiement","404"];
    if (known.indexOf(pg) !== -1) {
      go(pg, { silent: true });
      return;
    }
  }
  // #/ ou hash inconnu → page 404 (sauf racine, qui va à home)
  if (hash === "#/" || hash === "") {
    go("home", { silent: true });
  } else {
    go("404", { silent: true });
  }
}

window.addEventListener("hashchange", function() {
  routeFromHash();
});

// Routage initial au chargement de la page
routeFromHash();

// ── Init des carrousels lifestyle (hero + about) ─────────────────────────
// Lancé ici plutôt que dans firebase-init.js pour garantir que cldImg
// est déjà définie au moment de l'exécution (app.js defer > firebase-init.js module).
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", function() {
    initHeroCarousel();
    initAboutCarousel();
  });
} else {
  initHeroCarousel();
  initAboutCarousel();
}

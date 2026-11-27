(() => {
  "use strict";

  const VILLES = window.VILLES || [];
  const TOTAL = VILLES.length;

  const DEPTS = {
    "01": "Ain", "04": "Alpes-de-Haute-Provence", "08": "Ardennes", "09": "Ariège", "11": "Aude",
    "12": "Aveyron", "13": "Bouches-du-Rhône", "14": "Calvados", "15": "Cantal", "16": "Charente",
    "17": "Charente-Maritime", "18": "Cher", "19": "Corrèze", "21": "Côte-d'Or", "22": "Côtes-d'Armor",
    "23": "Creuse", "24": "Dordogne", "27": "Eure", "28": "Eure-et-Loir", "29": "Finistère",
    "30": "Gard", "32": "Gers", "33": "Gironde", "34": "Hérault", "35": "Ille-et-Vilaine",
    "37": "Indre-et-Loire", "38": "Isère", "40": "Landes", "41": "Loir-et-Cher", "43": "Haute-Loire",
    "44": "Loire-Atlantique", "45": "Loiret", "46": "Lot", "47": "Lot-et-Garonne", "48": "Lozère",
    "49": "Maine-et-Loire", "50": "Manche", "51": "Marne", "52": "Haute-Marne", "55": "Meuse",
    "56": "Morbihan", "57": "Moselle", "58": "Nièvre", "59": "Nord", "61": "Orne",
    "62": "Pas-de-Calais", "63": "Puy-de-Dôme", "64": "Pyrénées-Atlantiques", "65": "Hautes-Pyrénées",
    "66": "Pyrénées-Orientales", "67": "Bas-Rhin", "68": "Haut-Rhin", "71": "Saône-et-Loire",
    "72": "Sarthe", "73": "Savoie", "74": "Haute-Savoie", "76": "Seine-Maritime", "77": "Seine-et-Marne",
    "78": "Yvelines", "79": "Deux-Sèvres", "80": "Somme", "81": "Tarn", "82": "Tarn-et-Garonne",
    "83": "Var", "84": "Vaucluse", "85": "Vendée", "86": "Vienne", "87": "Haute-Vienne",
    "88": "Vosges", "89": "Yonne", "91": "Essonne", "95": "Val-d'Oise"
  };

  // le paysage du timbre suit la région dont le nom « sonne »
  const LANDSCAPE = {};
  const assign = (type, codes) => codes.split(" ").forEach((c) => { LANDSCAPE[c] = type; });
  assign("mer", "22 29 35 56 14 50 76 85 17 44 40 66 13 83 34");
  assign("montagne", "73 74 38 04 65 09 64 15 63 43 48 12");
  assign("vigne", "21 51 33 24 47 32 84 30 11 18 37 41 49 46 81 82 16 89 71");
  assign("foret", "67 68 57 88 19 23 87 58 55 08 52 61");

  const MESSAGES = [
    "Il pleut depuis mardi, mais la boulangerie est formidable.",
    "On a visité l'église (fermée) et le lavoir (ouvert).",
    "Le camping est calme, trop calme. Papi s'est fait un ami.",
    "Le maire nous a serré la main. On ne sait toujours pas pourquoi.",
    "Ici tout le monde se connaît. Ils nous connaissent déjà.",
    "Le marché du jeudi vaut le détour. J'ai pris un fromage énorme.",
    "Temps splendide, moustiques aussi. On pense bien à vous.",
    "Nous avons cherché la mer. Il n'y a pas de mer. Très joli quand même.",
    "Fête du village samedi : Tonton s'est inscrit à la pétanque.",
    "Un feu rouge, deux cafés, zéro souci. On adore.",
    "Le GPS ne trouve pas le village. Nous non plus, mais on y est.",
    "Le château se visite le mardi de 14 h à 14 h 30. On l'a raté.",
    "Mamie dit que c'était mieux avant. Avant quoi, on ne sait pas.",
    "La spécialité locale est une tarte dont personne ne connaît le nom.",
    "On dort chez l'habitant. L'habitant ronfle.",
    "Le panneau dit « Village fleuri, 2 fleurs ». On en a compté trois.",
    "On revient l'an prochain, si on retrouve la route.",
    "Le facteur passe à 11 h. Il nous l'a dit trois fois.",
    "Brocante géante dimanche. J'ai failli ramener une armoire.",
    "L'office de tourisme ouvre à 15 h. Il est 14 h 58. On attend."
  ];
  const SIGNATURES = [
    "Grosses bises, les Martin", "Jacqueline et Roger", "Toute la famille", "Ta cousine Odile",
    "Bisous, Kévin", "Mireille", "Les enfants", "Paulette et Jean-Claude", "Bises, Nathalie",
    "Ton parrain", "Gérard (et le chien)", "Sylvie, Marc et les petits"
  ];
  const MONTHS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

  // petit générateur déterministe : la carte n° 37 est toujours la même carte
  const rng = (seed) => () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const pad = (n) => String(n).padStart(3, "0");
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[-'’]/g, " ");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function details(i) {
    const [name, dep] = VILLES[i];
    const r = rng(i * 7919 + 17);
    const day = 1 + Math.floor(r() * 28);
    const month = 4 + Math.floor(r() * 6); // de mai à octobre : la saison des cartes postales
    const year = 1956 + Math.floor(r() * 24);
    const cp = dep + " " + String(Math.floor(r() * 9) + 1) + String(Math.floor(r() * 10)) + "0";
    return {
      n: i + 1, name, dep, deptName: DEPTS[dep] || "",
      cp, date: `${day}·${MONTHS[month]}`, year: String(year),
      hour: `${8 + Math.floor(r() * 10)} H`,
      message: MESSAGES[(i * 7) % MESSAGES.length],
      signature: SIGNATURES[(i * 5 + 3) % SIGNATURES.length],
      tilt: ((r() - .5) * 2.4).toFixed(2),
      pmTilt: (-22 + r() * 24).toFixed(1),
      landscape: LANDSCAPE[dep] || "plaine"
    };
  }

  function stampSvg(type) {
    const scenes = {
      mer: `<rect width="50" height="60" fill="#a9d1ea"/><circle cx="35" cy="17" r="7" fill="#f2b630"/>
            <rect y="36" width="50" height="24" fill="#1f5fa8"/><path d="M14 35V16l10 19z" fill="#fffdf8"/><path d="M8 36h20l-3 4H11z" fill="#d23a2c"/>`,
      montagne: `<rect width="50" height="60" fill="#f5dcae"/><path d="M-2 46 17 18l13 18 7-9 15 19z" fill="#2f5a92"/>
            <path d="M17 18l5 7-3-1-3 3-3-2z" fill="#fffdf8"/><rect y="45" width="50" height="15" fill="#5f8c4a"/>`,
      vigne: `<rect width="50" height="60" fill="#f6e3b6"/><circle cx="14" cy="16" r="6" fill="#d23a2c"/>
            <path d="M-2 40c14-10 34-12 54-6v28H-2z" fill="#7d9b3c"/><path d="M4 56l14-13M14 58l14-14M24 60l14-15M34 60l12-12" stroke="#4e6324" stroke-width="2.2" fill="none"/>`,
      foret: `<rect width="50" height="60" fill="#e1ead9"/><rect y="46" width="50" height="14" fill="#a7c48f"/>
            <path d="M12 12 22 46H2z" fill="#2f6b45"/><path d="M30 18l9 28H21z" fill="#24573a"/><path d="M42 26l7 20H35z" fill="#3f7d52"/>`,
      plaine: `<rect width="50" height="60" fill="#cfe3f1"/><rect y="38" width="50" height="22" fill="#e9c35b"/>
            <path d="M0 48h50v12H0z" fill="#c99a2e"/><path d="M30 38V24l4-9 4 9v14z" fill="#b03a2e"/><path d="M8 38h18v-9H8z" fill="#fffdf8"/>`
    };
    return `<svg viewBox="0 0 50 60" aria-hidden="true">${scenes[type]}
      <text x="3.5" y="57" font-family="Archivo" font-stretch="62%" font-weight="800" font-size="7" fill="#1d1c1a">0,50</text>
      <text x="46.5" y="7.5" text-anchor="end" font-family="Archivo" font-stretch="62%" font-weight="700" font-size="4.6" letter-spacing=".4" fill="#1d1c1a">POSTES</text></svg>`;
  }

  function postmarkSvg(d, id) {
    const top = d.name.toUpperCase();
    const topSize = Math.max(8.5, Math.min(15, 240 / Math.max(top.length, 10)));
    const bottom = `${d.cp} · ${d.deptName.toUpperCase()}`;
    const botSize = Math.max(7, Math.min(11, 200 / Math.max(bottom.length, 12)));
    const waves = [0, 1, 2, 3, 4].map((k) => {
      const y = 38 + k * 16;
      return `<path d="M2 ${y} q12 -7 24 0 t24 0 t24 0 t24 0" stroke-width="2.4"/>`;
    }).join("");
    return `<svg viewBox="0 0 240 140" aria-hidden="true" class="postmark" style="--pm-tilt:${d.pmTilt}deg">
      <defs>
        <path id="pm-top-${id}" d="M118 70a52 52 0 0 1 104 0"/>
        <path id="pm-bot-${id}" d="M122 70a48 48 0 0 0 96 0"/>
      </defs>
      <g stroke="currentColor" fill="none">${waves}
        <circle cx="170" cy="70" r="64" stroke-width="2.6"/>
        <circle cx="170" cy="70" r="36" stroke-width="1.6"/>
      </g>
      <text font-size="${topSize}" letter-spacing=".6"><textPath href="#pm-top-${id}" startOffset="50%" text-anchor="middle">${esc(top)}</textPath></text>
      <text font-size="${botSize}" letter-spacing=".5"><textPath href="#pm-bot-${id}" startOffset="50%" text-anchor="middle" dominant-baseline="hanging">${esc(bottom)}</textPath></text>
      <text x="170" y="62" font-size="11" text-anchor="middle">${d.hour}</text>
      <text x="170" y="77" font-size="14" text-anchor="middle">${d.date}</text>
      <text x="170" y="92" font-size="11" text-anchor="middle">${d.year}</text>
    </svg>`;
  }

  // ce que l'expéditeur écrit au dos (vide = le texte d'origine de la carte)
  const ADDRESS = ["M. et Mme Personne", "3, impasse des Songes", "00000 NULLE-PART"];
  const LIMITS = { m: 160, s: 32, a1: 34, a2: 34, a3: 34 };
  const blankDraft = () => ({ m: "", s: "", a1: "", a2: "", a3: "" });
  let draft = blankDraft();
  let editing = false;
  let received = false;
  const hasDraft = () => Object.values(draft).some((v) => v.trim());

  let uid = 0;
  function cardEl(i) {
    const d = details(i);
    const el = document.createElement("article");
    el.className = "card" + (editing ? " is-editing" : "");
    el.style.setProperty("--tilt", d.tilt + "deg");
    el.setAttribute("aria-label", `Carte postale n° ${d.n} : Bons baisers de ${d.name}`);
    const nameHtml = esc(d.name).replace(/-/g, "-<wbr>");
    const val = (k, fallback) => esc(draft[k].trim() || fallback);
    const field = (k, label, fallback, tag = "input") => tag === "textarea"
      ? `<textarea class="message message-input" data-k="${k}" maxlength="${LIMITS[k]}" rows="3" aria-label="${label}" placeholder="${esc(fallback)}">${esc(draft[k])}</textarea>`
      : `<input class="${k === "s" ? "signature signature-input" : "address-input"}" data-k="${k}" maxlength="${LIMITS[k]}" aria-label="${label}" placeholder="${esc(fallback)}" value="${esc(draft[k])}" autocomplete="off">`;

    const message = editing
      ? `<div class="message-edit">${field("m", "Ton message", d.message, "textarea")}${field("s", "Ta signature", d.signature)}</div>`
      : `<p class="message">${val("m", d.message)}<span class="signature">${val("s", d.signature)}</span></p>`;
    const address = ADDRESS.map((fallback, k) => editing
      ? `<li>${field("a" + (k + 1), ["Nom du destinataire", "Adresse", "Code postal et ville"][k], fallback)}</li>`
      : `<li>${val("a" + (k + 1), fallback)}</li>`).join("");

    const decor = window.LIEUDIT_DECORS
      ? window.LIEUDIT_DECORS.pick(d.landscape, rng(i * 104729 + 3)())
      : { caption: "", svg: "" };
    el.innerHTML = `
      <div class="card-flip">
      <div class="face face-text">
      <div class="card-left">
        <p class="greeting">Bons baisers de</p>
        <h1 class="town"><span class="town-name">${nameHtml}</span></h1>
        ${message}
      </div>
      <div class="card-rule" aria-hidden="true"></div>
      <div class="card-right">
        <div class="stamp">${stampSvg(d.landscape)}</div>
        ${postmarkSvg(d, ++uid)}
        <ul class="address" aria-label="Adresse du destinataire">${address}</ul>
        <p class="card-meta">Carte n° ${pad(d.n)} · ville imaginaire</p>
      </div>
      </div>
      <div class="face face-picture" role="img" aria-label="Vue de ${esc(d.name)} : ${esc(decor.caption)}" aria-hidden="true">
        <div class="picture">${decor.svg}</div>
        <p class="picture-caption"><span>${esc(d.name)} · ${esc(decor.caption)}</span><span>N° ${pad(d.n)}</span></p>
      </div>
      </div>`;
    el.addEventListener("click", (e) => {
      if (editing || e.target.closest("input, textarea, button, a")) return;
      flip(el);
    });
    el.addEventListener("input", (e) => {
      const k = e.target.dataset && e.target.dataset.k;
      if (k) { draft[k] = e.target.value.slice(0, LIMITS[k]); syncHash(); }
    });
    return el;
  }

  // le lien d'une carte : #37, plus ce qui est écrit dessus s'il y a quelque chose
  function hashFor(i) {
    const p = new URLSearchParams();
    Object.entries(draft).forEach(([k, v]) => { if (v.trim()) p.set(k, v.trim()); });
    const q = p.toString();
    return "#" + (i + 1) + (q ? "&" + q : "");
  }
  function syncHash() { if (current >= 0) history.replaceState(null, "", hashFor(current)); }
  function parseHash() {
    const [num, ...rest] = location.hash.slice(1).split("&");
    const n = parseInt(num, 10);
    const p = new URLSearchParams(rest.join("&"));
    const d = blankDraft();
    Object.keys(d).forEach((k) => { d[k] = (p.get(k) || "").slice(0, LIMITS[k]); });
    return { n: n >= 1 && n <= TOTAL ? n - 1 : -1, draft: d };
  }

  // le nom prend toute la place qu'il peut, sans jamais déborder
  function fitName(card) {
    const box = card.querySelector(".town");
    const name = card.querySelector(".town-name");
    if (!box || !name) return;
    const maxH = box.clientHeight;
    const width = box.clientWidth;
    let size = Math.min(width / 2.6, 96, maxH * 0.95);
    name.style.fontSize = size + "px";
    while (size > 16 && (name.scrollWidth > width + 1 || name.offsetHeight > maxH)) {
      size -= 2;
      name.style.fontSize = size + "px";
    }
  }

  // ---------- état : la pioche et les cartes déjà reçues ----------

  const store = {
    load() {
      try { return JSON.parse(localStorage.getItem("lieudit") || "{}"); } catch { return {}; }
    },
    save(state) {
      try { localStorage.setItem("lieudit", JSON.stringify(state)); } catch { /* navigation privée : on oublie */ }
    }
  };

  const saved = store.load();
  const seen = new Set(Array.isArray(saved.seen) ? saved.seen.filter((x) => x >= 0 && x < TOTAL) : []);
  let bag = Array.isArray(saved.bag) ? saved.bag.filter((x) => x >= 0 && x < TOTAL) : [];
  let current = -1;

  function shuffle(arr) {
    for (let k = arr.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [arr[k], arr[j]] = [arr[j], arr[k]];
    }
    return arr;
  }

  function nextFromBag() {
    if (!bag.length) bag = shuffle([...Array(TOTAL).keys()].filter((x) => x !== current));
    return bag.shift();
  }

  // ---------- rendu ----------

  const stack = document.getElementById("stack");
  const counter = document.getElementById("counter");
  const drawBtn = document.getElementById("draw");
  const list = document.getElementById("rack-list");
  const stats = document.getElementById("rack-stats");
  const empty = document.getElementById("rack-empty");
  const search = document.getElementById("search");
  const toast = document.getElementById("toast");

  const receivedNote = document.getElementById("received");
  const editBtn = document.getElementById("edit");

  const flipBtn = document.getElementById("flip");

  // retourner la carte : le décor est au recto, le texte au verso
  function flip(card = stack.querySelector(".card:last-child"), on) {
    if (!card) return;
    const flipped = on === undefined ? !card.classList.contains("is-flipped") : on;
    card.classList.toggle("is-flipped", flipped);
    card.querySelector(".face-text").setAttribute("aria-hidden", String(flipped));
    card.querySelector(".face-picture").setAttribute("aria-hidden", String(!flipped));
    flipBtn.setAttribute("aria-pressed", String(flipped));
    flipBtn.querySelector("span").textContent = flipped ? "Revoir le message" : "Retourner la carte";
  }

  function setReceived(on) {
    received = on;
    receivedNote.hidden = !on;
  }

  function setEditing(on) {
    editing = on;
    flip(undefined, false);
    editBtn.setAttribute("aria-pressed", String(on));
    editBtn.querySelector("span").textContent = on ? "J'ai fini d'écrire" : "Écrire sur la carte";
    rerender();
    if (on) {
      const first = stack.querySelector(".card:last-child textarea");
      if (first) first.focus({ preventScroll: true });
    }
  }

  // redessine la carte du moment sans animation (passage en écriture, etc.)
  function rerender() {
    const prev = stack.querySelector(".card:last-child");
    if (current < 0 || !prev) return;
    const next = cardEl(current);
    prev.replaceWith(next);
    stack.querySelectorAll(".card").forEach((c) => { if (c !== next) c.remove(); });
    fitName(next);
    flip(next, false);
  }

  function show(i, { animate = true } = {}) {
    if (i === current) return;
    const prev = stack.querySelector(".card:last-child");
    const next = cardEl(i);
    stack.appendChild(next);
    fitName(next);
    flip(next, false);

    current = i;
    seen.add(i);
    bag = bag.filter((x) => x !== i);
    store.save({ seen: [...seen], bag });
    syncHash();
    document.title = `Bons baisers de ${VILLES[i][0]} · Lieudit`;
    counter.innerHTML = `Carte <strong>n° ${pad(i + 1)}</strong> sur ${TOTAL} · ${seen.size} reçue${seen.size > 1 ? "s" : ""}`;
    updateRack();

    const motion = animate && !reduceMotion.matches && prev;
    if (!motion) { if (prev) prev.remove(); return; }

    // la nouvelle carte glisse sur la pile, puis le tampon tombe
    const tilt = next.style.getPropertyValue("--tilt");
    next.animate(
      [
        { transform: `translate(14%, -6%) rotate(7deg)`, opacity: 0, offset: 0 },
        { opacity: 1, offset: .25 },
        { transform: `translate(0, 0) rotate(${tilt})`, opacity: 1 }
      ],
      { duration: 620, easing: "cubic-bezier(.16, 1, .3, 1)" }
    );
    const pm = next.querySelector(".postmark");
    pm.animate(
      [
        { transform: `rotate(${pm.style.getPropertyValue("--pm-tilt")}) scale(1.35)`, opacity: 0, filter: "blur(2px)" },
        { transform: `rotate(${pm.style.getPropertyValue("--pm-tilt")}) scale(1)`, opacity: .82, filter: "blur(0)" }
      ],
      { duration: 260, delay: 420, easing: "cubic-bezier(.3, 1.4, .5, 1)", fill: "backwards" }
    );
    const out = prev.animate(
      [
        { transform: getComputedStyle(prev).transform, opacity: 1 },
        { transform: `translate(-4%, 7%) rotate(-5deg) scale(.96)`, opacity: 0 }
      ],
      { duration: 520, easing: "cubic-bezier(.5, 0, .75, 0)", fill: "forwards" }
    );
    out.onfinish = () => prev.remove();
  }

  // le présentoir est rangé par ordre alphabétique, une lettre en tête de chaque groupe
  const initial = (name) => norm(name).charAt(0).toUpperCase();
  function renderRack() {
    const order = [...VILLES.keys()].sort((a, b) =>
      VILLES[a][0].localeCompare(VILLES[b][0], "fr", { sensitivity: "base" }));
    let letter = "";
    list.innerHTML = order.map((i) => {
      const [name, dep] = VILLES[i];
      const l = initial(name);
      const head = l !== letter ? `<li class="rack-letter" data-l="${l}" aria-hidden="true">${l}</li>` : "";
      letter = l;
      return head + `
      <li data-l="${l}"><button class="rack-item" type="button" data-i="${i}" data-q="${esc(norm(name + " " + dep + " " + (DEPTS[dep] || "")))}">
        <span class="rack-num">${pad(i + 1)}</span>
        <span class="rack-name">${esc(name)}</span>
        <span class="rack-dep" title="${esc(DEPTS[dep] || "")}">${dep}</span>
      </button></li>`;
    }).join("");
  }

  function updateRack() {
    list.querySelectorAll(".rack-item").forEach((b) => {
      const i = Number(b.dataset.i);
      b.classList.toggle("is-seen", seen.has(i));
      b.classList.toggle("is-current", i === current);
      if (i === current) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
    const remaining = TOTAL - seen.size;
    stats.textContent = remaining
      ? `${seen.size} reçue${seen.size > 1 ? "s" : ""}, encore ${remaining} à découvrir.`
      : "Collection complète : tu as reçu les 200 cartes. La pioche recommence.";
  }

  function filterRack() {
    const q = norm(search.value.trim());
    let shown = 0;
    list.querySelectorAll(".rack-item").forEach((b) => {
      const match = !q || b.dataset.q.includes(q);
      b.parentElement.hidden = !match;
      if (match) shown++;
    });
    list.querySelectorAll(".rack-letter").forEach((h) => {
      h.hidden = !list.querySelector(`li[data-l="${h.dataset.l}"]:not(.rack-letter):not([hidden])`);
    });
    empty.hidden = shown > 0;
  }

  let toastTimer;
  function say(text) {
    toast.textContent = text;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2200);
  }

  async function copy(text, done) {
    try {
      await navigator.clipboard.writeText(text);
      say(done);
    } catch {
      say("Copie impossible ici. Sélectionne le nom à la main.");
    }
  }

  // ---------- événements ----------

  let busy = false;
  drawBtn.addEventListener("click", () => {
    if (busy) return;
    busy = true;
    // une carte reçue appartient à son destinataire : la suivante repart vierge
    if (received) { draft = blankDraft(); setReceived(false); }
    show(nextFromBag());
    setTimeout(() => { busy = false; }, reduceMotion.matches ? 0 : 380);
  });

  document.getElementById("copy").addEventListener("click", () => {
    if (current >= 0) copy(VILLES[current][0], `« ${VILLES[current][0]} » copié`);
  });

  document.getElementById("share").addEventListener("click", async () => {
    if (current < 0) return;
    const name = VILLES[current][0];
    const url = `${location.origin}${location.pathname}${hashFor(current)}`;
    const text = hasDraft() && !received
      ? `Je t'envoie une carte postale de ${name}. (Cette ville n'existe pas, mais le message, si.)`
      : `Bons baisers de ${name}. (Cette ville n'existe pas.)`;
    if (navigator.share) {
      try { await navigator.share({ title: `Bons baisers de ${name}`, text, url }); return; }
      catch (e) { if (e && e.name === "AbortError") return; }
    }
    copy(`${text} ${url}`, "Lien de la carte copié");
  });

  list.addEventListener("click", (e) => {
    const b = e.target.closest(".rack-item");
    if (!b) return;
    show(Number(b.dataset.i));
    document.querySelector(".desk").scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
  });

  search.addEventListener("input", filterRack);

  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea, button, a") || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === " " || e.key === "ArrowRight") { e.preventDefault(); drawBtn.click(); }
  });

  flipBtn.addEventListener("click", () => {
    if (editing) setEditing(false);
    flip();
  });

  editBtn.addEventListener("click", () => {
    if (received) { draft = blankDraft(); setReceived(false); }
    setEditing(!editing);
  });

  window.addEventListener("hashchange", () => {
    const h = parseHash();
    if (h.n < 0) return;
    draft = h.draft;
    setReceived(hasDraft());
    if (h.n === current) rerender(); else show(h.n);
  });

  let resizeRaf;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(() => stack.querySelectorAll(".card").forEach(fitName));
  });

  // ---------- démarrage ----------

  renderRack();
  const start = parseHash();
  if (start.n >= 0) { draft = start.draft; setReceived(hasDraft()); }
  show(start.n >= 0 ? start.n : nextFromBag(), { animate: false });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => stack.querySelectorAll(".card").forEach(fitName));
  }
})();

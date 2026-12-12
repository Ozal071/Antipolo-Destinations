document.documentElement.classList.add("js");
// ----- Data -----
// PHOTOS: change each img:"..." below to your own photo link (https://...) or file path (images/name.jpg).
// Leave it as "" to keep the emoji.
const spots = [
  {id:1, img:"image/simbahan.jpg", n:"Antipolo Cathedral", c:"culture", e:"⛪", bg:"#ffc233",
   d:"Home of the revered image of Our Lady of Peace and Good Voyage.",
   x:["A major pilgrimage site, especially in May","Visit early for quiet prayer time","Dress modestly","Pilgrims often come on foot or by car, so expect crowds on holidays"]},
  {id:2, img:"image/pinto.jpg", n:"Pinto Art Museum", c:"culture", e:"🎨", bg:"#ff8fa3",
   d:"A Mediterranean-style museum with galleries, gardens and contemporary Filipino art.",
   x:["Whitewashed villas on a hillside","Great for photos and slow walks","Allow 2–3 hours","Tickets are usually limited, so check ahead"]},
  {id:3, img:"image/taktak.jfif", n:"Hinulugang Taktak", c:"nature", e:"💧", bg:"#3fd8c4",
   d:"A scenic waterfall in a national park area, a long-time local favorite.",
   x:["Best viewed after rainy season","Walkways and picnic areas nearby","Water flow varies by season","Bring a light jacket"]},
  {id:4, img:"image/c9.jfif", n:"Cloud 9 &amp; Sierra Madre Views", c:"views", e:"🌄", bg:"#ff7a45",
   d:"Hilltop spots known for sweeping views of Metro Manila and the foothills.",
   x:["Sunsets and city lights are the highlight","Cafés and viewing decks around the area","Go late afternoon","Weekends get crowded"]},
  {id:5, img:"image/bosoboso.jpg", n:"Boso-Boso Highlands", c:"nature", e:"🥾", bg:"#9be04a",
   d:"A highland trail area for light hiking and mountain scenery.",
   x:["Wear grippy shoes","Go early for cooler weather","Bring water and sun protection","Trails can be muddy after rain"]},
  {id:6, img:"image/kape.jpg", n:"Hilltop Cafés &amp; Lookouts", c:"views", e:"☕", bg:"#c4a1ff",
   d:"Cozy cafés and restaurants on the ridges, perfect for sunsets with a view.",
   x:["Try a coffee and kakanin pairing","Evenings are cool and breezy","Reserve for big groups","Many places face the city skyline"]}
];

const foods = [
  {e:"🥜", img:"image/kasuy.jpg", n:"Kasuy (Cashew Nuts)", d:"Roasted, garlic or sweetened, Antipolo's classic pasalubong."},
  {e:"🍡", img:"image/suman.jpg", n:"Suman", d:"Sticky rice cooked in coconut milk and wrapped in leaves."},
  {e:"🥥", img:"image/kamay.jpg", n:"Kalamay", d:"Sweet, chewy coconut-sugar rice cake."},
  {e:"🍚", img:"image/puta.jfif", n:"Puto &amp; Kakanin", d:"Soft steamed rice cakes and other native sweets."},
  {e:"🍖", img:"image/grill.jfif", n:"Grilled Specialties", d:"Hillside restaurants often serve local grilled meats and fresh vegetable dishes."}
];

// ----- State -----
const fav = new Set();
let cat = "all";
const cats = {all:"All", nature:"🌿 Nature", culture:"⛪ Culture", views:"🌅 Views"};
const $ = s => document.querySelector(s);

// ----- Rendering -----
function chips() {
  $("#chips").innerHTML = Object.entries(cats)
    .map(([k, v]) => `<button class="chip ${k === cat ? "on" : ""}" data-c="${k}">${v}</button>`)
    .join("");
}

function grid() {
  $("#grid").innerHTML = spots
    .filter(s => cat === "all" || s.c === cat)
    .map(s => `
      <article class="card">
        ${pic(s)}
        <button class="fav" data-f="${s.id}" aria-label="Save">${fav.has(s.id) ? "♥" : "♡"}</button>
        <div class="body">
          <span class="tag">${cats[s.c].replace(/^\S+ /, "")}</span>
          <h3>${s.n}</h3>
          <p>${s.d}</p>
          <button class="more" data-m="${s.id}">Details →</button>
        </div>
      </article>`)
    .join("");
}

function trip() {
  $("#trip").textContent = `🧳 My Trip (${fav.size})`;
}

// ----- Modal -----
function show(html) {
  $("#box").innerHTML = `<button class="close" id="x">✕</button>` + html;
  $("#modal").classList.add("show");
  $("#x").onclick = hide;
}
function hide() {
  $("#modal").classList.remove("show");
}

// ----- Events -----
document.addEventListener("click", e => {
  const t = e.target;

  // filter chips
  if (t.dataset.c) { cat = t.dataset.c; chips(); grid(); }

  // favorite toggle
  if (t.dataset.f) {
    const i = +t.dataset.f;
    fav.has(i) ? fav.delete(i) : fav.add(i);
    grid(); trip();
  }

  // spot details
  if (t.dataset.m) {
    const s = spots.find(a => a.id == t.dataset.m);
    show(`<div class="em">${s.e}</div><h3>${s.n}</h3><p>${s.d}</p><ul>${s.x.map(i => `<li>${i}</li>`).join("")}</ul>`);
  }

  // click outside modal closes it
  if (t === $("#modal")) hide();
});

// My Trip list
$("#trip").onclick = () => {
  const list = spots.filter(s => fav.has(s.id));
  show(`<h3>🧳 My Antipolo Trip</h3>` + (list.length
    ? `<ul>${list.map(s => `<li>${s.e} ${s.n}</li>`).join("")}</ul><p>Tip: start at the hilltops for sunrise or sunset, then end with kasuy for the ride home.</p>`
    : `<p>Nothing saved yet. Tap ♡ on a spot to add it.</p>`));
};

// Food list + random picker


$("#roll").onclick = () => {
  const i = Math.floor(Math.random() * foods.length), f = foods[i], src = srcOf("f" + i, f);
  $("#pe").innerHTML = src ? `<img class="pimg" src="${src}" alt="${f.n}" onerror="this.replaceWith(document.createTextNode('${f.e}'))">` : f.e;
  $("#pn").innerHTML = f.n;
  $("#pd").innerHTML = f.d;
};

// Light / dark theme toggle
$("#theme").onclick = () => {
  const r = document.documentElement;
  const dark = r.dataset.theme
    ? r.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme:dark)").matches;
  r.dataset.theme = dark ? "light" : "dark";
};

// ----- Photos -----
// Two ways to use photos:
//  1) In files you host yourself: set img:"https://..." or img:"images/name.jpg" in the lists above.
//  2) On the live Claude page (outside links are blocked there): the owner taps "Edit photos" and uploads.
// If there is no photo, the emoji shows.
let cloud = {}, ref = null, assets = null, pickKey = null;
const srcOf = (k, o) => cloud[k] ? "/_blob/" + cloud[k] : o.img;
const cam = k => `<button class="cam" data-p="${k}" title="Add photo">📷</button>` + (cloud[k] ? `<button class="cam rm" data-rp="${k}" title="Remove photo">✕</button>` : "");
function pic(s) {
  const k = "s" + s.id, src = srcOf(k, s);
  return `<div class="pic" style="background-color:${s.bg}"><b class="no">0${s.id}</b><span>${s.e}</span>${src ? `<img src="${src}" alt="${s.n}" onerror="this.remove()">` : ""}${cam(k)}</div>`;
}
function foodList() {
  $("#foods-list").innerHTML = foods.map((f, i) => {
    const k = "f" + i, src = srcOf(k, f);
    return `<div class="food"><i>${f.e}${src ? `<img src="${src}" alt="${f.n}" onerror="this.remove()">` : ""}</i><div><b>${f.n}</b><span>${f.d}</span></div><span class="camwrap">${cam(k)}</span></div>`;
  }).join("");
}
const shrink = f => new Promise((res, rej) => {
  const im = new Image();
  im.onload = () => {
    const k = Math.min(1, 1200 / Math.max(im.width, im.height)), c = document.createElement("canvas");
    c.width = im.width * k; c.height = im.height * k;
    c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
    c.toBlob(b => b ? res(b) : rej(), "image/jpeg", .85);
    URL.revokeObjectURL(im.src);
  };
  im.onerror = rej;
  im.src = URL.createObjectURL(f);
});
async function savePhotoMap(next) {
  try { await ref.set(next); cloud = next; grid(); foodList(); }
  catch (e) { show("<h3>⚠️ Couldn't save</h3><p>The change wasn't saved. Please try again.</p>"); }
}
$("#pick").onchange = async e => {
  const f = e.target.files[0]; e.target.value = "";
  if (!f || !assets || !ref) return;
  try { const r = await assets.upload(await shrink(f)); await savePhotoMap({...cloud, [pickKey]: r.id}); }
  catch (err) { show("<h3>⚠️ Couldn't upload</h3><p>Try a smaller or different image.</p>"); }
};
$("#editph").onclick = () => {
  const on = document.body.classList.toggle("edit");
  $("#editph").textContent = on ? "✓ Done" : "📷 Edit photos";
};
document.addEventListener("click", e => {
  const t = e.target;
  if (t.dataset.p) { pickKey = t.dataset.p; $("#pick").click(); }
  if (t.dataset.rp) { const n = {...cloud}; delete n[t.dataset.rp]; savePhotoMap(n); }
});
// Live page only: shared photo storage (skipped when opened as a plain file)
(async () => {
  if (!window.claude) return;
  try {
    const db = await claude.use("db"); assets = await claude.use("assets");
    if (!db) return;
    ref = db.doc("site/photos");
    ref.onSnapshot(s => { cloud = s.exists ? (s.data() || {}) : {}; grid(); foodList(); });
    if (assets) $("#editph").hidden = false;
  } catch (e) {}
})();

// ----- Scroll reveal + active nav -----
const io = new IntersectionObserver(es => es.forEach(x => {
  if (x.isIntersecting) {
    x.target.classList.add("in");
    document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + x.target.id));
  }
}), {threshold: .15});
document.querySelectorAll(".rv").forEach(s => io.observe(s));

// ----- Start -----
chips();
grid();
foodList();
/* ===== AquaPulse — interactions ===== */
const FALLBACK = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200";

/* ---------- Gallery data ---------- */
const gallery = [
  { title:"Aral Sea Recovery", location:"Kazakhstan / Uzbekistan",
    before:"https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=1200",
    after: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1200",
    desc:"Once the world's 4th largest lake, the Aral Sea collapsed after Soviet irrigation diversion. The North Aral is now slowly recovering thanks to the Kok-Aral dam.",
    tags:["Lake","Restoration","Central Asia"] },
  { title:"Cuyahoga River", location:"Ohio, USA",
    before:"https://images.pexels.com/photos/9324336/pexels-photo-9324336.jpeg?w=1200",
    after: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1200",
    desc:"The Cuyahoga famously caught fire in 1969 due to industrial pollution. Decades of cleanup transformed it into a thriving urban river ecosystem.",
    tags:["River","Industrial","USA"] },
  { title:"Great Barrier Reef Bleaching", location:"Queensland, Australia",
    before:"https://images.unsplash.com/photo-1559825481-12a05cc00344?w=1200",
    after: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?w=1200",
    desc:"Rising sea temperatures cause mass coral bleaching events. Restoration projects are now seeding heat-resistant corals across damaged reefs.",
    tags:["Coral","Climate","Ocean"] },
  { title:"Thames River Revival", location:"London, UK",
    before:"https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=1200",
    after: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200",
    desc:"Declared 'biologically dead' in 1957, the Thames is now home to over 125 species of fish thanks to strict sewage and industrial regulation.",
    tags:["River","Urban","Europe"] },
  { title:"Lake Erie Algae Blooms", location:"North America",
    before:"https://images.pexels.com/photos/2480807/pexels-photo-2480807.jpeg?w=1200",
    after: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    desc:"Agricultural runoff fuels massive toxic algae blooms each summer. Conservation farming and wetland restoration are slowly turning the tide.",
    tags:["Lake","Agriculture","Pollution"] },
  { title:"Ganges Cleanup", location:"India",
    before:"https://images.unsplash.com/photo-1561361398-a8d2b6df3e9b?w=1200",
    after: "https://images.unsplash.com/photo-1567606404787-22a4dcd1bf4f?w=1200",
    desc:"Sacred to over a billion people, the Ganges suffers from sewage and industrial waste. The Namami Gange mission is restoring stretches of the river.",
    tags:["River","Sacred","Asia"] },
  { title:"Plastic Beach to Pristine", location:"Pacific Coastline",
    before:"https://images.pexels.com/photos/2480807/pexels-photo-2480807.jpeg?w=1200",
    after: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
    desc:"Volunteer cleanups remove tons of marine debris each year, restoring nesting habitats for sea turtles and shorebirds.",
    tags:["Beach","Plastic","Volunteer"] },
  { title:"Wetland Restoration", location:"Florida Everglades, USA",
    before:"https://images.unsplash.com/photo-1551845728-6820a30c64e1?w=1200",
    after: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=1200",
    desc:"Drained for agriculture in the 20th century, the Everglades are being rehydrated through the world's largest ecosystem restoration project.",
    tags:["Wetland","Ecosystem","USA"] },
  { title:"Glacier Retreat", location:"Iceland",
    before:"https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=1200",
    after: "https://images.unsplash.com/photo-1520637836862-4d197d17c97a?w=1200",
    desc:"NASA satellite imagery confirms glaciers are losing 267 billion tons of ice annually, feeding sea level rise across the planet.",
    tags:["Glacier","Climate","NASA"] },
  { title:"Mangrove Replanting", location:"Southeast Asia",
    before:"https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1200",
    after: "https://images.unsplash.com/photo-1565118531796-763e5082d113?w=1200",
    desc:"Mangroves store up to 5x more carbon than rainforests. Replanting protects coastlines from storms while restoring marine nurseries.",
    tags:["Mangrove","Carbon","Coast"] }
];

/* ---------- Build gallery ---------- */
const grid = document.getElementById("galleryGrid");
gallery.forEach((g, i) => {
  const card = document.createElement("article");
  card.className = "card reveal";
  card.innerHTML = `
    <div class="card-imgs">
      <span class="tag before">Before</span>
      <span class="tag after">After</span>
      <img src="${g.before}" alt="${g.title} before restoration"
           loading="lazy" referrerpolicy="no-referrer"
           onerror="this.onerror=null;this.src='${FALLBACK}';"/>
      <img src="${g.after}" alt="${g.title} after restoration"
           loading="lazy" referrerpolicy="no-referrer"
           onerror="this.onerror=null;this.src='${FALLBACK}';"/>
    </div>
    <div class="card-body">
      <h4>${g.title}</h4>
      <p>${g.location}</p>
    </div>`;
  card.addEventListener("click", () => openModal(i));
  grid.appendChild(card);
});

/* ---------- Modal ---------- */
const modal = document.getElementById("modal");
function openModal(i){
  const g = gallery[i];
  const b = document.getElementById("mBefore");
  const a = document.getElementById("mAfter");
  b.src = g.before; b.onerror = function(){this.onerror=null;this.src=FALLBACK}; b.alt = g.title + " before";
  a.src = g.after;  a.onerror = function(){this.onerror=null;this.src=FALLBACK}; a.alt = g.title + " after";
  document.getElementById("mTitle").textContent = g.title;
  document.getElementById("mLocation").textContent = g.location;
  document.getElementById("mDesc").textContent = g.desc;
  const meta = document.getElementById("mMeta");
  meta.textContent = "";
  g.tags.forEach(t => { const s = document.createElement("span"); s.textContent = "#" + t; meta.appendChild(s); });
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
}
function closeModal(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
}
modal.addEventListener("click", e => { if (e.target.dataset.close !== undefined) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ---------- Counters ---------- */
function animateCount(el){
  const target = +el.dataset.count;
  const suffix = el.dataset.suffix || "";
  const dur = 1800, start = performance.now();
  function tick(now){
    const p = Math.min(1, (now-start)/dur);
    const eased = 1 - Math.pow(1-p, 3);
    const val = Math.floor(target * eased);
    el.textContent = formatNum(val) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
function formatNum(n){
  if (n >= 1e9) return (n/1e9).toFixed(1)+"B";
  if (n >= 1e6) return (n/1e6).toFixed(1)+"M";
  if (n >= 1e3) return (n/1e3).toFixed(1)+"K";
  return n.toString();
}

/* ---------- Intersection reveal + counters ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting){
      e.target.classList.add("in");
      if (e.target.dataset.count) animateCount(e.target);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".section, .card, .stat, .fact, .tip, .org").forEach(el => {
  el.classList.add("reveal"); io.observe(el);
});
document.querySelectorAll("[data-count]").forEach(el => io.observe(el));

/* ---------- Compare slider ---------- */
const cmp = document.getElementById("compare");
const cmpWrap = cmp.querySelector(".cmp-before-wrap");
const cmpHandle = document.getElementById("cmpHandle");
let dragging = false;
function setCmp(x){
  const rect = cmp.getBoundingClientRect();
  const pct = Math.max(0, Math.min(100, ((x-rect.left)/rect.width)*100));
  cmpWrap.style.width = pct + "%";
  cmpHandle.style.left = pct + "%";
}
const startDrag = e => { dragging = true; e.preventDefault(); };
const moveDrag  = e => {
  if (!dragging) return;
  const x = e.touches ? e.touches[0].clientX : e.clientX;
  setCmp(x);
};
const endDrag = () => dragging = false;
cmpHandle.addEventListener("mousedown", startDrag);
cmpHandle.addEventListener("touchstart", startDrag, {passive:false});
window.addEventListener("mousemove", moveDrag);
window.addEventListener("touchmove", moveDrag, {passive:true});
window.addEventListener("mouseup", endDrag);
window.addEventListener("touchend", endDrag);
cmp.addEventListener("click", e => setCmp(e.clientX));

/* ---------- Quiz ---------- */
const quizData = [
  { q:"How much of Earth's water is fresh and accessible?", a:["About 50%","Around 10%","Less than 1%","Roughly 25%"], correct:2 },
  { q:"How many liters does it take to produce a single cotton T-shirt?", a:["~270 L","~2,700 L","~27,000 L","~270,000 L"], correct:1 },
  { q:"Which everyday action saves the most water?", a:["Shorter showers","Turning off taps while brushing","Fixing leaks","All of the above"], correct:3 },
  { q:"How much plastic enters the oceans each year?", a:["1 million tons","14 million tons","50 million tons","100,000 tons"], correct:1 },
  { q:"Roughly how many people lack safely managed drinking water?", a:["200 million","800 million","2.2 billion","4 billion"], correct:2 }
];
let qIndex = 0, score = 0;
const quizBody = document.getElementById("quizBody");
const quizBar = document.getElementById("quizBar");
function renderQuiz(){
  if (qIndex >= quizData.length){
    quizBar.style.width = "100%";
    quizBody.innerHTML = `
      <div class="quiz-result">
        <p class="muted" style="margin-bottom:10px">You scored</p>
        <div class="score">${score}/${quizData.length}</div>
        <p class="muted" style="margin:14px 0 22px">${score>=4?"Excellent — you're a water guardian.":score>=2?"Good start — keep learning.":"Every journey starts with a drop."}</p>
        <button class="btn btn-primary" onclick="resetQuiz()"><i class='fa-solid fa-rotate'></i> Try Again</button>
      </div>`;
    return;
  }
  const q = quizData[qIndex];
  quizBar.style.width = ((qIndex)/quizData.length*100)+"%";
  quizBody.innerHTML = `
    <h3>${q.q}</h3>
    <div class="opts">${q.a.map((opt,i)=>`<button class="opt" data-i="${i}">${opt}</button>`).join("")}</div>
    <div class="quiz-foot"><span>Question ${qIndex+1} of ${quizData.length}</span><span>Score: ${score}</span></div>`;
  quizBody.querySelectorAll(".opt").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const i = +btn.dataset.i;
      const opts = quizBody.querySelectorAll(".opt");
      opts.forEach(o=>o.style.pointerEvents="none");
      if (i === q.correct){ btn.classList.add("correct"); score++; }
      else { btn.classList.add("wrong"); opts[q.correct].classList.add("correct"); }
      setTimeout(()=>{ qIndex++; renderQuiz(); }, 900);
    });
  });
}
function resetQuiz(){ qIndex=0; score=0; renderQuiz(); }
window.resetQuiz = resetQuiz;
renderQuiz();

/* ---------- Pledge ---------- */
const pledgeBtn = document.getElementById("pledgeBtn");
const pledgeCountEl = document.getElementById("pledgeCount");
let pledges = parseInt(localStorage.getItem("aquapulse_pledges")||"0",10);
pledgeCountEl.textContent = pledges;
pledgeBtn.addEventListener("click", ()=>{
  pledges++;
  localStorage.setItem("aquapulse_pledges", pledges);
  pledgeCountEl.textContent = pledges;
  pledgeBtn.innerHTML = '<i class="fa-solid fa-check"></i> Pledge Taken';
  pledgeBtn.disabled = true;
});

/* ---------- Share + Toast ---------- */
function showToast(msg){
  let t = document.getElementById("aqToast");
  if (!t){
    t = document.createElement("div");
    t.id = "aqToast"; t.className = "aq-toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(()=>t.classList.remove("show"), 2400);
}
async function copyToClipboard(text){
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch(e){}
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch(e){ return false; }
}
const shareBtn = document.getElementById("shareBtn");
if (shareBtn){
  shareBtn.addEventListener("click", async () => {
    const shareData = {
      title: "AquaPulse – Water Awareness",
      text:  "Learn about the global water crisis and how you can help save water.",
      url:   window.location.href
    };
    if (navigator.share) {
      try { await navigator.share(shareData); return; }
      catch(err) { if (err && err.name === "AbortError") return; }
    }
    const ok = await copyToClipboard(window.location.href);
    showToast(ok ? "Link copied successfully!" : "Unable to copy link.");
  });
}

/* ---------- Nav toggle ---------- */
const navEl = document.querySelector(".nav");
document.querySelector(".nav-toggle").addEventListener("click", ()=>navEl.classList.toggle("open"));
navEl.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>navEl.classList.remove("open")));

/* ---------- Year ---------- */
const yrEl = document.getElementById("yr");
if (yrEl) yrEl.textContent = new Date().getFullYear();

/* ---------- Water Usage Calculator ---------- */
(function(){
  const f = document.getElementById("calcForm");
  if (!f) return;
  const ids = ["cShower","cFlush","cLaundry","cDish","cDrink","cCar"];
  const get = id => {
    const el = document.getElementById(id);
    const v = parseFloat(el.value);
    if (!isFinite(v) || v < 0) return 0;
    return Math.min(v, parseFloat(el.max) || v);
  };
  const animate = (el, to) => {
    const from = parseFloat(el.textContent.replace(/[^\d.]/g,"")) || 0;
    const dur = 900, start = performance.now();
    const step = now => {
      const p = Math.min(1, (now-start)/dur);
      const eased = 1 - Math.pow(1-p,3);
      const val = Math.round(from + (to-from)*eased);
      el.textContent = val.toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  function calc(){
    const shower = get("cShower"), flush = get("cFlush"),
          laundry = get("cLaundry"), dish = get("cDish"),
          drink = get("cDrink"), car = get("cCar");
    const showerL  = shower * 9;          // ~9 L/min
    const flushL   = flush * 6;           // 6 L/flush
    const laundryL = (laundry * 50) / 7;  // 50 L/load
    const dishL    = (dish * 15) / 7;     // 15 L/load
    const carL     = (car * 150) / 30;    // 150 L/wash
    const daily = showerL + flushL + laundryL + dishL + drink + carL;
    const monthly = daily * 30;
    const yearly  = daily * 365;
    let score = Math.round(100 - (daily / 5));
    score = Math.max(0, Math.min(100, score));
    animate(document.getElementById("rDaily"),   Math.round(daily));
    animate(document.getElementById("rMonthly"), Math.round(monthly));
    animate(document.getElementById("rYearly"),  Math.round(yearly));
    animate(document.getElementById("rScore"),   score);
    document.getElementById("rBar").style.width = score + "%";
    document.getElementById("rTier").textContent =
        score >= 80 ? "Excellent — you're a water guardian."
      : score >= 60 ? "Great — small tweaks can push you higher."
      : score >= 40 ? "Average — meaningful savings are within reach."
      :               "High footprint — your changes can have major impact.";
    const tips = [];
    if (shower > 5)  tips.push("Cutting shower time by " + Math.round(shower-5) + " min saves ~" + Math.round((shower-5)*9*365) + " L per year.");
    if (flush > 4)   tips.push("Consider a dual-flush toilet — older models use 2–3× more water per flush.");
    if (laundry > 3) tips.push("Wait for full laundry loads and use eco mode to cut water use by up to 40%.");
    if (dish > 5)    tips.push("Modern dishwashers use less water than hand-washing — run them only when full.");
    if (car > 2)     tips.push("Use commercial car washes that recycle water, or wash with a bucket instead of a hose.");
    if (drink < 1.5) tips.push("Stay hydrated — aim for ~2 L of drinking water per day for your health.");
    if (!tips.length) tips.push("You're already doing great. Share AquaPulse to inspire others!");
    const ul = document.getElementById("rTips");
    ul.textContent = "";
    tips.forEach(t => {
      const li = document.createElement("li");
      li.textContent = t;
      ul.appendChild(li);
    });
  }
  document.getElementById("calcBtn").addEventListener("click", calc);
  document.getElementById("calcReset").addEventListener("click", () => {
    const defaults = {cShower:8,cFlush:5,cLaundry:3,cDish:4,cDrink:2,cCar:2};
    Object.entries(defaults).forEach(([k,v]) => document.getElementById(k).value = v);
    calc();
  });
  ids.forEach(id => document.getElementById(id).addEventListener("input", calc));
  calc();
})();

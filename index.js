// ====== Data (edit links here) ======
const EMAIL = "pranjpatil08@gmail.com";

const PROJECTS = [
  {
    name: "Telco Customer Churn Predictor",
    subtitle: "XGBoost • MLflow • FastAPI • Gradio • Docker • AWS",
    tags: ["ML", "MLOps", "FastAPI", "AWS", "Docker"],
    desc:
      "End-to-end churn prediction system with a production-style inference pipeline, MLflow tracking, Dockerized deployment, and a clean web UI for instant predictions.",
    bullets: [
      "Reusable inference module as the single source of truth",
      "MLflow experiment tracking + model versioning",
      "CI/CD pipeline for container build & push",
    ],
    code: "#", // put GitHub repo link
    demo: "#", // put live demo link (optional)
  },
  {
    name: "MediBot (RAG PDF Chatbot)",
    subtitle: "LLMs • Vector DB • Streamlit UI • Strict citations",
    tags: ["RAG", "LLM", "Streamlit", "Vector DB"],
    desc:
      "Medical document assistant that answers strictly from uploaded PDFs with citations, retrieval controls, and a branded UI experience.",
    bullets: [
      "Multi-PDF support + document selector",
      "Grounded answers with sources",
      "Downloadable chat history + UX shortcuts",
    ],
    code: "#",
    demo: "#",
  },
  {
    name: "Deep RL Grid Worlds",
    subtitle: "Gymnasium environments • Tabular RL • Deep RL experiments",
    tags: ["Reinforcement Learning", "Python"],
    desc:
      "Custom environments (warehouse robot, traffic lights, Wumpus World) solved with tabular methods and deep RL baselines.",
    bullets: [
      "Deterministic + stochastic MDP variants",
      "Q-learning evaluation suite (reward curves, epsilon decay)",
      "Rendering and step-by-step episode playback",
    ],
    code: "#",
    demo: "#",
  },
];

// ====== UI helpers ======
const $ = (id) => document.getElementById(id);

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1600);
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
    toast("Email copied ✅");
  } catch {
    // fallback
    const ta = document.createElement("textarea");
    ta.value = EMAIL;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    toast("Email copied ✅");
  }
}

function createProjectCard(p) {
  const wrap = document.createElement("div");
  wrap.className = "card";

  const badges = p.tags
    .map((t) => `<span class="badge">${t}</span>`)
    .join("");

  const bullets = (p.bullets || [])
    .map((b) => `<li>${b}</li>`)
    .join("");

  const codeBtn =
    p.code && p.code !== "#"
      ? `<a class="btn ghost small" href="${p.code}" target="_blank" rel="noreferrer">Code</a>`
      : "";

  const demoBtn =
    p.demo && p.demo !== "#"
      ? `<a class="btn primary small" href="${p.demo}" target="_blank" rel="noreferrer">Live Demo</a>`
      : `<button class="btn primary small" type="button" data-demo="true">Request Demo</button>`;

  wrap.innerHTML = `
    <div class="proj-top">
      <div>
        <div class="proj-title">${p.name}</div>
        <div class="proj-sub">${p.subtitle}</div>
      </div>
    </div>
    <div class="proj-desc">${p.desc}</div>

    <div class="badges">${badges}</div>

    <ul class="list">${bullets}</ul>

    <div class="proj-actions">
      ${demoBtn}
      ${codeBtn}
    </div>
  `;

  const demoFallback = wrap.querySelector('[data-demo="true"]');
  if (demoFallback) {
    demoFallback.addEventListener("click", () => {
      toast("Add your demo link in index.js → demo: \"https://...\" ✅");
    });
  }
  return wrap;
}

function uniqueTags(projects) {
  const set = new Set();
  projects.forEach((p) => p.tags.forEach((t) => set.add(t)));
  return ["All", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
}

function renderTags(tags) {
  const row = $("tagRow");
  row.innerHTML = "";
  tags.forEach((t) => {
    const btn = document.createElement("button");
    btn.className = "tag" + (t === "All" ? " active" : "");
    btn.textContent = t;
    btn.addEventListener("click", () => setActiveTag(t));
    row.appendChild(btn);
  });
}

let activeTag = "All";
let query = "";

function setActiveTag(tag) {
  activeTag = tag;
  // toggle active class
  document.querySelectorAll(".tag").forEach((b) => {
    b.classList.toggle("active", b.textContent === tag);
  });
  renderProjects();
}

function renderProjects() {
  const grid = $("projectsGrid");
  grid.innerHTML = "";

  const q = query.trim().toLowerCase();

  const filtered = PROJECTS.filter((p) => {
    const matchesQuery =
      !q ||
      (
        p.name +
        " " +
        p.subtitle +
        " " +
        p.desc +
        " " +
        (p.bullets || []).join(" ")
      )
        .toLowerCase()
        .includes(q);

    const matchesTag = activeTag === "All" || p.tags.includes(activeTag);
    return matchesQuery && matchesTag;
  });

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "card";
    empty.innerHTML = `<h3>No projects match your search.</h3><p class="muted">Try another keyword or tag.</p>`;
    grid.appendChild(empty);
    return;
  }

  filtered.forEach((p) => {
    const card = createProjectCard(p);
    grid.appendChild(card);
  });
}

// ====== Reveal on scroll ======
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("show");
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ====== Mobile menu ======
function toggleMenu() {
  const menu = $("mobileMenu");
  const isOpen = menu.style.display === "block";
  menu.style.display = isOpen ? "none" : "block";
}

$("hamburger").addEventListener("click", toggleMenu);
$("mobileMenu").querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => ($("mobileMenu").style.display = "none"));
});

// ====== Search ======
$("searchInput").addEventListener("input", (e) => {
  query = e.target.value;
  renderProjects();
});

// ====== Email copy buttons ======
$("copyEmailBtn").addEventListener("click", copyEmail);
$("copyEmailBtn2").addEventListener("click", copyEmail);
$("copyEmailBtn3").addEventListener("click", copyEmail);

// ====== Footer year ======
$("year").textContent = new Date().getFullYear();

// ====== Init ======
renderTags(uniqueTags(PROJECTS));
renderProjects();

// BuildRight Construction — practice website. All data below is sample data.
const projects = [
  { title: "Sample Family Home", category: "residential", area: "2,400 sq ft", detail: "Double-storey home with courtyard (sample project)." },
  { title: "Sample Office Fit-Out", category: "commercial", area: "6,000 sq ft", detail: "Open-plan office, meeting rooms and reception (sample project)." },
  { title: "Sample Kitchen Renovation", category: "renovation", area: "320 sq ft", detail: "Full kitchen rebuild with new plumbing and wiring (sample project)." },
  { title: "Sample Apartment Block", category: "residential", area: "18,000 sq ft", detail: "12-unit block with basement parking (sample project)." },
  { title: "Sample Retail Store", category: "commercial", area: "1,800 sq ft", detail: "Shopfront, shelving and lighting installation (sample project)." },
  { title: "Sample Bathroom Upgrade", category: "renovation", area: "140 sq ft", detail: "Waterproofing, tiling and sanitary fittings (sample project)." }
];

const grid = document.getElementById("projectGrid");
const count = document.getElementById("projectCount");

function renderProjects(filter) {
  const visible = projects.filter(p => filter === "all" || p.category === filter);
  grid.innerHTML = visible.map(p =>
    `<article><span class="tag">${p.category}</span><h3>${p.title}</h3><p>${p.detail}</p><p class="muted">Area: ${p.area}</p></article>`
  ).join("");
  count.textContent = `Showing ${visible.length} of ${projects.length} sample projects.`;
}
renderProjects("all");

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// Cost estimator
document.getElementById("estimateForm").addEventListener("submit", e => {
  e.preventDefault();
  const rate = Number(document.getElementById("projectType").value);
  const area = Number(document.getElementById("area").value);
  const finish = Number(document.getElementById("finish").value);
  const result = document.getElementById("estimateResult");
  if (!area || area < 100) { result.textContent = "Please enter an area of at least 100 sq ft."; return; }
  const total = Math.round(rate * area * finish);
  result.textContent = `Sample estimate: PKR ${total.toLocaleString("en-PK")} (practice figure only, not a quotation).`;
});

// FAQ accordion (native details elements, built from data)
const faqs = [
  ["How long does a sample home take to build?", "Timelines depend on size and approvals; this practice site uses sample figures only."],
  ["Do you provide a written quotation?", "A real company would; here the estimator simply demonstrates JavaScript calculation."],
  ["Is this a real business?", "No. BuildRight Construction is a practice project with sample data."]
];
document.getElementById("faqList").innerHTML = faqs.map(([q, a]) =>
  `<details><summary>${q}</summary><p>${a}</p></details>`).join("");

// Contact form validation
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();
  const out = document.getElementById("formResult");
  if (name.length < 3) { out.textContent = "Please enter your full name."; return; }
  if (!/^[0-9+\-\s]{10,15}$/.test(phone)) { out.textContent = "Please enter a valid phone number."; return; }
  if (message.length < 10) { out.textContent = "Please write a little more about your project."; return; }
  out.textContent = `Thanks, ${name}. Your sample request has been noted (demo form — nothing was sent).`;
  e.target.reset();
});

// Animated counters + mobile nav
document.querySelectorAll("[data-count]").forEach(el => {
  const target = Number(el.dataset.count); let current = 0;
  const step = Math.max(1, Math.ceil(target / 40));
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = current + "+";
  }, 30);
});
const toggle = document.getElementById("navToggle");
toggle.addEventListener("click", () => {
  const nav = document.getElementById("mainNav");
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

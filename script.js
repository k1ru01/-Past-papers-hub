const papers = [
  {
    exam: "A/L",
    subject: "Combined Mathematics",
    year: "2024",
    medium: "Tamil",
    note: "Paper I & II with structured marking scheme",
    paperLink: "#",
    markingLink: "#"
  },
  {
    exam: "A/L",
    subject: "Engineering Technology (ETECH)",
    year: "2024",
    medium: "Tamil",
    note: "Official past paper for focused revision",
    paperLink: "#",
    markingLink: "#"
  },
  {
    exam: "A/L",
    subject: "Science for Technology (SFT)",
    year: "2024",
    medium: "Tamil",
    note: "Structured & essay questions with guide",
    paperLink: "#",
    markingLink: "#"
  },
  {
    exam: "A/L",
    subject: "ICT",
    year: "2024",
    medium: "English",
    note: "MCQ & essay paper with marking scheme",
    paperLink: "#",
    markingLink: "#"
  },
  {
    exam: "O/L",
    subject: "Mathematics",
    year: "2023",
    medium: "Tamil",
    note: "Part A & B past paper bundle",
    paperLink: "#",
    markingLink: "#"
  }
];

let activeExam = "all";

const papersList = document.getElementById("papersList");
const mediumFilter = document.getElementById("mediumFilter");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const pills = document.querySelectorAll(".pill");

const modal = document.getElementById("previewModal");
const modalMeta = document.getElementById("modalMeta");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalExternal = document.getElementById("modalExternal");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalCloseBg = document.getElementById("modalCloseBg");

function openPreview(item, kind) {
  const link = kind === "paper" ? item.paperLink : item.markingLink;
  const label = kind === "paper" ? "Past Paper PDF" : "Marking Scheme";
  modalMeta.textContent = `${item.exam} • ${item.year} • ${item.medium}`;
  modalTitle.textContent = `${item.subject} — ${label}`;

  if (link === "#" || !link) {
    modalBody.innerHTML = `Drive link innum add pannala. <strong>script.js</strong>-la intha paper-oda Google Drive <code>/preview</code> link add panna, direct-a inga preview varum!`;
    modalExternal.style.display = "none";
  } else {
    modalBody.innerHTML = `Ready to open <strong>${item.subject} (${item.year})</strong> ${label} on Google Drive.`;
    modalExternal.href = link;
    modalExternal.style.display = "inline-flex";
  }

  modal.hidden = false;
}

function closePreview() {
  modal.hidden = true;
}

function displayPapers() {
  const mediumVal = mediumFilter.value;
  const searchVal = searchInput.value.trim().toLowerCase();

  const filtered = papers.filter((item) => {
    const matchExam = activeExam === "all" || item.exam === activeExam;
    const matchMedium = mediumVal === "all" || item.medium === mediumVal;
    const matchSearch =
      item.subject.toLowerCase().includes(searchVal) ||
      item.year.includes(searchVal) ||
      item.exam.toLowerCase().includes(searchVal);

    return matchExam && matchMedium && matchSearch;
  });

  resultCount.textContent = `Showing ${filtered.length} paper${filtered.length === 1 ? "" : "s"}`;
  papersList.innerHTML = "";

  if (filtered.length === 0) {
    papersList.innerHTML = `<div class="card"><p>No matching papers found. Try another exam, medium, or year.</p></div>`;
    return;
  }

  filtered.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "card";
    card.style.animationDelay = `${index * 55}ms`;
    card.innerHTML = `
      <div class="card-top">
        <span class="year-pill">${item.exam} • ${item.year}</span>
        <span class="medium-pill">${item.medium}</span>
      </div>
      <h3>${item.subject}</h3>
      <p>${item.note}</p>
      <div class="card-actions">
        <button class="btn btn-paper" data-action="paper">Paper PDF</button>
        <button class="btn btn-marking" data-action="marking">Marking</button>
      </div>
    `;
    card.querySelector('[data-action="paper"]').addEventListener("click", () => openPreview(item, "paper"));
    card.querySelector('[data-action="marking"]').addEventListener("click", () => openPreview(item, "marking"));
    papersList.appendChild(card);
  });
}

pills.forEach((pill) => {
  pill.addEventListener("click", () => {
    pills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    activeExam = pill.dataset.exam;
    displayPapers();
  });
});

mediumFilter.addEventListener("change", displayPapers);
searchInput.addEventListener("input", displayPapers);
modalCloseBtn.addEventListener("click", closePreview);
modalCloseBg.addEventListener("click", closePreview);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closePreview();
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
displayPapers();

const papers = [
  {
    exam: "A/L",
    subject: "Combined Mathematics",
    year: "2024",
    medium: "Tamil",
    note: "Paper I & II with structured marking guide",
    paperLink: "https://drive.google.com/YOUR_PAPER_LINK",
    markingLink: "https://drive.google.com/YOUR_MARKING_LINK"
  },
  {
    exam: "A/L",
    subject: "Engineering Technology (ETECH)",
    year: "2024",
    medium: "Tamil",
    note: "Full official exam set for practical revision",
    paperLink: "https://drive.google.com/YOUR_PAPER_LINK",
    markingLink: "https://drive.google.com/YOUR_MARKING_LINK"
  },
  {
    exam: "A/L",
    subject: "ICT",
    year: "2024",
    medium: "English",
    note: "MCQ & essay paper with scheme",
    paperLink: "https://drive.google.com/YOUR_PAPER_LINK",
    markingLink: "https://drive.google.com/YOUR_MARKING_LINK"
  },
  {
    exam: "O/L",
    subject: "Mathematics",
    year: "2023",
    medium: "Tamil",
    note: "Part A & B past paper bundle",
    paperLink: "https://drive.google.com/YOUR_PAPER_LINK",
    markingLink: "https://drive.google.com/YOUR_MARKING_LINK"
  }
];

const papersList = document.getElementById("papersList");
const examFilter = document.getElementById("examFilter");
const mediumFilter = document.getElementById("mediumFilter");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");

function displayPapers() {
  const examVal = examFilter.value;
  const mediumVal = mediumFilter.value;
  const searchVal = searchInput.value.trim().toLowerCase();

  const filtered = papers.filter((item) => {
    const matchExam = examVal === "all" || item.exam === examVal;
    const matchMedium = mediumVal === "all" || item.medium === mediumVal;
    const matchSearch =
      item.subject.toLowerCase().includes(searchVal) ||
      item.year.includes(searchVal) ||
      item.exam.toLowerCase().includes(searchVal);

    return matchExam && matchMedium && matchSearch;
  });

  resultCount.textContent = `${filtered.length} paper${filtered.length === 1 ? "" : "s"} ready`;
  papersList.innerHTML = "";

  if (filtered.length === 0) {
    papersList.innerHTML = `<div class="card"><p>No matching papers found. Try another year or subject.</p></div>`;
    return;
  }

  filtered.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "card";
    card.style.animationDelay = `${index * 60}ms`;
    card.innerHTML = `
      <div class="card-top">
        <span class="year-pill">${item.exam} • ${item.year}</span>
        <span class="medium-pill">${item.medium}</span>
      </div>
      <h3>${item.subject}</h3>
      <p>${item.note}</p>
      <div class="buttons">
        <a href="${item.paperLink}" target="_blank" rel="noopener noreferrer" class="btn btn-paper">Paper PDF</a>
        <a href="${item.markingLink}" target="_blank" rel="noopener noreferrer" class="btn btn-marking">Marking</a>
      </div>
    `;
    papersList.appendChild(card);
  });
}

// Scroll reveal observer
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Animated counters
document.querySelectorAll(".stat-num").forEach((el) => {
  const target = Number(el.dataset.target || 0);
  const suffix = el.textContent.replace(/[0-9]/g, "");
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 28));

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = `${target}${suffix}`;
      clearInterval(timer);
    } else {
      el.textContent = `${current}${suffix}`;
    }
  }, 35);
});

examFilter.addEventListener("change", displayPapers);
mediumFilter.addEventListener("change", displayPapers);
searchInput.addEventListener("input", displayPapers);

displayPapers();

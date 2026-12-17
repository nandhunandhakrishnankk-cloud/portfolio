/* =====================================================
   PART 1: YOUR DETAILS (edit this part)
   Keep the quotes and commas exactly as they are.
   ===================================================== */

// Leave "" until you have the real value.
const links = {
  github: "",    // e.g. "https://github.com/your-username"
  linkedin: "",  // e.g. "https://www.linkedin.com/in/your-name"
  email: "",     // e.g. "you@example.com"
  resume: ""     // e.g. "resume.pdf" (put the file next to index.html)
};

const profilePhotoFile = ""; // e.g. "images/me.jpg"

// Lines shown by the typing animation
const typingWords = [
  "Learning to code, one program at a time",
  "Curious about web design",
  "Building small projects"
];

// SKILLS: level 1 = Exploring, 2 = Learning, 3 = Practising.
// Delete any skill you have not started learning.
const skills = {
  "Programming Languages": [["C", 1], ["Python", 1], ["Java", 1], ["JavaScript", 1]],
  "Web Development": [["HTML", 2], ["CSS", 2], ["JavaScript", 1]],
  "CS Fundamentals": [["Data Structures & Algorithms", 1], ["Object-Oriented Programming", 1], ["Database Management", 1], ["Computer Networks", 1], ["Operating Systems", 1]],
  "Tools & Platforms": [["Git & GitHub", 1], ["VS Code", 2], ["MySQL", 1], ["Linux basics", 1]]
};

// ACHIEVEMENTS
// When an entry is real: fill in the details and change sample to false.
// image = "images/proof.jpg", link = "https://..."  (both optional)
function sampleAchievement(category, title, description) {
  return { category, title, description, date: "Academic year: add yours", image: "", link: "", sample: true };
}

const achievements = [
  sampleAchievement("Academic", "Semester result or academic award", "Add a real grade, subject rank or department recognition."),
  sampleAchievement("Programming", "Coding problems or competition", "Add your HackerRank progress, a challenge you completed or a contest you joined."),
  sampleAchievement("Projects", "A project you finished", "For example a calculator, portfolio site or Python mini project that you built."),
  sampleAchievement("Technical Events", "Hackathon, workshop or presentation", "Add the event name, the organiser and what you did there."),
  sampleAchievement("Learning", "Course or certification", "Add an online or NPTEL course that you completed."),
  sampleAchievement("Leadership", "Volunteering or peer learning", "Add an event you helped run or a study session you led.")
];

// PROJECTS: status is "Planned", "In progress" or "Completed"
function project(title, status, tech, description, details) {
  return { title, status, tech, description, details, image: "", github: "", demo: "" };
}

const projects = [
  project("Personal Portfolio Website", "In progress", ["HTML", "CSS", "JavaScript"], "This website: a home for my learning journey.", "Practises responsive layout, DOM updates and form validation."),
  project("Simple Calculator", "Planned", ["HTML", "CSS", "JavaScript"], "A browser calculator for basic arithmetic.", "Goal: learn events, functions and input handling."),
  project("Student Record Management", "Planned", ["Python"], "Add, search, update and delete student records.", "Goal: practise lists, dictionaries and file handling."),
  project("To-Do List App", "Planned", ["JavaScript"], "Add tasks, tick them off and keep them saved.", "Goal: learn arrays and browser storage."),
  project("Library Management System", "Planned", ["Python", "MySQL"], "Track books, members and issue or return dates.", "Goal: connect Python to a database and write SQL."),
  project("Number Guessing Game", "Planned", ["Python"], "Guess a random number with higher or lower hints.", "Goal: practise loops and conditions."),
  project("Tic-Tac-Toe", "Planned", ["HTML", "CSS", "JavaScript"], "A two-player game on a 3×3 grid.", "Goal: practise arrays and game logic.")
];

// CERTIFICATES: same idea as achievements
function sampleCertificate(title) {
  return { title, issuer: "[Issuing organisation]", date: "[Completion date]", image: "", sample: true };
}

const certificates = [
  sampleCertificate("Programming certificate"),
  sampleCertificate("Python certification"),
  sampleCertificate("Web development certification"),
  sampleCertificate("Database certification"),
  sampleCertificate("Technical workshop certificate"),
  sampleCertificate("Online course completion")
];

// ACTIVITIES: [type, description]. Delete the ones that do not apply.
const activities = [
  ["College workshop", "Topic, date and what you learned."],
  ["Technical seminar", "Speaker or topic and date."],
  ["Coding bootcamp", "Organiser, duration and focus."],
  ["Hackathon", "Event name, your team role and what you built."],
  ["Department activity", "Activity name and your part in it."],
  ["Tech fest", "Fest name and the events you joined."],
  ["Volunteering", "Event you helped with and your responsibility."],
  ["Peer-learning session", "Topic you studied or taught with classmates."]
];


/* =====================================================
   PART 2: HELPER FUNCTIONS
   ===================================================== */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// Draws a simple placeholder picture, so no image files are needed
function placeholder(text, width = 640, height = 360) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <rect width="100%" height="100%" fill="#1C2541"/>
    <circle cx="85%" cy="15%" r="90" fill="#FF7A30" opacity="0.25"/>
    <text x="50%" y="50%" fill="#F4A261" font-family="sans-serif" font-size="28" text-anchor="middle">${text}</text>
  </svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

function openModal(title, image, text) {
  $("#modalTitle").textContent = title;
  $("#modalImage").src = image || placeholder("Proof not added yet");
  $("#modalImage").alt = image ? "Proof for " + title : "Placeholder: no proof image added yet";
  $("#modalText").textContent = text;
  $("#modal").showModal();
}


/* =====================================================
   PART 3: BUILD THE PAGE FROM THE DATA
   ===================================================== */
const levelNames = ["", "Exploring", "Learning", "Practising"];

$("#skillsGrid").innerHTML = Object.entries(skills).map(([group, list]) => `
  <article class="card">
    <h3>${group}</h3>
    <ul class="skill-list">
      ${list.map(([name, level]) => `
        <li>${name}
          <span class="dots">
            ${[1, 2, 3].map((n) => `<i class="${n <= level ? "on" : ""}" aria-hidden="true"></i>`).join("")}
            <span>${levelNames[level]}</span>
          </span>
        </li>`).join("")}
    </ul>
  </article>`).join("");

$("#achievementGrid").innerHTML = achievements.map((a, i) => `
  <article class="card achievement" data-category="${a.category}">
    <img class="thumb" src="${a.image || placeholder("Proof placeholder")}" alt="Proof for ${a.title}${a.image ? "" : " (placeholder)"}">
    <span class="tag">${a.category}</span>${a.sample ? '<span class="tag tag-sample">Sample</span>' : ""}
    <h3>${a.title}</h3>
    <p>${a.description}</p>
    <p><small>📅 ${a.date}</small></p>
    <div class="btn-row">
      <button type="button" class="btn btn-small" data-proof="${i}">View proof</button>
      ${a.link ? `<a class="btn btn-small" href="${a.link}" target="_blank" rel="noopener">Open link ↗</a>` : ""}
    </div>
  </article>`).join("");

// Filter buttons are made from the categories above
const categories = ["All", ...new Set(achievements.map((a) => a.category))];
$("#filters").innerHTML = categories.map((c, i) =>
  `<button type="button" class="filter-btn ${i === 0 ? "active" : ""}" aria-pressed="${i === 0}">${c}</button>`).join("");

$("#projectGrid").innerHTML = projects.map((p, i) => `
  <article class="card project">
    <img class="thumb" src="${p.image || placeholder(p.title)}" alt="Preview of ${p.title}${p.image ? "" : " (placeholder)"}">
    <div><span class="tag">${p.status}</span></div>
    <h3>${p.title}</h3>
    <p>${p.description}</p>
    <div class="details" id="details${i}"><p>${p.details}</p></div>
    <button type="button" class="hint" aria-expanded="false" aria-controls="details${i}">More details +</button>
    <div>${p.tech.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
    <div class="btn-row">
      <a class="btn btn-small" href="${p.github || "#"}" data-missing="${p.github ? "" : "GitHub repository"}">GitHub</a>
      <a class="btn btn-small btn-primary" href="${p.demo || "#"}" data-missing="${p.demo ? "" : "Live demo"}">Live Demo</a>
    </div>
  </article>`).join("");

$("#certificateGrid").innerHTML = certificates.map((c, i) => `
  <article class="card">
    <img class="thumb" src="${c.image || placeholder("Certificate placeholder")}" alt="${c.title}${c.image ? "" : " (placeholder)"}">
    ${c.sample ? '<span class="tag tag-sample">Sample</span>' : ""}
    <h3>${c.title}</h3>
    <p>${c.issuer}<br>${c.date}</p>
    <div class="btn-row"><button type="button" class="btn btn-small" data-certificate="${i}">View Certificate</button></div>
  </article>`).join("");

$("#activityList").innerHTML = activities.map(([type, text]) => `
  <li class="card">
    <span class="tag">[Date]</span><span class="tag tag-sample">Sample</span>
    <h3>${type}</h3>
    <p>${text}</p>
  </li>`).join("");

$("#profilePhoto").src = profilePhotoFile || placeholder("Your photo", 400, 400);
if (profilePhotoFile) $("#profilePhoto").alt = "Photo of Nandha Krishnan K K";
$("#year").textContent = new Date().getFullYear();


/* =====================================================
   PART 4: LINKS, BUTTONS AND INTERACTIONS
   ===================================================== */
// Connect GitHub, LinkedIn, email and resume links
$$("[data-link]").forEach((element) => {
  const type = element.dataset.link;
  const value = links[type];

  if (!value) {
    element.addEventListener("click", (event) => {
      event.preventDefault();
      showToast(`Add your ${type} in js/script.js`);
    });
    return;
  }

  element.href = type === "email" ? "mailto:" + value : value;
  if (type === "resume") element.setAttribute("download", "");
  else if (type !== "email") {
    element.target = "_blank";
    element.rel = "noopener";
  }
});
if (links.email) $("#emailText").textContent = links.email;

// One click listener handles all the cards
document.addEventListener("click", (event) => {
  const target = event.target;

  if (target.dataset.missing) {
    event.preventDefault();
    showToast(target.dataset.missing + " link not added yet");
  } else if (target.dataset.proof) {
    const a = achievements[target.dataset.proof];
    openModal(a.title, a.image, a.sample ? "Sample entry. Replace it with a real achievement." : a.description);
  } else if (target.dataset.certificate) {
    const c = certificates[target.dataset.certificate];
    openModal(c.title, c.image, c.sample ? "Sample entry. No certificate has been added yet." : `${c.issuer} · ${c.date}`);
  } else if (target.closest(".project") && !target.closest("a")) {
    const card = target.closest(".project");
    const isOpen = card.classList.toggle("open");
    const hint = card.querySelector(".hint");
    hint.textContent = isOpen ? "Fewer details −" : "More details +";
    hint.setAttribute("aria-expanded", isOpen);
  }
});

$("#modalClose").addEventListener("click", () => $("#modal").close());
$("#modal").addEventListener("click", (event) => {
  if (event.target === $("#modal")) $("#modal").close(); // click outside
});

// Achievement category filter
$("#filters").addEventListener("click", (event) => {
  if (!event.target.matches(".filter-btn")) return;
  const chosen = event.target.textContent;
  $$(".filter-btn").forEach((button) => {
    button.classList.toggle("active", button === event.target);
    button.setAttribute("aria-pressed", button === event.target);
  });
  $$(".achievement").forEach((card) => {
    card.hidden = chosen !== "All" && card.dataset.category !== chosen;
  });
});

// Hamburger menu
const hamburger = $("#hamburger");
function setMenu(open) {
  $("#navLinks").classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", open);
  hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  hamburger.textContent = open ? "✕" : "☰";
}
hamburger.addEventListener("click", () => setMenu(!$("#navLinks").classList.contains("open")));
$$("#navLinks a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") setMenu(false); });

// Dark / light mode (the choice is remembered if the browser allows it)
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $("#themeToggle").textContent = theme === "light" ? "☾" : "☀";
  $("#themeToggle").setAttribute("aria-label", `Switch to ${theme === "light" ? "dark" : "light"} mode`);
  try { localStorage.setItem("theme", theme); } catch (e) { /* storage blocked */ }
}
let savedTheme = "dark";
try { savedTheme = localStorage.getItem("theme") || "dark"; } catch (e) { /* storage blocked */ }
setTheme(savedTheme);
$("#themeToggle").addEventListener("click", () =>
  setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light"));

// Highlight the current section and show the back-to-top button
function onScroll() {
  let current = "home";
  $$("main section").forEach((section) => {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = section.id;
  });
  // At the very bottom, the last section is the active one
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) current = "contact";
  if (current === "education") current = "activities"; // no menu item of its own

  $$("#navLinks a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  $("#toTop").classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll);
onScroll();
$("#toTop").addEventListener("click", () => window.scrollTo({ top: 0 }));

// Reveal sections as they scroll into view
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  });
  $$(".reveal").forEach((element) => observer.observe(element));
}

// Typing animation
let wordIndex = 0;
let letterCount = 0;
let deleting = false;
function type() {
  const word = typingWords[wordIndex];
  letterCount += deleting ? -1 : 1;
  $("#typing").textContent = word.slice(0, letterCount);

  let delay = deleting ? 35 : 75;
  if (!deleting && letterCount === word.length) {
    deleting = true;
    delay = 1500;
  } else if (deleting && letterCount === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % typingWords.length;
    delay = 400;
  }
  setTimeout(type, delay);
}
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  $("#typing").textContent = typingWords[0];
} else {
  type();
}


/* =====================================================
   PART 5: CONTACT FORM VALIDATION
   ===================================================== */
function checkField(id) {
  const input = $("#" + id);
  const value = input.value.trim();
  let message = "";

  if (!value) message = "Please fill in this field.";
  else if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = "Please enter a valid email address.";
  else if (id === "message" && value.length < 10) message = "Please write at least 10 characters.";

  $("#" + id + "Error").textContent = message;
  input.classList.toggle("invalid", message !== "");
  input.setAttribute("aria-invalid", message !== "");
  return message === "";
}

$("#contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const results = ["name", "email", "subject", "message"].map(checkField);
  const status = $("#formStatus");

  if (results.includes(false)) {
    status.textContent = "Please fix the fields marked above.";
    return;
  }
  if (!links.email) {
    status.textContent = "Your details look good, but nothing was sent: the site owner has not added an email address yet.";
    return;
  }

  const subject = encodeURIComponent($("#subject").value.trim());
  const body = encodeURIComponent(`${$("#message").value.trim()}\n\nFrom: ${$("#name").value.trim()} (${$("#email").value.trim()})`);
  window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`;
  status.textContent = "Not sent yet: press send in your email app. If nothing opened, email " + links.email;
});

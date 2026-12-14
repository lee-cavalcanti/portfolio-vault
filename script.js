/*
  N9 PRIVATE ARCHIVE
  Add or edit your projects in the PROJECTS array below.
  Image paths are relative to this file, e.g. "img/my-project.jpg".
*/

const PROJECTS = [
  {
    title: "KIRI — SOUND ARCHIVE",
    type: "WEB DESIGN / 2026",
    description: "A digital identity and experimental web archive for an independent beatmaker based in Tokyo.",
    image: "img/project-01.jpg",
    link: "#",
    imageId: "IMG_0001"
  },
  {
    title: "PROJECT ARCHIVE",
    type: "INTERFACE DESIGN / 2026",
    description: "A compact archive interface for presenting selected creative work and collaborations.",
    image: "img/project-02.jpg",
    link: "#",
    imageId: "IMG_0002"
  },
  {
    title: "CHROME STUDY",
    type: "ART DIRECTION / 2025",
    description: "An independent visual experiment exploring metallic surfaces, typography and digital culture.",
    image: "img/project-03.jpg",
    link: "#",
    imageId: "IMG_0003"
  },
  {
    title: "EDITORIAL FRAGMENTS",
    type: "GRAPHIC DESIGN / 2025",
    description: "A series of graphic compositions developed through type, image and editorial rhythm.",
    image: "img/project-04.jpg",
    link: "#",
    imageId: "IMG_0004"
  },
  {
    title: "NIGHT SYSTEM",
    type: "VISUAL EXPERIMENT / 2024",
    description: "A personal study in atmosphere, contrast and late-night interface aesthetics.",
    image: "img/project-05.jpg",
    link: "#",
    imageId: "IMG_0005"
  },
  {
    title: "FORM / FUNCTION",
    type: "IDENTITY DESIGN / 2024",
    description: "An exploration of visual systems, flexible identity elements and digital applications.",
    image: "img/project-06.jpg",
    link: "#",
    imageId: "IMG_0006"
  }
];

const $ = (selector) => document.querySelector(selector);
const gate = $("#gate");
const loading = $("#loading");
const archive = $("#archive");
const floppy = $("#floppy");
const drive = $(".drive");
const diskZone = $("#disk-zone");
const insertButton = $("#insert-button");

let records = [];
let currentIndex = 0;
let isUnlocked = false;
let dragOffset = { x: 0, y: 0 };
let pointerStart = null;

function showScreen(screen) {
  [gate, loading, archive].forEach((item) => item.classList.remove("active"));
  screen.classList.add("active");
}

function updateClock() {
  $("#clock").textContent = new Date().toLocaleTimeString("en-GB", { hour12: false });
}
updateClock();
setInterval(updateClock, 1000);

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function unlockArchive() {
  if (isUnlocked) return;
  isUnlocked = true;
  floppy.classList.remove("dragging");
  drive.classList.remove("drag-over");
  $("#drive-status").textContent = "DISK ACCEPTED";
  $("#drive-status").style.color = "var(--green)";
  floppy.style.display = "none";

  showScreen(loading);
  const fill = $("#progress-fill");
  const message = $("#loading-message");
  const log = $("#loading-log");
  const steps = [
    ["READING DISK CONTENTS...", "CHECKING DIRECTORY STRUCTURE"],
    ["VERIFYING ACCESS KEY...", "KEY ACCEPTED / PERMISSIONS OK"],
    ["MOUNTING SELECTED RECORDS...", "RANDOMIZING DISPLAY SEQUENCE"],
    ["OPENING ARCHIVE...", "CONNECTION ESTABLISHED"]
  ];
  let progress = 0;
  let step = 0;

  const timer = setInterval(() => {
    progress = Math.min(progress + 4 + Math.random() * 13, 100);
    fill.style.width = `${progress}%`;
    const nextStep = Math.min(Math.floor(progress / 26), steps.length - 1);
    if (nextStep !== step) step = nextStep;
    message.textContent = steps[step][0];
    log.textContent = steps[step][1];

    if (progress >= 100) {
      clearInterval(timer);
      records = shuffle(PROJECTS);
      currentIndex = 0;
      renderRecord();
      window.setTimeout(() => showScreen(archive), 350);
    }
  }, 100);
}

function lockArchive() {
  isUnlocked = false;
  floppy.style.display = "";
  floppy.style.transform = "";
  $("#drive-status").textContent = "AWAITING DISK";
  $("#drive-status").style.color = "var(--red)";
  $("#progress-fill").style.width = "0%";
  showScreen(gate);
}

function renderRecord() {
  if (!records.length) return;
  const item = records[currentIndex];
  $("#record-image").src = item.image;
  $("#record-image").alt = item.title;
  $("#record-image").onerror = function () {
    this.onerror = null;
    this.src = "https://placehold.co/1000x700/111419/a6ff9d?text=ADD+YOUR+PROJECT+IMAGE";
  };
  $("#record-type").textContent = item.type;
  $("#record-title").textContent = item.title;
  $("#record-description").textContent = item.description;
  $("#image-index").textContent = item.imageId || `IMG_${String(currentIndex + 1).padStart(4, "0")}`;
  $("#record-count").textContent = `RECORD ${String(currentIndex + 1).padStart(2, "0")} / ${String(records.length).padStart(2, "0")}`;

  const link = $("#record-link");
  if (item.link && item.link !== "#") {
    link.href = item.link;
    link.hidden = false;
  } else {
    link.hidden = true;
  }

  const progress = $("#gallery-progress");
  progress.replaceChildren();
  records.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `progress-dot${index === currentIndex ? " active" : ""}`;
    dot.setAttribute("aria-label", `Go to record ${index + 1}`);
    dot.addEventListener("click", () => {
      currentIndex = index;
      renderRecord();
    });
    progress.append(dot);
  });
}

function moveRecord(direction) {
  if (!records.length) return;
  currentIndex = (currentIndex + direction + records.length) % records.length;
  renderRecord();
}

$("#previous-button").addEventListener("click", () => moveRecord(-1));
$("#next-button").addEventListener("click", () => moveRecord(1));
$("#lock-button").addEventListener("click", lockArchive);
insertButton.addEventListener("click", unlockArchive);
floppy.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    unlockArchive();
  }
});

document.addEventListener("keydown", (event) => {
  if (!archive.classList.contains("active")) {
    if (event.key === "Enter" && gate.classList.contains("active")) unlockArchive();
    return;
  }
  if (event.key === "ArrowRight") moveRecord(1);
  if (event.key === "ArrowLeft") moveRecord(-1);
  if (event.key === "Escape") lockArchive();
});

// Pointer-based drag works with mouse, pen and touch.
// The visible INSERT button remains available as an accessible fallback.
floppy.addEventListener("pointerdown", (event) => {
  if (isUnlocked) return;
  pointerStart = { x: event.clientX, y: event.clientY };
  const rect = floppy.getBoundingClientRect();
  dragOffset = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  floppy.setPointerCapture(event.pointerId);
  floppy.classList.add("dragging");
});

floppy.addEventListener("pointermove", (event) => {
  if (!pointerStart || isUnlocked) return;
  const dx = event.clientX - pointerStart.x;
  const dy = event.clientY - pointerStart.y;
  if (Math.abs(dx) + Math.abs(dy) > 5) {
    floppy.style.transform = `translate(${dx}px, ${dy}px) rotate(4deg) scale(1.04)`;
    const driveRect = drive.getBoundingClientRect();
    const inside = event.clientX >= driveRect.left &&
      event.clientX <= driveRect.right &&
      event.clientY >= driveRect.top &&
      event.clientY <= driveRect.bottom;
    drive.classList.toggle("drag-over", inside);
  }
});

floppy.addEventListener("pointerup", (event) => {
  if (!pointerStart || isUnlocked) return;
  const driveRect = drive.getBoundingClientRect();
  const inside = event.clientX >= driveRect.left &&
    event.clientX <= driveRect.right &&
    event.clientY >= driveRect.top &&
    event.clientY <= driveRect.bottom;
  pointerStart = null;
  floppy.classList.remove("dragging");
  drive.classList.remove("drag-over");
  if (inside) {
    unlockArchive();
  } else {
    floppy.style.transform = "";
  }
});

floppy.addEventListener("pointercancel", () => {
  pointerStart = null;
  floppy.classList.remove("dragging");
  drive.classList.remove("drag-over");
  floppy.style.transform = "";
});

// Swipe navigation on the project display.
const imageArea = $(".record-image-wrap");
imageArea.addEventListener("touchstart", (event) => {
  pointerStart = { x: event.changedTouches[0].clientX, y: event.changedTouches[0].clientY };
}, { passive: true });
imageArea.addEventListener("touchend", (event) => {
  if (!pointerStart) return;
  const dx = event.changedTouches[0].clientX - pointerStart.x;
  if (Math.abs(dx) > 45) moveRecord(dx < 0 ? 1 : -1);
  pointerStart = null;
}, { passive: true });

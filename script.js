
/*
  N9 PRIVATE ARCHIVE
  LIVE WEBSITE PREVIEWS

  Add or edit projects in the PROJECTS array.
  Each project uses its published website URL.
*/

const PROJECTS = [
  {
    title: "KIRI — SOUND ARCHIVE",
    type: "WEB DESIGN / 2026",
    description: "A digital identity and experimental web archive for an independent beatmaker based in Tokyo.",
    url: "https://lee-cavalcanti.github.io/kiri-sound-archive/",
    imageId: "WEB_0001"
  },
  {
    title: "PROJECT ARCHIVE",
    type: "INTERFACE DESIGN / 2026",
    description: "A curated digital archive presenting selected client projects, independent concepts and creative collaborations.",
    url: "https://lee-cavalcanti.github.io/project-archive/",
    imageId: "WEB_0002"
  },
  {
    title: "KASUMI — FASHION ARCHIVE",
    type: "WEB DESIGN / 2026",
    description: "An independent fashion-house website concept inspired by Tokyo's underground fashion culture and editorial aesthetics.",
    url: "https://lee-cavalcanti.github.io/kasumi-fashion-archive/",
    imageId: "WEB_0003"
  },
  {
    title: "BAHIA COAST SURF PRO",
    type: "WEB DESIGN / 2026",
    description: "A digital experience for a fictional surf event inspired by the coastline, visual culture and atmosphere of Bahia.",
    url: "https://lee-cavalcanti.github.io/bahia-coast-surf-pro/",
    imageId: "WEB_0004"
  },
  {
    title: "PRODUZAÊ",
    type: "WEB DESIGN / 2026",
    description: "An institutional website developed for Produzaê, a creative production company.",
    url: "https://lee-cavalcanti.github.io/produzae-website/",
    imageId: "WEB_0005"
  }
];


/* =================================
   DOM ELEMENTS
================================= */

const $ = (selector) => document.querySelector(selector);

const gate = $("#gate");
const loading = $("#loading");
const archive = $("#archive");

const floppy = $("#floppy");
const drive = $(".drive");
const insertButton = $("#insert-button");

const preview = $("#record-preview");
const previewOpen = $("#preview-open");
const recordLink = $("#record-link");

const previousButton = $("#previous-button");
const nextButton = $("#next-button");
const lockButton = $("#lock-button");

const progress = $("#gallery-progress");


/* =================================
   STATE
================================= */

let records = [];
let currentIndex = 0;
let isUnlocked = false;

let dragStart = null;
let touchStart = null;


/* =================================
   SCREEN MANAGEMENT
================================= */

function showScreen(screen) {
  [gate, loading, archive].forEach((item) => {
    if (item) item.classList.remove("active");
  });

  if (screen) screen.classList.add("active");
}


/* =================================
   CLOCK
================================= */

function updateClock() {
  const clock = $("#clock");

  if (!clock) return;

  clock.textContent = new Date().toLocaleTimeString("en-GB", {
    hour12: false
  });
}

updateClock();

window.setInterval(updateClock, 1000);


/* =================================
   PROJECT RANDOMIZATION
================================= */

function shuffle(items) {
  const copy = [...items];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}


/* =================================
   LIVE WEBSITE PREVIEW
================================= */

function updatePreview(project) {
  if (!preview || !project) return;

  const projectURL = project.url;

  if (!projectURL) {
    preview.removeAttribute("src");

    if (previewOpen) {
      previewOpen.hidden = true;
    }

    return;
  }

  preview.title = `${project.title} — Live Website Preview`;

  // Avoid reloading the same website unnecessarily.
  if (preview.getAttribute("src") !== projectURL) {
    preview.src = projectURL;
  }

  if (previewOpen) {
    previewOpen.href = projectURL;
    previewOpen.target = "_blank";
    previewOpen.rel = "noopener noreferrer";
    previewOpen.hidden = false;
  }
}


/* =================================
   ARCHIVE UNLOCK
================================= */

function unlockArchive() {
  if (isUnlocked) return;

  if (!gate || !loading || !archive || !floppy || !drive) {
    console.error("N9 Archive: required interface elements were not found.");
    return;
  }

  isUnlocked = true;

  floppy.classList.remove("dragging");
  drive.classList.remove("drag-over");

  floppy.style.display = "none";
  floppy.style.transform = "";

  const driveStatus = $("#drive-status");

  if (driveStatus) {
    driveStatus.textContent = "DISK ACCEPTED";
    driveStatus.style.color = "var(--green)";
  }

  showScreen(loading);

  const fill = $("#progress-fill");
  const message = $("#loading-message");
  const log = $("#loading-log");

  const steps = [
    [
      "READING DISK CONTENTS...",
      "CHECKING DIRECTORY STRUCTURE"
    ],
    [
      "VERIFYING ACCESS KEY...",
      "KEY ACCEPTED / PERMISSIONS OK"
    ],
    [
      "MOUNTING SELECTED RECORDS...",
      "RANDOMIZING DISPLAY SEQUENCE"
    ],
    [
      "OPENING ARCHIVE...",
      "CONNECTION ESTABLISHED"
    ]
  ];

  let progressValue = 0;
  let currentStep = -1;

  const timer = window.setInterval(() => {
    progressValue = Math.min(
      progressValue + 4 + Math.random() * 13,
      100
    );

    if (fill) {
      fill.style.width = `${progressValue}%`;
    }

    const nextStep = Math.min(
      Math.floor(progressValue / 26),
      steps.length - 1
    );

    if (nextStep !== currentStep) {
      currentStep = nextStep;

      if (message) {
        message.textContent = steps[currentStep][0];
      }

      if (log) {
        log.textContent = steps[currentStep][1];
      }
    }

    if (progressValue >= 100) {
      window.clearInterval(timer);

      records = shuffle(PROJECTS);
      currentIndex = 0;

      renderRecord();

      window.setTimeout(() => {
        showScreen(archive);
      }, 350);
    }
  }, 100);
}


/* =================================
   ARCHIVE LOCK
================================= */

function lockArchive() {
  isUnlocked = false;

  dragStart = null;
  touchStart = null;

  if (floppy) {
    floppy.style.display = "";
    floppy.style.transform = "";
    floppy.classList.remove("dragging");
  }

  if (drive) {
    drive.classList.remove("drag-over");
  }

  const driveStatus = $("#drive-status");
  const fill = $("#progress-fill");

  if (driveStatus) {
    driveStatus.textContent = "AWAITING DISK";
    driveStatus.style.color = "var(--red)";
  }

  if (fill) {
    fill.style.width = "0%";
  }

  // Stop the current preview while the archive is locked.
  if (preview) {
    preview.src = "about:blank";
  }

  if (previewOpen) {
    previewOpen.hidden = true;
    previewOpen.removeAttribute("href");
  }

  if (recordLink) {
    recordLink.hidden = true;
    recordLink.removeAttribute("href");
  }

  showScreen(gate);
}


/* =================================
   RECORD RENDERING
================================= */

function renderRecord() {
  if (!records.length) return;

  const item = records[currentIndex];

  if (!item) return;

  const recordType = $("#record-type");
  const recordTitle = $("#record-title");
  const recordDescription = $("#record-description");
  const imageIndex = $("#image-index");
  const recordCount = $("#record-count");

  // Update project information.
  if (recordType) {
    recordType.textContent = item.type;
  }

  if (recordTitle) {
    recordTitle.textContent = item.title;
  }

  if (recordDescription) {
    recordDescription.textContent = item.description;
  }

  // Update preview identifier.
  if (imageIndex) {
    imageIndex.textContent =
      item.imageId ||
      `WEB_${String(currentIndex + 1).padStart(4, "0")}`;
  }

  // Update record counter.
  if (recordCount) {
    recordCount.textContent =
      `RECORD ${String(currentIndex + 1).padStart(2, "0")} / ${String(records.length).padStart(2, "0")}`;
  }

  // Load the actual website inside the iframe.
  updatePreview(item);

  // Update the record link.
  if (recordLink) {
    if (item.url) {
      recordLink.href = item.url;
      recordLink.target = "_blank";
      recordLink.rel = "noopener noreferrer";
      recordLink.hidden = false;
    } else {
      recordLink.hidden = true;
      recordLink.removeAttribute("href");
    }
  }

  // Rebuild navigation indicators.
  if (progress) {
    progress.replaceChildren();

    records.forEach((_, index) => {
      const dot = document.createElement("button");

      dot.type = "button";

      dot.className =
        `progress-dot${index === currentIndex ? " active" : ""}`;

      dot.setAttribute(
        "aria-label",
        `Go to record ${index + 1}`
      );

      dot.setAttribute(
        "aria-current",
        index === currentIndex ? "true" : "false"
      );

      dot.addEventListener("click", () => {
        currentIndex = index;
        renderRecord();
      });

      progress.appendChild(dot);
    });
  }

  // Update navigation button states.
  if (previousButton) {
    previousButton.disabled = records.length <= 1;
  }

  if (nextButton) {
    nextButton.disabled = records.length <= 1;
  }
}


/* =================================
   RECORD NAVIGATION
================================= */

function moveRecord(direction) {
  if (!records.length || !isUnlocked) return;

  currentIndex =
    (currentIndex + direction + records.length) % records.length;

  renderRecord();
}


/* =================================
   BUTTON EVENTS
================================= */

if (previousButton) {
  previousButton.addEventListener("click", () => {
    moveRecord(-1);
  });
}

if (nextButton) {
  nextButton.addEventListener("click", () => {
    moveRecord(1);
  });
}

if (lockButton) {
  lockButton.addEventListener("click", lockArchive);
}

if (insertButton) {
  insertButton.addEventListener("click", unlockArchive);
}


/* =================================
   FLOPPY KEYBOARD ACCESS
================================= */

if (floppy) {
  floppy.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      unlockArchive();
    }
  });
}


/* =================================
   GLOBAL KEYBOARD CONTROLS
================================= */

document.addEventListener("keydown", (event) => {
  if (!archive || !gate) return;

  if (!archive.classList.contains("active")) {
    if (
      event.key === "Enter" &&
      gate.classList.contains("active")
    ) {
      // Avoid triggering the gate when focus is on a button.
      if (event.target === document.body) {
        unlockArchive();
      }
    }

    return;
  }

  // Do not hijack keyboard input inside interactive elements.
  const target = event.target;

  const isTyping =
    target instanceof HTMLElement &&
    (
      target.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A"].includes(target.tagName)
    );

  if (isTyping) return;

  if (event.key === "ArrowRight") {
    moveRecord(1);
  }

  if (event.key === "ArrowLeft") {
    moveRecord(-1);
  }

  if (event.key === "Escape") {
    lockArchive();
  }
});


/* =================================
   FLOPPY DRAG INTERACTION
   Mouse / Pen / Touch
================================= */

if (floppy && drive) {
  floppy.addEventListener("pointerdown", (event) => {
    if (isUnlocked) return;

    // Only use the primary pointer.
    if (!event.isPrimary || event.button !== 0) return;

    dragStart = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId
    };

    floppy.setPointerCapture(event.pointerId);
    floppy.classList.add("dragging");
  });


  floppy.addEventListener("pointermove", (event) => {
    if (!dragStart || isUnlocked) return;

    if (event.pointerId !== dragStart.pointerId) return;

    const dx = event.clientX - dragStart.x;
    const dy = event.clientY - dragStart.y;

    if (Math.abs(dx) + Math.abs(dy) > 5) {
      floppy.style.transform =
        `translate(${dx}px, ${dy}px) rotate(4deg) scale(1.04)`;

      const driveRect = drive.getBoundingClientRect();

      const inside =
        event.clientX >= driveRect.left &&
        event.clientX <= driveRect.right &&
        event.clientY >= driveRect.top &&
        event.clientY <= driveRect.bottom;

      drive.classList.toggle("drag-over", inside);
    }
  });


  floppy.addEventListener("pointerup", (event) => {
    if (!dragStart || isUnlocked) return;

    if (event.pointerId !== dragStart.pointerId) return;

    const driveRect = drive.getBoundingClientRect();

    const inside =
      event.clientX >= driveRect.left &&
      event.clientX <= driveRect.right &&
      event.clientY >= driveRect.top &&
      event.clientY <= driveRect.bottom;

    dragStart = null;

    floppy.classList.remove("dragging");
    drive.classList.remove("drag-over");

    if (inside) {
      unlockArchive();
    } else {
      floppy.style.transform = "";
    }
  });


  floppy.addEventListener("pointercancel", () => {
    dragStart = null;

    floppy.classList.remove("dragging");
    drive.classList.remove("drag-over");

    floppy.style.transform = "";
  });
}


/* =================================
   TOUCH SWIPE NAVIGATION
================================= */

const previewArea = $(".record-image-wrap");

if (previewArea) {
  previewArea.addEventListener("touchstart", (event) => {
    if (!isUnlocked || !event.changedTouches.length) return;

    const touch = event.changedTouches[0];

    touchStart = {
      x: touch.clientX,
      y: touch.clientY
    };
  }, { passive: true });


  previewArea.addEventListener("touchend", (event) => {
    if (!touchStart || !event.changedTouches.length) return;

    const touch = event.changedTouches[0];

    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;

    touchStart = null;

    // Ignore vertical gestures and short movements.
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      moveRecord(dx < 0 ? 1 : -1);
    }
  }, { passive: true });


  previewArea.addEventListener("touchcancel", () => {
    touchStart = null;
  }, { passive: true });
}


/* =================================
   INITIALIZATION
================================= */

function initializeArchive() {
  if (!PROJECTS.length) {
    console.warn("N9 Archive: no projects have been configured.");
    return;
  }

  if (!gate || !loading || !archive) {
    console.error("N9 Archive: one or more screen elements are missing.");
    return;
  }

  // Start with the archive locked.
  showScreen(gate);

  if (preview) {
    preview.src = "about:blank";
  }

  if (previewOpen) {
    previewOpen.hidden = true;
  }

  if (recordLink) {
    recordLink.hidden = true;
  }

  console.info(
    `N9 PRIVATE ARCHIVE — ${PROJECTS.length} PROJECTS REGISTERED`
  );
}

initializeArchive();

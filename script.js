
/*
  ==========================================
  N9 PRIVATE ARCHIVE
  LIVE WEBSITE PREVIEWS
  ==========================================

  Edit projects inside the PROJECTS array.

  Each project requires:
  title
  type
  description
  url
  imageId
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


/* ==========================================
   INITIALIZATION
========================================== */

function initializeArchive() {
  "use strict";

  const $ = (selector) => document.querySelector(selector);

  /* DOM ELEMENTS */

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

  const progressFill = $("#progress-fill");
  const loadingMessage = $("#loading-message");
  const loadingLog = $("#loading-log");

  const requiredElements = {
    gate,
    loading,
    archive,
    floppy,
    drive,
    preview,
    previousButton,
    nextButton,
    lockButton,
    insertButton
  };

  const missingElements = Object.entries(requiredElements)
    .filter(([, element]) => !element)
    .map(([name]) => name);

  if (missingElements.length) {
    console.error(
      "N9 ARCHIVE — MISSING HTML ELEMENTS:",
      missingElements.join(", ")
    );

    return;
  }

  if (!PROJECTS.length) {
    console.error("N9 ARCHIVE — NO PROJECTS REGISTERED.");
    return;
  }


  /* ==========================================
     STATE
  ========================================== */

  let records = [];
  let currentIndex = 0;
  let isUnlocked = false;

  let loadingTimer = null;
  let transitionTimer = null;

  let dragStart = null;
  let touchStart = null;

  let clockTimer = null;


  /* ==========================================
     SCREEN MANAGEMENT
  ========================================== */

  function showScreen(screen) {
    if (!screen) return;

    [gate, loading, archive].forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-hidden", "true");
    });

    screen.classList.add("active");
    screen.setAttribute("aria-hidden", "false");
  }


  /* ==========================================
     CLOCK
  ========================================== */

  function updateClock() {
    const clock = $("#clock");

    if (!clock) return;

    clock.textContent = new Date().toLocaleTimeString("en-GB", {
      hour12: false
    });
  }

  updateClock();

  clockTimer = window.setInterval(updateClock, 1000);


  /* ==========================================
     PROJECT RANDOMIZATION
  ========================================== */

  function shuffle(items) {
    const copy = [...items];

    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
  }


  /* ==========================================
     LIVE WEBSITE PREVIEW
  ========================================== */

  function updatePreview(project) {
    if (!preview || !project) return;

    const projectURL = project.url;

    if (!projectURL) {
      preview.src = "about:blank";

      if (previewOpen) {
        previewOpen.hidden = true;
        previewOpen.removeAttribute("href");
      }

      return;
    }

    preview.title = `${project.title} — Live Website Preview`;

    if (preview.src !== projectURL) {
      preview.src = projectURL;
    }

    if (previewOpen) {
      previewOpen.href = projectURL;
      previewOpen.target = "_blank";
      previewOpen.rel = "noopener noreferrer";
      previewOpen.hidden = false;
    }
  }


  /* ==========================================
     GALLERY INDICATORS
  ========================================== */

  function renderIndicators() {
    if (!progress) return;

    progress.replaceChildren();

    records.forEach((project, index) => {
      const dot = document.createElement("button");

      dot.type = "button";

      dot.className =
        `progress-dot${index === currentIndex ? " active" : ""}`;

      dot.setAttribute(
        "aria-label",
        `Open ${project.title}`
      );

      dot.setAttribute(
        "aria-current",
        index === currentIndex ? "true" : "false"
      );

      dot.addEventListener("click", () => {
        if (!isUnlocked) return;

        currentIndex = index;
        renderRecord();
      });

      progress.appendChild(dot);
    });
  }


  /* ==========================================
     RECORD RENDERING
  ========================================== */

  function renderRecord() {
    if (!records.length) {
      console.error("N9 ARCHIVE — NO RECORDS TO DISPLAY.");
      return false;
    }

    const item = records[currentIndex];

    if (!item) {
      console.error("N9 ARCHIVE — INVALID RECORD INDEX.");
      return false;
    }

    try {
      const recordType = $("#record-type");
      const recordTitle = $("#record-title");
      const recordDescription = $("#record-description");
      const imageIndex = $("#image-index");
      const recordCount = $("#record-count");

      if (recordType) {
        recordType.textContent = item.type;
      }

      if (recordTitle) {
        recordTitle.textContent = item.title;
      }

      if (recordDescription) {
        recordDescription.textContent = item.description;
      }

      if (imageIndex) {
        imageIndex.textContent =
          item.imageId ||
          `WEB_${String(currentIndex + 1).padStart(4, "0")}`;
      }

      if (recordCount) {
        recordCount.textContent =
          `RECORD ${String(currentIndex + 1).padStart(2, "0")} / ${String(records.length).padStart(2, "0")}`;
      }

      updatePreview(item);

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

      if (previousButton) {
        previousButton.disabled = records.length <= 1;
      }

      if (nextButton) {
        nextButton.disabled = records.length <= 1;
      }

      renderIndicators();

      return true;

    } catch (error) {
      console.error("N9 ARCHIVE — RECORD RENDER ERROR:", error);
      return false;
    }
  }


  /* ==========================================
     RECORD NAVIGATION
  ========================================== */

  function moveRecord(direction) {
    if (!isUnlocked || !records.length) return;

    currentIndex =
      (currentIndex + direction + records.length) % records.length;

    renderRecord();
  }


  /* ==========================================
     LOADING SCREEN
  ========================================== */

  function stopLoading() {
    if (loadingTimer !== null) {
      window.clearInterval(loadingTimer);
      loadingTimer = null;
    }

    if (transitionTimer !== null) {
      window.clearTimeout(transitionTimer);
      transitionTimer = null;
    }
  }

  function finishLoading() {
    stopLoading();

    records = shuffle(PROJECTS);
    currentIndex = 0;

    const rendered = renderRecord();

    if (!rendered) {
      console.error(
        "N9 ARCHIVE — RECORD RENDERING FAILED. CHECK THE HTML ELEMENTS."
      );
    }

    // Open the archive even if an individual preview fails.
    transitionTimer = window.setTimeout(() => {
      if (!isUnlocked) return;

      showScreen(archive);

      console.info("N9 ARCHIVE — INTERFACE OPENED.");
    }, 350);
  }


  /* ==========================================
     UNLOCK ARCHIVE
  ========================================== */

  function unlockArchive() {
    if (isUnlocked) return;

    stopLoading();

    isUnlocked = true;

    dragStart = null;
    touchStart = null;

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

    if (progressFill) {
      progressFill.style.width = "0%";
    }

    if (loadingMessage) {
      loadingMessage.textContent = steps[0][0];
    }

    if (loadingLog) {
      loadingLog.textContent = steps[0][1];
    }

    loadingTimer = window.setInterval(() => {
      progressValue = Math.min(
        progressValue + 4 + Math.random() * 13,
        100
      );

      if (progressFill) {
        progressFill.style.width = `${progressValue}%`;
      }

      const nextStep = Math.min(
        Math.floor(progressValue / 26),
        steps.length - 1
      );

      if (nextStep !== currentStep) {
        currentStep = nextStep;

        if (loadingMessage) {
          loadingMessage.textContent = steps[currentStep][0];
        }

        if (loadingLog) {
          loadingLog.textContent = steps[currentStep][1];
        }
      }

      if (progressValue >= 100) {
        finishLoading();
      }

    }, 100);
  }


  /* ==========================================
     LOCK ARCHIVE
  ========================================== */

  function lockArchive() {
    isUnlocked = false;

    stopLoading();

    dragStart = null;
    touchStart = null;

    floppy.style.display = "";
    floppy.style.transform = "";
    floppy.classList.remove("dragging");

    drive.classList.remove("drag-over");

    const driveStatus = $("#drive-status");

    if (driveStatus) {
      driveStatus.textContent = "AWAITING DISK";
      driveStatus.style.color = "var(--red)";
    }

    if (progressFill) {
      progressFill.style.width = "0%";
    }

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


  /* ==========================================
     BUTTON EVENTS
  ========================================== */

  previousButton.addEventListener("click", () => {
    moveRecord(-1);
  });

  nextButton.addEventListener("click", () => {
    moveRecord(1);
  });

  lockButton.addEventListener("click", lockArchive);

  insertButton.addEventListener("click", unlockArchive);


  /* ==========================================
     FLOPPY KEYBOARD ACCESS
  ========================================== */

  floppy.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      unlockArchive();
    }
  });


  /* ==========================================
     GLOBAL KEYBOARD CONTROLS
  ========================================== */

  document.addEventListener("keydown", (event) => {
    if (!archive.classList.contains("active")) {
      if (
        event.key === "Enter" &&
        gate.classList.contains("active") &&
        event.target === document.body
      ) {
        unlockArchive();
      }

      return;
    }

    const target = event.target;

    const isInteractive =
      target instanceof HTMLElement &&
      (
        target.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A"].includes(target.tagName)
      );

    if (isInteractive) return;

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


  /* ==========================================
     FLOPPY DRAG INTERACTION
     MOUSE / PEN / TOUCH
  ========================================== */

  floppy.addEventListener("pointerdown", (event) => {
    if (isUnlocked || !event.isPrimary) return;
    if (event.button !== 0) return;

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

    if (Math.abs(dx) + Math.abs(dy) <= 5) return;

    floppy.style.transform =
      `translate(${dx}px, ${dy}px) rotate(4deg) scale(1.04)`;

    const rect = drive.getBoundingClientRect();

    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;

    drive.classList.toggle("drag-over", inside);
  });


  floppy.addEventListener("pointerup", (event) => {
    if (!dragStart || isUnlocked) return;
    if (event.pointerId !== dragStart.pointerId) return;

    const rect = drive.getBoundingClientRect();

    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;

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


  /* ==========================================
     TOUCH SWIPE NAVIGATION
  ========================================== */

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

      if (
        Math.abs(dx) > 45 &&
        Math.abs(dx) > Math.abs(dy)
      ) {
        moveRecord(dx < 0 ? 1 : -1);
      }

    }, { passive: true });


    previewArea.addEventListener("touchcancel", () => {
      touchStart = null;
    }, { passive: true });
  }


  /* ==========================================
     INITIAL STATE
  ========================================== */

  if (preview) {
    preview.src = "about:blank";
  }

  if (previewOpen) {
    previewOpen.hidden = true;
  }

  if (recordLink) {
    recordLink.hidden = true;
  }

  showScreen(gate);

  console.info(
    `N9 PRIVATE ARCHIVE — ${PROJECTS.length} PROJECTS REGISTERED.`
  );


  /* ==========================================
     CLEANUP
  ========================================== */

  window.addEventListener("pagehide", () => {
    stopLoading();

    if (clockTimer !== null) {
      window.clearInterval(clockTimer);
      clockTimer = null;
    }
  }, { once: true });

}


/* ==========================================
   WAIT FOR HTML
========================================== */

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeArchive, {
    once: true
  });
} else {
  initializeArchive();
}

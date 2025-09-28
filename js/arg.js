// js/arg.js
const CODES = {
  daytime: "BMD", // Bora Bora, Mambo, Dalt Vila
  sunset: "CMD",  // Café del Mar, Mambo, DJ
  nighttime: "APD" // Amnesia, Pacha, DC-10
};
const MASTER = "BMD-APD-CMD";

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem("argProgress")) || { daytime: false, sunset: false, nighttime: false, unlocked: false };
  } catch {
    return { daytime: false, sunset: false, nighttime: false, unlocked: false };
  }
}

function setProgress(p) {
  localStorage.setItem("argProgress", JSON.stringify(p));
}

function statusText(p) {
  const count = ["daytime", "nighttime", "sunset"].filter(k => p[k]).length;
  return `${count}/3`;
}

export function initArg(context) {
  const progress = getProgress();

  if (context === "index") {
    const input = document.getElementById("argMasterInput");
    const submit = document.getElementById("argMasterSubmit");
    const status = document.getElementById("argMasterStatus");
    const progressText = document.getElementById("argProgressText");
    const unlocked = document.getElementById("argUnlocked");

    if (!input || !submit || !status || !progressText) return;

    progressText.textContent = statusText(progress);

    submit.addEventListener("click", () => {
      const val = (input.value || "").trim().toUpperCase();
      if (val === MASTER) {
        progress.unlocked = true;
        setProgress(progress);
        status.textContent = "Unlocked. Secret exhibit revealed.";
        if (unlocked) unlocked.hidden = false;
      } else {
        status.textContent = "Incorrect final code. Hint: Order is DAY-NIGHT-SUNSET.";
      }
    });

    if (progress.unlocked && unlocked) {
      unlocked.hidden = false;
    }
    return;
  }

  // per-page puzzle
  const input = document.getElementById("argInput");
  const submit = document.getElementById("argSubmit");
  const status = document.getElementById("argStatus");
  if (!input || !submit || !status) return;

  submit.addEventListener("click", () => {
    const val = (input.value || "").trim().toUpperCase();
    const correct = CODES[context];
    if (val === correct) {
      const p = getProgress();
      p[context] = true;
      setProgress(p);
      status.textContent = "Correct. Return to Archive to enter the final master code.";
    } else {
      status.textContent = "Incorrect. Use venue initials as hinted.";
    }
  });

  if (progress[context]) {
    status.textContent = "Solved on this page.";
  }
}
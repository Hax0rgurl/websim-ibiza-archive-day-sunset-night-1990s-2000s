// js/arg.js
const ARG_STATE_KEY = 'ibiza_arg_state_v1';
const REQUIRED = {
  daytime: 'DAY_BUDDHA_LOUNGE_2003_E_15',
  sunset: 'SUNSET_REFLECTION_1997_H_22',
  nighttime: 'NIGHT_SPACE_TERRACE_1996_C_07',
};
const CODES = { daytime: 'SOL', sunset: 'MAR', nighttime: 'NOX' };

function getTimeOfDay() {
  const c = document.body.className;
  if (c.includes('daytime-theme')) return 'daytime';
  if (c.includes('sunset-theme')) return 'sunset';
  if (c.includes('night-theme')) return 'nighttime';
  return null;
}

function loadState() {
  try { return JSON.parse(localStorage.getItem(ARG_STATE_KEY)) || {}; } catch { return {}; }
}
function saveState(state) { localStorage.setItem(ARG_STATE_KEY, JSON.stringify(state)); }

function renderPanel() {
  const panel = document.getElementById('argPanel');
  if (!panel) return;
  const statusEl = document.getElementById('argStatus');
  const codeEl = document.getElementById('argCode');
  const state = loadState();
  const found = Object.keys(CODES).filter(k => state[k]);
  const remaining = Object.keys(CODES).filter(k => !state[k]);

  statusEl.textContent = found.length === 3
    ? 'Unlocked: You found all three sigils.'
    : `Progress ${found.length}/3 • Remaining: ${remaining.join(', ')}`;

  codeEl.textContent = found.length ? `Codes: ${found.map(k => CODES[k]).join(' - ')}` : '';
  panel.classList.toggle('unlocked', found.length === 3);
}

function handleShotViewed(e) {
  const time = getTimeOfDay();
  if (!time) return;
  const shotId = e.detail?.id;
  if (shotId && shotId === REQUIRED[time]) {
    const state = loadState();
    if (!state[time]) {
      state[time] = true;
      saveState(state);
      renderPanel();
      if (Object.keys(CODES).every(k => state[k])) {
        alert('Archive Key Unlocked: SOL-MAR-NOX\nBonus: You unlocked the full music timeline filters.');
        document.getElementById('musicToggle')?.click();
      }
    }
  }
}

window.addEventListener('arg:shotViewed', handleShotViewed);
document.addEventListener('DOMContentLoaded', renderPanel);
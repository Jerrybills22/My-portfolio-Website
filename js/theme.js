// Applies the saved color theme before the page is painted to prevent a flash.
// Converts "18:00" into minutes since midnight so we can compare times easily
function themeParseTime(hhmm) {
  if (!hhmm || !/^\d{2}:\d{2}$/.test(hhmm)) return null;
  const parts = hhmm.split(':').map(Number);
  return parts[0] * 60 + parts[1];
}

// Checks if the current clock time is inside the visitor's Night window
function themeIsNight(fromStr, toStr) {
  const from = themeParseTime(fromStr);
  const to = themeParseTime(toStr);
  if (from === null || to === null) return false;
  const now = new Date();
  const current = now.getHours() * 60 + now.getMinutes();
  return from > to ? (current >= from || current < to) : (current >= from && current < to);
}

// Reads saved theme settings from browser storage (defaults to Light mode)
function getThemeSettings() {
  let mode = 'light';
  let schedule = { from: '18:00', to: '06:00' };
  try {
    mode = localStorage.getItem('jerry_theme_mode') || 'light';
    const savedSched = JSON.parse(localStorage.getItem('jerry_theme_schedule') || 'null');
    if (savedSched && savedSched.from && savedSched.to) schedule = savedSched;
  } catch (e) {}
  return { mode, schedule };
}

// Applies Light or Darkness to the <html> tag immediately
function applySavedTheme() {
  const { mode, schedule } = getThemeSettings();
  let dark = false;
  if (mode === 'dark') dark = true;
  else if (mode === 'light') dark = false;
  else dark = themeIsNight(schedule.from, schedule.to);

  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  return { mode, schedule, dark };
}

// Run immediately before the page paints
applySavedTheme();

// Runs before the page draws: if the site intro already played in this tab, hide it straight away.
try {
  if (sessionStorage.getItem("see-the-math:intro")) document.documentElement.dataset.introSeen = "1";
} catch {
  /* storage blocked: the intro simply plays */
}

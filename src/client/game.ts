import { exitExpandedMode, showLoginPrompt } from "@devvit/web/client";

// Repro: calling showLoginPrompt() while the app is in expanded mode renders
// Reddit's login/signup modal behind the full-screen web view, so the modal is
// not visible. See README.md and the linked issue.
const promptButton = document.getElementById("prompt-button");

promptButton?.addEventListener("click", () => {
  showLoginPrompt();
});

// Control: leaving expanded mode first, then prompting. Demonstrates that the
// modal is visible once the web view is no longer covering the host overlay.
const exitThenPromptButton = document.getElementById("exit-then-prompt-button");

exitThenPromptButton?.addEventListener("click", (event) => {
  try {
    exitExpandedMode(event);
  } catch (error) {
    console.error(`exitExpandedMode failed: ${String(error)}`);
    showLoginPrompt();
    return;
  }
  // The web view can be reloaded (inline entry) or kept; give the host a moment
  // to settle before asking for the modal.
  window.setTimeout(() => showLoginPrompt(), 300);
});

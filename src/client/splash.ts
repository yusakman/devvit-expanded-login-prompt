import { requestExpandedMode } from "@devvit/web/client";

// The bug only shows up in expanded mode, so the inline splash just opens it.
const start = document.getElementById("start-button");

start?.addEventListener("click", (event) => {
  requestExpandedMode(event, "game");
});

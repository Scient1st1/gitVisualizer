import "./style.css";
import { GitStore } from "./state.ts";
import { Controls } from "./components/Controls.ts";
import { GitArea } from "./components/GitArea.ts";
import { Terminal } from "./components/Terminal.ts";
import { CommitGraph } from "./components/CommitGraph.ts";

// Initialize the store
const store = new GitStore();

// Setup the main app layout
const app = document.querySelector<HTMLDivElement>("#app")!;
app.innerHTML = `
  <header class="app-header">
    <div class="header-container">
      <div class="header-logo">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="header-icon">
          <circle cx="18" cy="18" r="3"></circle>
          <circle cx="6" cy="6" r="3"></circle>
          <path d="M13 6h3a2 2 0 0 1 2 2v7"></path>
          <line x1="6" y1="9" x2="6" y2="21"></line>
        </svg>
        <h1>Git Flow Visualizer</h1>
      </div>
      <p class="header-desc">ინტერაქციული სავარჯიშო სივრცე, რომელიც ასახავს ფაილის სასიცოცხლო ციკლს (სტატუსს) Git-ის სხვადასხვა გარემოში.</p>
    </div>
  </header>

  <main class="app-main">
    <section class="controls-section" id="controls-root"></section>
    
    <section class="areas-section">
      <div id="working-dir-root" class="area-container"></div>
      <div id="staging-area-root" class="area-container"></div>
      <div id="local-repo-root" class="area-container"></div>
      <div id="remote-repo-root" class="area-container"></div>
    </section>

    <section class="dashboard-footer">
      <div class="terminal-section" id="terminal-root"></div>
      <div class="history-section" id="history-root"></div>
    </section>
  </main>
`;

// Define the pull arrow animation
const onPullAnimate = (): Promise<void> => {
  return new Promise<void>((resolve) => {
    const remoteEl = document.getElementById("remote-repo");
    const localEl = document.getElementById("local-repo");

    if (!remoteEl || !localEl) {
      resolve();
      return;
    }

    const remoteRect = remoteEl.getBoundingClientRect();
    const localRect = localEl.getBoundingClientRect();

    const arrow = document.createElement("div");
    arrow.className = "pull-arrow";
    arrow.innerHTML = `
      <div class="arrow-content">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
        <span>git pull</span>
      </div>
    `;

    // Set initial position at center of Remote Repo
    const startX = remoteRect.left + remoteRect.width / 2;
    const startY = remoteRect.top + remoteRect.height / 2;
    arrow.style.left = `${startX}px`;
    arrow.style.top = `${startY}px`;
    arrow.style.transform = "translate(-50%, -50%) scale(0.5)";
    arrow.style.opacity = "0";

    document.body.appendChild(arrow);

    // Trigger transition reflow
    void arrow.offsetWidth;

    // Animate to full size and opacity
    arrow.style.opacity = "1";
    arrow.style.transform = "translate(-50%, -50%) scale(1.0)";

    // Perform flight animation to Local Repo center
    setTimeout(() => {
      const endX = localRect.left + localRect.width / 2;
      const endY = localRect.top + localRect.height / 2;
      arrow.style.left = `${endX}px`;
      arrow.style.top = `${endY}px`;
    }, 150);

    // Fade out and resolve state
    setTimeout(() => {
      arrow.style.opacity = "0";
      arrow.style.transform = "translate(-50%, -50%) scale(0.5)";
      setTimeout(() => {
        arrow.remove();
        resolve();
      }, 200);
    }, 750);
  });
};

// Instantiate and mount components
new Controls(document.getElementById("controls-root")!, store, onPullAnimate);

new GitArea(
  document.getElementById("working-dir-root")!,
  store,
  "working-dir",
  "სამუშაო ფოლდერი",
  "Your local workspace files (untracked)",
  (state) => state.workingDir,
);

new GitArea(
  document.getElementById("staging-area-root")!,
  store,
  "staging-area",
  "Staging Area",
  "Proposed changes to commit (Index)",
  (state) => state.stagingArea,
);

new GitArea(
  document.getElementById("local-repo-root")!,
  store,
  "local-repo",
  "ლოკალური რეპოზიტორი",
  "Committed history (.git directory)",
  (state) => state.localRepo,
);

new GitArea(
  document.getElementById("remote-repo-root")!,
  store,
  "remote-repo",
  "რეპოზიტორი github-ზე",
  "Hosted repository (GitHub / GitLab)",
  (state) => state.remoteRepo,
);

new Terminal(document.getElementById("terminal-root")!, store);
new CommitGraph(document.getElementById("history-root")!, store);

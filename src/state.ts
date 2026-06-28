import type { AppState, GitFile, Commit, StateListener } from "./types.ts";

export class GitStore {
  private fileCounter = 1;
  private listeners: StateListener[] = [];
  private state: AppState = {
    workingDir: [],
    stagingArea: [],
    localRepo: [],
    remoteRepo: [],
    commits: [],
    logs: [],
  };

  constructor() {
    this.log("git init: Initialized empty Git repository.");
  }

  public getState(): AppState {
    return { ...this.state };
  }

  public subscribe(listener: StateListener): () => void {
    this.listeners.push(listener);
    // Initial call
    listener(this.getState());
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notify() {
    const currentState = this.getState();
    this.listeners.forEach((listener) => listener(currentState));
  }

  public log(message: string) {
    this.state.logs = [...this.state.logs, message];
    this.notify();
  }

  public createFile() {
    const filename = `index_v${this.fileCounter}.html`;
    const newFile: GitFile = {
      id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: filename,
      status: "untracked",
    };
    this.fileCounter++;

    this.state.workingDir = [...this.state.workingDir, newFile];
    this.log(`Created new file: ${filename} (Untracked)`);
  }

  public gitAdd() {
    const untrackedFiles = this.state.workingDir.filter(
      (file) => file.status === "untracked",
    );
    if (untrackedFiles.length === 0) {
      this.log(
        "git add error: No untracked files in Working Directory to stage.",
      );
      return;
    }

    const stagedFiles = untrackedFiles.map((file) => ({
      ...file,
      status: "staged" as const,
    }));

    this.state.stagingArea = [...this.state.stagingArea, ...stagedFiles];
    this.state.workingDir = this.state.workingDir.filter(
      (file) => file.status !== "untracked",
    );
    this.log(
      `git add: Added ${stagedFiles.length} file(s) to the Staging Area.`,
    );
  }

  public gitCommit() {
    if (this.state.stagingArea.length === 0) {
      this.log("git commit error: Staging area is empty. Nothing to commit.");
      return;
    }

    const committedFiles = this.state.stagingArea.map((file) => ({
      ...file,
      status: "committed" as const,
    }));

    this.state.localRepo = [...this.state.localRepo, ...committedFiles];

    const fileNames = this.state.stagingArea.map((f) => f.name);
    const hash = Math.random().toString(16).substring(2, 9);
    const date = new Date().toLocaleTimeString();

    const commit: Commit = {
      hash,
      date,
      files: fileNames,
    };

    this.state.commits = [...this.state.commits, commit];
    this.state.stagingArea = [];

    this.log(
      `git commit: Created commit [${hash}] with ${fileNames.length} file(s) in Local Repository.`,
    );
  }

  public gitPush() {
    if (this.state.localRepo.length === 0) {
      this.log("git push error: Local repository has no commits to push.");
      return;
    }

    // In the original code:
    // If localFiles.length === remoteFiles.length, everything is up to date
    if (this.state.localRepo.length === this.state.remoteRepo.length) {
      this.log("git push: Everything up-to-date.");
      return;
    }

    // Remote repo gets a copy of local repo
    this.state.remoteRepo = this.state.localRepo.map((file) => ({
      ...file,
      status: "pushed" as const,
    }));

    this.log(`git push: Successfully pushed commits to Remote Repository.`);
  }

  public gitPull(onAnimate: () => Promise<void>) {
    if (this.state.remoteRepo.length === 0) {
      this.log("git pull error: Remote repository is empty.");
      return;
    }

    // Start animation, then perform state change after delay
    onAnimate().then(() => {
      // Clones remote files to local repo and working dir, clearing staging and others
      const pulledLocal = this.state.remoteRepo.map((file) => ({
        ...file,
        status: "committed" as const,
      }));
      const pulledWorking = this.state.remoteRepo.map((file) => ({
        ...file,
        status: "tracked" as const,
      }));

      this.state.localRepo = pulledLocal;
      this.state.workingDir = pulledWorking;
      this.state.stagingArea = [];

      this.log(
        `git pull: Fetched from remote and merged into Local Repo and Working Directory.`,
      );
    });
  }

  public gitStatus() {
    const stagingCount = this.state.stagingArea.length;

    const untrackedCount = this.state.workingDir.filter(
      (file) => file.status === "untracked",
    ).length;

    let statusMsg = "git status:\n";
    if (stagingCount > 0) {
      statusMsg += `   Changes to be committed: ${stagingCount} file(s)\n`;
    }
    if (untrackedCount > 0) {
      statusMsg += `   Untracked files: ${untrackedCount} file(s)\n`;
    }
    if (untrackedCount === 0 && stagingCount === 0) {
      statusMsg += "   Nothing to commit, working tree clean";
    }

    this.log(statusMsg.trim());
  }

  public gitLog() {
    if (this.state.commits.length === 0) {
      this.log("git log: No commits yet.");
      return;
    }

    let logMsg = "git log:\n";
    const reversedHistory = [...this.state.commits].reverse();

    reversedHistory.forEach((commit) => {
      logMsg += `  commit ${commit.hash}\n  Date: ${commit.date}\n  Files included: ${commit.files.length} (${commit.files.join(", ")})\n\n`;
    });

    this.log(logMsg.trim());
  }

  public resetFlow() {
    this.state.workingDir = [];
    this.state.stagingArea = [];
    this.state.localRepo = [];
    this.state.remoteRepo = [];
    this.state.commits = [];
    this.state.logs = [];

    this.fileCounter = 1;
    this.log("git init: Reinitialized empty Git repository.");
  }
}

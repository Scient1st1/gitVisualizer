export interface GitFile {
  id: string;
  name: string;
  status: 'untracked' | 'staged' | 'committed' | 'pushed' | 'tracked';
}

export interface Commit {
  hash: string;
  date: string;
  files: string[];
}

export interface AppState {
  workingDir: GitFile[];
  stagingArea: GitFile[];
  localRepo: GitFile[];
  remoteRepo: GitFile[];
  commits: Commit[];
  logs: string[];
}

export type StateListener = (state: AppState) => void;

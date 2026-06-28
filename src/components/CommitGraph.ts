import { Component } from './Component.ts';
import type { GitStore } from '../state.ts';

export class CommitGraph extends Component {
  constructor(container: HTMLElement, store: GitStore) {
    super(container, store);
    this.init();
  }
  public render(): void {
    const commits = this.store.getState().commits;
    
    if (commits.length === 0) {
      this.container.innerHTML = `
        <div class="commit-graph-empty">
          <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="12" x2="12" y2="16"></line>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
          </svg>
          <p>No commits recorded in local history. Add files and run <code>git commit</code> to start tracking history.</p>
        </div>
      `;
      return;
    }
    
    const commitsHtml = commits.map((commit, index) => {
      return `
        <div class="commit-node-wrapper">
          <div class="commit-line-connector ${index === 0 ? 'first' : ''}"></div>
          <div class="commit-dot-glow"></div>
          <div class="commit-node">
            <div class="commit-node-header">
              <span class="commit-hash">commit ${commit.hash}</span>
              <span class="commit-time">${commit.date}</span>
            </div>
            <div class="commit-node-body">
              <span class="commit-msg">Author: Git Visualizer <br>Date: ${commit.date}</span>
              <div class="commit-files">
                ${commit.files.map(f => `<span class="commit-file-tag">${f}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }).reverse().join(''); // Show newest first
    
    this.container.innerHTML = `
      <div class="commit-graph-inner">
        <h4 class="commit-graph-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="graph-title-icon">
            <circle cx="18" cy="18" r="3"></circle>
            <circle cx="6" cy="6" r="3"></circle>
            <path d="M13 6h3a2 2 0 0 1 2 2v7"></path>
            <line x1="6" y1="9" x2="6" y2="21"></line>
          </svg>
          Commit History Graph
        </h4>
        <div class="commit-timeline">
          ${commitsHtml}
        </div>
      </div>
    `;
  }
}
export default CommitGraph;

import { Component } from './Component.ts';
import { GitStore } from '../state.ts';
import type { GitFile, AppState } from '../types.ts';

export class GitArea extends Component {
  private areaId: string;
  private title: string;
  private subtitle: string;
  private getFiles: (state: AppState) => GitFile[];

  constructor(
    container: HTMLElement,
    store: GitStore,
    areaId: string,
    title: string,
    subtitle: string,
    getFiles: (state: AppState) => GitFile[]
  ) {
    super(container, store);
    this.areaId = areaId;
    this.title = title;
    this.subtitle = subtitle;
    this.getFiles = getFiles;
    this.init();
  }

  public render(): void {
    const files = this.getFiles(this.store.getState());
    
    // Status-specific configuration for badges
    const getBadgeStyle = (status: GitFile['status']) => {
      switch (status) {
        case 'untracked':
          return { label: 'Untracked', class: 'badge-untracked' };
        case 'staged':
          return { label: 'Staged', class: 'badge-staged' };
        case 'committed':
          return { label: 'Committed', class: 'badge-committed' };
        case 'pushed':
          return { label: 'Pushed', class: 'badge-pushed' };
        case 'tracked':
          return { label: 'Tracked', class: 'badge-tracked' };
      }
    };

    const filesHtml = files.length > 0 
      ? files.map(file => {
          const badge = getBadgeStyle(file.status);
          return `
            <div class="file-card file-${file.status}" id="${file.id}">
              <div class="file-icon-wrapper">
                <svg class="file-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
              </div>
              <div class="file-info">
                <span class="file-name">${file.name}</span>
                <span class="file-badge ${badge.class}">${badge.label}</span>
              </div>
            </div>
          `;
        }).join('')
      : `<div class="empty-state">No files in area</div>`;

    this.container.innerHTML = `
      <div class="area-header">
        <h3 class="area-title">${this.title}</h3>
        <span class="area-subtitle">${this.subtitle}</span>
      </div>
      <div class="files-container">
        ${filesHtml}
      </div>
    `;
    
    this.container.className = `git-area area-${this.areaId}`;
    this.container.id = this.areaId;
  }
}
export default GitArea;

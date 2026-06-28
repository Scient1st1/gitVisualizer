import { Component } from './Component.ts';
import { GitStore } from '../state.ts';

export class Controls extends Component {
  private onPullAnimate: () => Promise<void>;

  constructor(container: HTMLElement, store: GitStore, onPullAnimate: () => Promise<void>) {
    super(container, store);
    this.onPullAnimate = onPullAnimate;
    this.init();
  }

  public render(): void {
    this.container.innerHTML = `
      <div class="controls-grid">
        <button class="btn-action btn-create" id="btn-create">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="12" y1="18" x2="12" y2="12"></line>
            <line x1="9" y1="15" x2="15" y2="15"></line>
          </svg>
          Create File
        </button>

        <button class="btn-action btn-add" id="btn-add">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
          git add
        </button>

        <button class="btn-action btn-commit" id="btn-commit">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="4"></circle>
            <line x1="1.05" y1="12" x2="8" y2="12"></line>
            <line x1="16" y1="12" x2="22.95" y2="12"></line>
          </svg>
          git commit
        </button>

        <button class="btn-action btn-push" id="btn-push">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21.2 15c.7-1.2 1-2.5.7-3.9-.6-2-2.4-3.5-4.6-3.5-.6 0-1.2.1-1.8.2C14.7 5.1 12.3 3.5 9.5 3.5c-3 0-5.6 2.1-6.2 5-.2-.1-.5-.1-.7-.1-2.5 0-4.6 2-4.6 4.5S1.8 17.5 4.3 17.5H19c2 0 3.7-1.1 4.5-2.5z"></path>
            <polyline points="16 12 12 8 8 12"></polyline>
            <line x1="12" y1="12" x2="12" y2="21"></line>
          </svg>
          git push
        </button>

        <button class="btn-action btn-pull" id="btn-pull">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21.2 15c.7-1.2 1-2.5.7-3.9-.6-2-2.4-3.5-4.6-3.5-.6 0-1.2.1-1.8.2C14.7 5.1 12.3 3.5 9.5 3.5c-3 0-5.6 2.1-6.2 5-.2-.1-.5-.1-.7-.1-2.5 0-4.6 2-4.6 4.5S1.8 17.5 4.3 17.5H19c2 0 3.7-1.1 4.5-2.5z"></path>
            <polyline points="8 12 12 16 16 12"></polyline>
            <line x1="12" y1="8" x2="12" y2="16"></line>
          </svg>
          git pull
        </button>

        <button class="btn-action btn-status" id="btn-status">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="16" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
          </svg>
          git status
        </button>

        <button class="btn-action btn-log" id="btn-log">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
          git log
        </button>

        <button class="btn-action btn-reset" id="btn-reset">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
          </svg>
          Reset
        </button>
      </div>
    `;

    // Attach event listeners
    this.container.querySelector('#btn-create')?.addEventListener('click', () => this.store.createFile());
    this.container.querySelector('#btn-add')?.addEventListener('click', () => this.store.gitAdd());
    this.container.querySelector('#btn-commit')?.addEventListener('click', () => this.store.gitCommit());
    this.container.querySelector('#btn-push')?.addEventListener('click', () => this.store.gitPush());
    this.container.querySelector('#btn-pull')?.addEventListener('click', () => this.store.gitPull(this.onPullAnimate));
    this.container.querySelector('#btn-status')?.addEventListener('click', () => this.store.gitStatus());
    this.container.querySelector('#btn-log')?.addEventListener('click', () => this.store.gitLog());
    this.container.querySelector('#btn-reset')?.addEventListener('click', () => this.store.resetFlow());
  }
}
export default Controls;

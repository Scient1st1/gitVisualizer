import { Component } from './Component.ts';
import type { GitStore } from '../state.ts';

export class Terminal extends Component {
  constructor(container: HTMLElement, store: GitStore) {
    super(container, store);
    this.init();
  }
  public render(): void {
    const logs = this.store.getState().logs;

    const formattedLogs = logs.map(log => {
      let cssClass = 'log-normal';
      let content = log;

      if (log.toLowerCase().includes('error:')) {
        cssClass = 'log-error';
      } else if (log.startsWith('git ')) {
        cssClass = 'log-command';
      } else if (log.startsWith('Created new file:')) {
        cssClass = 'log-success';
      }

      // Convert line breaks to <br/> and keep indentation
      const htmlContent = content.replace(/\n/g, '<br/>').replace(/  /g, '&nbsp;&nbsp;');

      return `<div class="log-entry ${cssClass}">$ ${htmlContent}</div>`;
    }).join('');

    this.container.innerHTML = `
      <div class="terminal-window">
        <div class="terminal-header">
          <div class="terminal-buttons">
            <span class="term-btn btn-close"></span>
            <span class="term-btn btn-minimize"></span>
            <span class="term-btn btn-expand"></span>
          </div>
          <div class="terminal-title">bash - git-visualizer</div>
        </div>
        <div class="terminal-body" id="terminal-body">
          <div class="log-entry log-system">$ git init</div>
          <div class="log-entry log-system">Initialized empty Git repository.</div>
          ${formattedLogs}
        </div>
      </div>
    `;

    // Auto-scroll to bottom after rendering
    const terminalBody = this.container.querySelector('#terminal-body');
    if (terminalBody) {
      terminalBody.scrollTop = terminalBody.scrollHeight;
    }
  }
}
export default Terminal;

import { GitStore } from '../state.ts';

export abstract class Component {
  protected container: HTMLElement;
  protected store: GitStore;

  constructor(container: HTMLElement, store: GitStore) {
    this.container = container;
    this.store = store;
  }

  protected init() {
    this.store.subscribe(() => {
      this.render();
    });
  }

  public abstract render(): void;
}
export default Component;

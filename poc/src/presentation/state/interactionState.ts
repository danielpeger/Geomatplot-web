/** The element id currently highlighted, or null. Written by the interaction handler, read by the draw list. */
export class InteractionState {
  private highlightId: number | null = null;
  private readonly listeners = new Set<() => void>();

  get highlight(): number | null {
    return this.highlightId;
  }

  setHighlight(id: number | null): void {
    if (id === this.highlightId) return;
    this.highlightId = id;
    this.emit();
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    for (const listener of this.listeners) listener();
  }
}

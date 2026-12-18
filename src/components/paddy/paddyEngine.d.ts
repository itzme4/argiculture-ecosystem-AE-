export interface PaddyOptions {
  quality?: 'low' | 'high'
  /** Embedded in a scrolling page: do not capture the mouse wheel. */
  embed?: boolean
}
/** Mounts the simulation into `root` (must contain a `[data-host]` element and the control panel markup). Returns a dispose function. */
export function createPaddyField(root: HTMLElement, opts?: PaddyOptions): () => void

// Type definitions for rentcharter-embed

export interface MountOptions {
  /** Your widget key from https://rentcharter.org/for-unions */
  key: string;
  /** Base URL of the RentCharter instance. Default: "https://rentcharter.org" */
  baseUrl?: string;
  /** Initial iframe height in px, before the first auto-resize. Default: 560 */
  height?: number;
  /** Accessible iframe title. Default: "Rent checker" */
  title?: string;
  /** Called whenever the widget reports a new height. */
  onResize?: (height: number, iframe: HTMLIFrameElement) => void;
}

/**
 * Mount the rent-checker widget into `target` (an element or CSS selector).
 * Returns the created <iframe>, or null if it couldn't be mounted.
 */
export function mount(
  target: string | HTMLElement,
  options: MountOptions,
): HTMLIFrameElement | null;

/** Auto-mount from a <script data-rentcharter-key="..."> tag. */
export function autoInit(): void;

/** Package version. */
export const version: string;

declare global {
  interface Window {
    RentCharter?: {
      mount: typeof mount;
      autoInit: typeof autoInit;
      version: string;
    };
  }
}

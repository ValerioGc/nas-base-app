import type { PaletteRole } from '../types/launcher';
import { isRecord } from './protocol';

export const paletteTokens: Record<PaletteRole, string> = {
  background: '--nas-background',
  foreground: '--nas-foreground',
  surface: '--nas-surface',
  sunken: '--nas-sunken',
  hover: '--nas-hover',
  border: '--nas-border',
  muted: '--nas-muted',
};

export const windowOpacityToken = '--nas-window-opacity';

export function applyNasColor(root: HTMLElement, token: string, value: unknown): void {
  if (typeof value === 'string' && root.ownerDocument.defaultView?.CSS?.supports('color', value)) {
    root.style.setProperty(token, value);
  } else {
    root.style.removeProperty(token);
  }
}

export function applyNasPalette(palette: unknown, root?: HTMLElement): void {
  const element = root ?? (typeof document === 'undefined' ? undefined : document.documentElement);
  if (!element) {
    return;
  }

  const colors = isRecord(palette) ? palette : {};
  for (const [role, token] of Object.entries(paletteTokens)) {
    applyNasColor(element, token, colors[role]);
  }
}

/** Lets the desktop show through the window. Anything but a percentage leaves it as it was drawn. */
export function applyNasWindowOpacity(root: HTMLElement, value: unknown): void {
  if (typeof value === 'number' && value >= 0 && value <= 100) {
    root.dataset.nasGlass = 'true';
    root.style.setProperty(windowOpacityToken, `${value}%`);
  } else {
    delete root.dataset.nasGlass;
    root.style.removeProperty(windowOpacityToken);
  }
}

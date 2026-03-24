import type { Anchor, Point } from '../types/document'

export function resolveAnchorCenter(
  anchor: Anchor | null,
  fallbackCenter: Point,
): Point {
  if (!anchor) {
    return fallbackCenter
  }

  if (anchor.kind === 'rect') {
    return {
      x: anchor.rect.x + anchor.rect.w / 2,
      y: anchor.rect.y + anchor.rect.h / 2,
    }
  }

  return fallbackCenter
}

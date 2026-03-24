import type { EditorMode } from '../types/document'

type ModeMeta = {
  label: string
  shortLabel: string
  description: string
}

export const modeOrder: EditorMode[] = ['draw', 'anchor', 'frame', 'warp']

export const modeMeta: Record<EditorMode, ModeMeta> = {
  draw: {
    label: 'Draw mode',
    shortLabel: 'strokes',
    description: 'Own the editable source image first, then compose recursion from it.',
  },
  anchor: {
    label: 'Anchor mode',
    shortLabel: 'pivot',
    description: 'Move the rectangular pivot region that defines the singularity center.',
  },
  frame: {
    label: 'Frame mode',
    shortLabel: 'overlay',
    description: 'Adjust the nested image transform with scale, rotation, and placement.',
  },
  warp: {
    label: 'Warp mode',
    shortLabel: 'log-polar',
    description: 'Tune twist, radial scale, and iteration depth without changing the editor.',
  },
}

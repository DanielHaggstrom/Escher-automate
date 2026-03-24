import { create } from 'zustand'
import type {
  DocumentModel,
  EditorMode,
  InnerFrame,
  InteractionState,
  RectBounds,
  WarpMode,
  WarpParams,
} from '../types/document'

type DocumentStore = {
  document: DocumentModel
  interaction: InteractionState
  setMode: (mode: EditorMode) => void
  setWarpMode: (mode: WarpMode) => void
  updateInnerFrame: (patch: Partial<InnerFrame>) => void
  updateWarp: (patch: Partial<WarpParams>) => void
  setAnchorRect: (rect: RectBounds) => void
  resetDocument: () => void
}

function createInitialDocument(): DocumentModel {
  return {
    background: '#fbf4e8',
    layers: [
      {
        id: 'stroke-arch',
        type: 'stroke',
        visible: true,
        opacity: 1,
        data: {
          kind: 'stroke',
          color: '#173b38',
          width: 8,
          tension: 0.35,
          points: [
            176, 316, 214, 248, 280, 198, 334, 176, 420, 190, 496, 238, 544,
            312,
          ],
        },
      },
      {
        id: 'shape-window',
        type: 'shape',
        visible: true,
        opacity: 1,
        data: {
          kind: 'ellipse',
          x: 338,
          y: 242,
          w: 148,
          h: 116,
          fill: 'rgba(53, 119, 110, 0.18)',
          stroke: '#1d5a52',
          strokeWidth: 2,
        },
      },
      {
        id: 'image-slot',
        type: 'image',
        visible: true,
        opacity: 0.92,
        data: {
          kind: 'placeholder',
          x: 536,
          y: 138,
          w: 116,
          h: 132,
          label: 'Imported image slot',
        },
      },
    ],
    anchor: {
      kind: 'rect',
      rect: {
        x: 350,
        y: 244,
        w: 96,
        h: 86,
      },
    },
    innerFrame: {
      center: {
        x: 520,
        y: 208,
      },
      scale: 0.42,
      rotation: -16,
      opacity: 0.84,
    },
    warp: {
      mode: 'droste',
      twist: 0.86,
      radialScale: 0.88,
      singularityRadius: 24,
      iterations: 5,
    },
  }
}

function createInitialInteraction(): InteractionState {
  return {
    mode: 'frame',
    pointerDown: false,
    selectedLayerId: null,
  }
}

export const useDocumentStore = create<DocumentStore>((set) => ({
  document: createInitialDocument(),
  interaction: createInitialInteraction(),
  setMode: (mode) =>
    set((state) => ({
      interaction: {
        ...state.interaction,
        mode,
      },
    })),
  setWarpMode: (mode) =>
    set((state) => ({
      document: {
        ...state.document,
        warp: {
          ...state.document.warp,
          mode,
        },
      },
    })),
  updateInnerFrame: (patch) =>
    set((state) => ({
      document: {
        ...state.document,
        innerFrame: {
          ...state.document.innerFrame,
          ...patch,
        },
      },
    })),
  updateWarp: (patch) =>
    set((state) => ({
      document: {
        ...state.document,
        warp: {
          ...state.document.warp,
          ...patch,
        },
      },
    })),
  setAnchorRect: (rect) =>
    set((state) => ({
      document: {
        ...state.document,
        anchor: {
          kind: 'rect',
          rect,
        },
      },
    })),
  resetDocument: () =>
    set({
      document: createInitialDocument(),
      interaction: createInitialInteraction(),
    }),
}))

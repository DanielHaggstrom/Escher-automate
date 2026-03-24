export type Point = {
  x: number
  y: number
}

export type RectBounds = {
  x: number
  y: number
  w: number
  h: number
}

export type StrokeLayerData = {
  kind: 'stroke'
  points: number[]
  color: string
  width: number
  tension?: number
}

export type ShapeLayerData = {
  kind: 'rect' | 'ellipse'
  x: number
  y: number
  w: number
  h: number
  fill: string
  stroke?: string
  strokeWidth?: number
  dash?: number[]
}

export type ImageLayerData = {
  kind: 'placeholder'
  x: number
  y: number
  w: number
  h: number
  label: string
}

export type LayerData = StrokeLayerData | ShapeLayerData | ImageLayerData

export type Layer = {
  id: string
  type: 'stroke' | 'shape' | 'image'
  data: LayerData
  visible: boolean
  opacity: number
}

export type InnerFrame = {
  center: Point
  scale: number
  rotation: number
  opacity: number
}

export type Anchor =
  | {
      kind: 'rect'
      rect: RectBounds
    }
  | {
      kind: 'object'
      objectId: string
    }

export type WarpMode = 'none' | 'logPolar' | 'droste'

export type WarpParams = {
  mode: WarpMode
  twist: number
  radialScale: number
  singularityRadius: number
  iterations: number
}

export type DocumentModel = {
  layers: Layer[]
  anchor: Anchor | null
  innerFrame: InnerFrame
  warp: WarpParams
  background: string
}

export type EditorMode = 'draw' | 'anchor' | 'frame' | 'warp'

export type InteractionState = {
  mode: EditorMode
  pointerDown: boolean
  selectedLayerId: string | null
}

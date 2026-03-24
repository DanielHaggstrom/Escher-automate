import { resolveAnchorCenter } from '../anchor/resolveAnchorCenter'
import type { Anchor, Point, WarpParams } from '../types/document'

export type RGBA = [number, number, number, number]

export type BitmapLike = Pick<ImageData, 'data' | 'height' | 'width'>

const TRANSPARENT_PIXEL: RGBA = [0, 0, 0, 0]

export function warpPoint(
  x: number,
  y: number,
  anchorCenter: Point,
  params: WarpParams,
): Point {
  if (params.mode === 'none') {
    return { x, y }
  }

  const dx = x - anchorCenter.x
  const dy = y - anchorCenter.y
  const radius = Math.max(Math.hypot(dx, dy), params.singularityRadius)
  const theta = Math.atan2(dy, dx)
  const twistOffset = params.twist * Math.log(radius)
  const radialScale = Math.max(params.radialScale, 0.0001)
  const iterationFactor = Math.max(params.iterations, 1)
  const inverseScale =
    params.mode === 'droste'
      ? Math.pow(radialScale, -1 / iterationFactor)
      : 1 / radialScale
  const sourceRadius = radius * inverseScale
  const sourceTheta = theta - twistOffset

  return {
    x: anchorCenter.x + sourceRadius * Math.cos(sourceTheta),
    y: anchorCenter.y + sourceRadius * Math.sin(sourceTheta),
  }
}

function readPixel(source: BitmapLike, x: number, y: number): RGBA {
  if (x < 0 || y < 0 || x >= source.width || y >= source.height) {
    return TRANSPARENT_PIXEL
  }

  const clampedX = Math.floor(x)
  const clampedY = Math.floor(y)
  const offset = (clampedY * source.width + clampedX) * 4

  return [
    source.data[offset] ?? 0,
    source.data[offset + 1] ?? 0,
    source.data[offset + 2] ?? 0,
    source.data[offset + 3] ?? 0,
  ]
}

export function sampleBilinear(
  source: BitmapLike,
  x: number,
  y: number,
): RGBA {
  const x0 = Math.floor(x)
  const y0 = Math.floor(y)
  const x1 = x0 + 1
  const y1 = y0 + 1
  const tx = x - x0
  const ty = y - y0

  const c00 = readPixel(source, x0, y0)
  const c10 = readPixel(source, x1, y0)
  const c01 = readPixel(source, x0, y1)
  const c11 = readPixel(source, x1, y1)

  const channel = (index: number) => {
    const top = c00[index] * (1 - tx) + c10[index] * tx
    const bottom = c01[index] * (1 - tx) + c11[index] * tx
    return Math.round(top * (1 - ty) + bottom * ty)
  }

  return [channel(0), channel(1), channel(2), channel(3)]
}

export function warpPixel(
  x: number,
  y: number,
  source: BitmapLike,
  anchor: Anchor | null,
  params: WarpParams,
  fallbackCenter: Point = {
    x: source.width / 2,
    y: source.height / 2,
  },
): RGBA {
  const anchorCenter = resolveAnchorCenter(anchor, fallbackCenter)
  const mappedPoint = warpPoint(x, y, anchorCenter, params)

  return sampleBilinear(source, mappedPoint.x, mappedPoint.y)
}

import type { InnerFrame, Point } from '../types/document'

export type Matrix2D = [number, number, number, number, number, number]

export function buildInnerFrameTransform(innerFrame: InnerFrame): Matrix2D {
  const radians = (innerFrame.rotation * Math.PI) / 180
  const scaledCos = Math.cos(radians) * innerFrame.scale
  const scaledSin = Math.sin(radians) * innerFrame.scale

  return [
    scaledCos,
    scaledSin,
    -scaledSin,
    scaledCos,
    innerFrame.center.x,
    innerFrame.center.y,
  ]
}

export function applyMatrix(matrix: Matrix2D, point: Point): Point {
  return {
    x: point.x * matrix[0] + point.y * matrix[2] + matrix[4],
    y: point.x * matrix[1] + point.y * matrix[3] + matrix[5],
  }
}

export function projectFrameCorners(
  innerFrame: InnerFrame,
  frameSize: { width: number; height: number },
): Point[] {
  const matrix = buildInnerFrameTransform(innerFrame)
  const halfWidth = frameSize.width / 2
  const halfHeight = frameSize.height / 2

  return [
    { x: -halfWidth, y: -halfHeight },
    { x: halfWidth, y: -halfHeight },
    { x: halfWidth, y: halfHeight },
    { x: -halfWidth, y: halfHeight },
  ].map((corner) => applyMatrix(matrix, corner))
}

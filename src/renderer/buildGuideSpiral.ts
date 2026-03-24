import type { Point, WarpParams } from '../types/document'

export function buildGuideSpiral(
  center: Point,
  params: WarpParams,
  turns = 4,
  samples = 140,
): number[] {
  const points: number[] = []
  const radialMultiplier = Math.max(params.radialScale, 0.3)
  const baseRadius = Math.max(params.singularityRadius, 8)
  const maxRadius = 220 * radialMultiplier + 80

  for (let index = 0; index <= samples; index += 1) {
    const progress = index / samples
    const angle =
      progress * turns * Math.PI * 2 + params.twist * Math.log1p(progress * 8)
    const radius = baseRadius + maxRadius * progress

    points.push(center.x + radius * Math.cos(angle))
    points.push(center.y + radius * Math.sin(angle))
  }

  return points
}

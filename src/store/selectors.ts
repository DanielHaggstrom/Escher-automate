import { buildInnerFrameTransform } from '../compositor/buildInnerFrameTransform'
import type { Anchor, DocumentModel, InnerFrame } from '../types/document'

export type PipelineCardData = {
  title: string
  output: string
  detail: string
}

export function selectVisibleLayerCount(document: DocumentModel): number {
  return document.layers.filter((layer) => layer.visible).length
}

export function selectAnchorSummary(anchor: Anchor | null): string {
  if (!anchor) {
    return 'unset'
  }

  if (anchor.kind === 'rect') {
    return `${Math.round(anchor.rect.w)} x ${Math.round(anchor.rect.h)}`
  }

  return `object:${anchor.objectId}`
}

export function selectInnerFrameSummary(innerFrame: InnerFrame): string {
  return `${Math.round(innerFrame.scale * 100)}% @ ${Math.round(innerFrame.rotation)}°`
}

export function selectPipelineCards(
  document: DocumentModel,
): PipelineCardData[] {
  const transform = buildInnerFrameTransform(document.innerFrame)
    .map((value) => value.toFixed(2))
    .join(', ')

  return [
    {
      title: 'Scene bitmap',
      output: `${selectVisibleLayerCount(document)} visible layers`,
      detail:
        'Flatten the editable scene into one source bitmap before any recursive compositing.',
    },
    {
      title: 'Composite image',
      output: `matrix(${transform})`,
      detail:
        'Apply T(center) * R(rotation) * S(scale) to place the nested copy once, explicitly.',
    },
    {
      title: 'Warp engine',
      output: `${document.warp.mode} / ${document.warp.iterations} iters`,
      detail: `Twist ${document.warp.twist.toFixed(2)}, radial scale ${document.warp.radialScale.toFixed(2)}, singularity ${Math.round(document.warp.singularityRadius)}px.`,
    },
    {
      title: 'Final renderer',
      output: document.background,
      detail:
        'Render the warped bitmap to the visible canvas and keep guides isolated from export.',
    },
  ]
}

import {
  Circle,
  Ellipse,
  Group,
  Layer,
  Line,
  Rect,
  Stage,
  Text,
} from 'react-konva'
import { resolveAnchorCenter } from '../anchor/resolveAnchorCenter'
import { projectFrameCorners } from '../compositor/buildInnerFrameTransform'
import { modeMeta } from '../editor/modes'
import { buildGuideSpiral } from '../renderer/buildGuideSpiral'
import type {
  DocumentModel,
  EditorMode,
  Layer as DocumentLayer,
  Point,
} from '../types/document'

const STAGE_WIDTH = 780
const STAGE_HEIGHT = 560
const SOURCE_FRAME = { width: 280, height: 180 }

type EditorViewportProps = {
  document: DocumentModel
  mode: EditorMode
}

function toClosedPolyline(points: Point[]): number[] {
  const closed = [...points, points[0]]
  return closed.flatMap((point) => [point.x, point.y])
}

function renderLayer(layer: DocumentLayer) {
  if (!layer.visible) {
    return null
  }

  if (layer.data.kind === 'stroke') {
    return (
      <Line
        key={layer.id}
        points={layer.data.points}
        stroke={layer.data.color}
        strokeWidth={layer.data.width}
        tension={layer.data.tension}
        opacity={layer.opacity}
        lineCap="round"
        lineJoin="round"
      />
    )
  }

  if (layer.data.kind === 'ellipse') {
    return (
      <Ellipse
        key={layer.id}
        x={layer.data.x}
        y={layer.data.y}
        radiusX={layer.data.w / 2}
        radiusY={layer.data.h / 2}
        fill={layer.data.fill}
        stroke={layer.data.stroke}
        strokeWidth={layer.data.strokeWidth}
        opacity={layer.opacity}
      />
    )
  }

  if (layer.data.kind === 'rect') {
    return (
      <Rect
        key={layer.id}
        x={layer.data.x}
        y={layer.data.y}
        width={layer.data.w}
        height={layer.data.h}
        fill={layer.data.fill}
        stroke={layer.data.stroke}
        strokeWidth={layer.data.strokeWidth}
        dash={layer.data.dash}
        opacity={layer.opacity}
      />
    )
  }

  if (layer.data.kind === 'placeholder') {
    return (
      <Group key={layer.id} opacity={layer.opacity}>
        <Rect
          x={layer.data.x}
          y={layer.data.y}
          width={layer.data.w}
          height={layer.data.h}
          cornerRadius={20}
          fill="rgba(195, 108, 67, 0.12)"
          stroke="#c36c43"
          strokeWidth={2}
          dash={[8, 6]}
        />
        <Text
          x={layer.data.x + 12}
          y={layer.data.y + layer.data.h / 2 - 8}
          text={layer.data.label}
          fontFamily="IBM Plex Mono"
          fontSize={13}
          fill="#80472f"
        />
      </Group>
    )
  }

  return null
}

export function EditorViewport({ document, mode }: EditorViewportProps) {
  const fallbackCenter = { x: STAGE_WIDTH / 2, y: STAGE_HEIGHT / 2 }
  const anchorCenter = resolveAnchorCenter(document.anchor, fallbackCenter)
  const frameOutline = toClosedPolyline(
    projectFrameCorners(document.innerFrame, SOURCE_FRAME),
  )
  const spiralGuide = buildGuideSpiral(anchorCenter, document.warp, 4, 180)
  const activeGuideColor = mode === 'warp' ? '#c36c43' : '#1f5d56'

  return (
    <div className="viewport-shell">
      <Stage width={STAGE_WIDTH} height={STAGE_HEIGHT} className="editor-stage">
        <Layer listening={false}>
          <Rect
            x={10}
            y={10}
            width={STAGE_WIDTH - 20}
            height={STAGE_HEIGHT - 20}
            cornerRadius={28}
            fill={document.background}
            stroke="rgba(19, 58, 54, 0.12)"
            strokeWidth={1}
          />

          <Rect
            x={88}
            y={92}
            width={604}
            height={378}
            cornerRadius={24}
            fill="#fff8ed"
            stroke="rgba(19, 58, 54, 0.14)"
            strokeWidth={2}
          />

          <Text
            x={102}
            y={58}
            text="Source bitmap"
            fontFamily="IBM Plex Mono"
            fontSize={14}
            fill="#5b6d68"
          />

          <Line
            points={spiralGuide}
            stroke={activeGuideColor}
            strokeWidth={2}
            opacity={0.3}
            lineCap="round"
          />

          {document.layers.map(renderLayer)}

          <Group opacity={document.innerFrame.opacity}>
            <Line
              points={frameOutline}
              stroke={mode === 'frame' ? '#c36c43' : '#1f5d56'}
              strokeWidth={3}
              dash={[10, 7]}
            />
            <Text
              x={document.innerFrame.center.x - 52}
              y={document.innerFrame.center.y - 10}
              text="Inner frame"
              fontFamily="IBM Plex Mono"
              fontSize={13}
              fill="#102927"
            />
          </Group>

          {document.anchor?.kind === 'rect' ? (
            <Rect
              x={document.anchor.rect.x}
              y={document.anchor.rect.y}
              width={document.anchor.rect.w}
              height={document.anchor.rect.h}
              cornerRadius={16}
              stroke={mode === 'anchor' ? '#c36c43' : '#1f5d56'}
              strokeWidth={3}
              dash={[9, 6]}
            />
          ) : null}

          <Circle
            x={anchorCenter.x}
            y={anchorCenter.y}
            radius={7}
            fill="#c36c43"
            stroke="#fff6e8"
            strokeWidth={3}
          />

          <Text
            x={anchorCenter.x + 12}
            y={anchorCenter.y - 8}
            text="Anchor center"
            fontFamily="IBM Plex Mono"
            fontSize={13}
            fill="#80472f"
          />

          <Text
            x={32}
            y={515}
            width={STAGE_WIDTH - 64}
            text={`${modeMeta[mode].label}: ${modeMeta[mode].description}`}
            fontSize={14}
            fill="#3f5550"
          />
        </Layer>
      </Stage>
    </div>
  )
}

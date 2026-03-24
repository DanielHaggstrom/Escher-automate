# API Contracts

## Folder Structure

```text
src/
  anchor/
  components/
  compositor/
  editor/
  renderer/
  store/
  types/
  warp/
```

## Ownership Rules

- `/editor` owns tool modes, drawing interaction, and future undo/redo commands.
- `/compositor` owns the inner-frame transform and recursive composition contracts.
- `/warp` owns pure coordinate mapping and bitmap sampling. It must not depend on React.
- `/renderer` owns visible guides and final canvas presentation.
- `/store` owns persistent document state plus ephemeral interaction state.
- `/components` stays thin and only coordinates UI with the store and pure modules.

## Core Types

```ts
type DocumentModel = {
  layers: Layer[];
  anchor: Anchor | null;
  innerFrame: InnerFrame;
  warp: WarpParams;
  background: string;
};

type InnerFrame = {
  center: { x: number; y: number };
  scale: number;
  rotation: number;
  opacity: number;
};

type WarpParams = {
  mode: "none" | "logPolar" | "droste";
  twist: number;
  radialScale: number;
  singularityRadius: number;
  iterations: number;
};
```

## Module Contracts

### `/compositor/buildInnerFrameTransform.ts`

```ts
function buildInnerFrameTransform(innerFrame: InnerFrame): Matrix2D;
function projectFrameCorners(
  innerFrame: InnerFrame,
  frameSize: { width: number; height: number }
): Point[];
```

### `/warp/warpPixel.ts`

```ts
function warpPoint(
  x: number,
  y: number,
  anchorCenter: Point,
  params: WarpParams
): Point;

function warpPixel(
  x: number,
  y: number,
  source: BitmapLike,
  anchor: Anchor | null,
  params: WarpParams,
  fallbackCenter?: Point
): RGBA;
```

### `/store/useDocumentStore.ts`

```ts
type DocumentStore = {
  document: DocumentModel;
  interaction: InteractionState;
  setMode(mode: EditorMode): void;
  setWarpMode(mode: WarpMode): void;
  updateInnerFrame(patch: Partial<InnerFrame>): void;
  updateWarp(patch: Partial<WarpParams>): void;
  setAnchorRect(rect: RectBounds): void;
  resetDocument(): void;
};
```

## Data Flow

1. Editor flattens visible layers into a single source bitmap.
2. Compositor derives the inner-frame transform and overlays the source image once.
3. Warp engine applies inverse coordinate mapping and bilinear sampling.
4. Renderer draws the warped result and optional guides separately.

The important constraint is preserved: no recursive canvas nesting. Everything flows through one explicit source image.

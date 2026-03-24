import './App.css'
import { ControlSlider } from './components/ControlSlider'
import { EditorViewport } from './components/EditorViewport'
import { PipelineCard } from './components/PipelineCard'
import { modeMeta, modeOrder } from './editor/modes'
import {
  selectAnchorSummary,
  selectInnerFrameSummary,
  selectPipelineCards,
  selectVisibleLayerCount,
} from './store/selectors'
import { useDocumentStore } from './store/useDocumentStore'
import type { WarpMode } from './types/document'

const roadmapItems = [
  {
    phase: 'Phase 1',
    title: 'MVP editor',
    detail: 'Free drawing, rectangular anchor, inner frame controls, CPU warp, PNG export.',
  },
  {
    phase: 'Phase 2',
    title: 'Editing depth',
    detail: 'Undo/redo, image import, bilinear sampling, stronger warp controls.',
  },
  {
    phase: 'Phase 3',
    title: 'GPU preview',
    detail: 'WebGL warp engine, real-time sliders, object-based anchors.',
  },
  {
    phase: 'Phase 4',
    title: 'Publishing layer',
    detail: 'Advanced masks, recursion depth controls, sharing and richer exports.',
  },
] as const

const warpModes: WarpMode[] = ['none', 'logPolar', 'droste']

function App() {
  const document = useDocumentStore((state) => state.document)
  const interaction = useDocumentStore((state) => state.interaction)
  const resetDocument = useDocumentStore((state) => state.resetDocument)
  const setMode = useDocumentStore((state) => state.setMode)
  const setWarpMode = useDocumentStore((state) => state.setWarpMode)
  const updateInnerFrame = useDocumentStore((state) => state.updateInnerFrame)
  const updateWarp = useDocumentStore((state) => state.updateWarp)

  const activeMode = modeMeta[interaction.mode]
  const visibleLayers = selectVisibleLayerCount(document)
  const anchorSummary = selectAnchorSummary(document.anchor)
  const innerFrameSummary = selectInnerFrameSummary(document.innerFrame)
  const pipelineCards = selectPipelineCards(document)

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Escher-style Recursive Drawing Tool</p>
          <h1>Recursive drawing, composed through explicit pipeline stages.</h1>
          <p className="lead">
            This first commit turns the technical spec into a publishable public
            repository with a working UI shell, typed document model, isolated
            compositor helpers, and a pure CPU warp contract.
          </p>
          <div className="hero-actions">
            <button className="ghost-button" onClick={resetDocument}>
              Reset prototype state
            </button>
            <span className="inline-tag">MIT licensed</span>
            <span className="inline-tag">Canvas 2D first</span>
            <span className="inline-tag">WebGL later</span>
          </div>
        </div>

        <section className="hero-card" aria-label="Current document summary">
          <div className="stat-grid">
            <div className="stat">
              <span className="stat-label">Visible layers</span>
              <strong>{visibleLayers}</strong>
            </div>
            <div className="stat">
              <span className="stat-label">Anchor</span>
              <strong>{anchorSummary}</strong>
            </div>
            <div className="stat">
              <span className="stat-label">Inner frame</span>
              <strong>{innerFrameSummary}</strong>
            </div>
            <div className="stat">
              <span className="stat-label">Warp mode</span>
              <strong>{document.warp.mode}</strong>
            </div>
          </div>
        </section>
      </header>

      <main className="workspace">
        <section className="card stage-panel">
          <div className="section-heading">
            <div>
              <p className="section-label">Editor Engine</p>
              <h2>Document preview</h2>
            </div>
            <span className="mode-pill">{activeMode.label}</span>
          </div>
          <p className="section-copy">{activeMode.description}</p>
          <EditorViewport document={document} mode={interaction.mode} />
        </section>

        <aside className="controls">
          <section className="card">
            <div className="section-heading">
              <div>
                <p className="section-label">Interaction Modes</p>
                <h2>Strict mode separation</h2>
              </div>
            </div>
            <div className="mode-grid">
              {modeOrder.map((mode) => (
                <button
                  key={mode}
                  className={`mode-button${mode === interaction.mode ? ' is-active' : ''}`}
                  onClick={() => setMode(mode)}
                >
                  <span>{modeMeta[mode].label}</span>
                  <small>{modeMeta[mode].shortLabel}</small>
                </button>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="section-heading">
              <div>
                <p className="section-label">Recursion Compositor</p>
                <h2>Inner frame transform</h2>
              </div>
            </div>
            <ControlSlider
              label="Scale"
              value={document.innerFrame.scale}
              min={0.2}
              max={0.8}
              step={0.01}
              formatValue={(value) => `${Math.round(value * 100)}%`}
              onChange={(value) => updateInnerFrame({ scale: value })}
            />
            <ControlSlider
              label="Rotation"
              value={document.innerFrame.rotation}
              min={-180}
              max={180}
              step={1}
              formatValue={(value) => `${Math.round(value)} deg`}
              onChange={(value) => updateInnerFrame({ rotation: value })}
            />
            <ControlSlider
              label="Opacity"
              value={document.innerFrame.opacity}
              min={0.1}
              max={1}
              step={0.01}
              formatValue={(value) => `${Math.round(value * 100)}%`}
              onChange={(value) => updateInnerFrame({ opacity: value })}
            />
          </section>

          <section className="card">
            <div className="section-heading">
              <div>
                <p className="section-label">Warp Engine</p>
                <h2>Log-polar controls</h2>
              </div>
            </div>
            <div className="mode-grid warp-grid">
              {warpModes.map((mode) => (
                <button
                  key={mode}
                  className={`mode-button${mode === document.warp.mode ? ' is-active' : ''}`}
                  onClick={() => setWarpMode(mode)}
                >
                  <span>{mode}</span>
                  <small>warp mode</small>
                </button>
              ))}
            </div>
            <ControlSlider
              label="Twist"
              value={document.warp.twist}
              min={0}
              max={2}
              step={0.01}
              formatValue={(value) => value.toFixed(2)}
              onChange={(value) => updateWarp({ twist: value })}
            />
            <ControlSlider
              label="Radial scale"
              value={document.warp.radialScale}
              min={0.3}
              max={1.2}
              step={0.01}
              formatValue={(value) => value.toFixed(2)}
              onChange={(value) => updateWarp({ radialScale: value })}
            />
            <ControlSlider
              label="Singularity"
              value={document.warp.singularityRadius}
              min={4}
              max={80}
              step={1}
              formatValue={(value) => `${Math.round(value)}px`}
              onChange={(value) => updateWarp({ singularityRadius: value })}
            />
            <ControlSlider
              label="Iterations"
              value={document.warp.iterations}
              min={1}
              max={8}
              step={1}
              formatValue={(value) => `${Math.round(value)}`}
              onChange={(value) => updateWarp({ iterations: Math.round(value) })}
            />
          </section>

          <section className="card">
            <div className="section-heading">
              <div>
                <p className="section-label">Roadmap</p>
                <h2>Phased delivery</h2>
              </div>
            </div>
            <div className="roadmap-list">
              {roadmapItems.map((item) => (
                <article key={item.phase} className="roadmap-item">
                  <p className="roadmap-phase">{item.phase}</p>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </section>
        </aside>
      </main>

      <section className="pipeline-section">
        <div className="section-heading">
          <div>
            <p className="section-label">Rendering Pipeline</p>
            <h2>Single source image, then compose, then warp</h2>
          </div>
        </div>
        <div className="pipeline-grid">
          {pipelineCards.map((card) => (
            <PipelineCard key={card.title} {...card} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default App

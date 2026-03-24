import type { PipelineCardData } from '../store/selectors'

export function PipelineCard({ title, output, detail }: PipelineCardData) {
  return (
    <article className="pipeline-card">
      <h3>{title}</h3>
      <p className="pipeline-output">{output}</p>
      <p>{detail}</p>
    </article>
  )
}

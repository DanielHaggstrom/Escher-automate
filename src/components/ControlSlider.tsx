import { useId } from 'react'

type ControlSliderProps = {
  label: string
  value: number
  min: number
  max: number
  step: number
  formatValue: (value: number) => string
  onChange: (value: number) => void
}

export function ControlSlider({
  label,
  value,
  min,
  max,
  step,
  formatValue,
  onChange,
}: ControlSliderProps) {
  const id = useId()

  return (
    <label className="control-slider" htmlFor={id}>
      <div className="slider-row">
        <span className="slider-label">{label}</span>
        <span className="slider-value">{formatValue(value)}</span>
      </div>
      <input
        id={id}
        className="slider-input"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  )
}

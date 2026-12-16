import { drawingFor } from './drawingFor'
import { drawings } from './drawings'

/** Decorative illustration for a product without a photo; the name is shown next to it. */
export function ProductArt({ name, size = 64 }: { name: string; size?: number }) {
  const drawing = drawingFor(name)
  return (
    <svg aria-hidden="true" data-drawing={drawing} width={size} height={size} viewBox="0 0 64 64">
      {drawings[drawing]}
    </svg>
  )
}

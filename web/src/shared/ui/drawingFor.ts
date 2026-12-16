import { drawings } from './drawings'

export type DrawingName = keyof typeof drawings

/** Words in a product name (without accents) that pick a drawing. */
const words: Record<DrawingName, readonly string[]> = {
  abobora: ['abobora', 'aboboras'],
  alface: ['alface', 'alfaces'],
  couve: ['couve', 'couves', 'repolho'],
  espinafres: ['espinafre', 'espinafres'],
  alho: ['alho', 'alhos'],
  azeite: ['azeite'],
  batata: ['batata', 'batatas'],
  beterraba: ['beterraba', 'beterrabas'],
  broa: ['broa', 'broas', 'pao'],
  cebola: ['cebola', 'cebolas'],
  cenoura: ['cenoura', 'cenouras'],
  nabo: ['nabo', 'nabos'],
  doce: ['doce', 'compota'],
  mel: ['mel'],
  marmelada: ['marmelada'],
  feijao: ['feijao', 'feijoes'],
  kiwi: ['kiwi', 'kiwis'],
  laranja: ['laranja', 'laranjas'],
  tangerina: ['tangerina', 'tangerinas', 'clementina', 'clementinas'],
  limao: ['limao', 'limoes'],
  maca: ['maca', 'macas'],
  morangos: ['morango', 'morangos'],
  ovos: ['ovo', 'ovos'],
  pera: ['pera', 'peras'],
  pimento: ['pimento', 'pimentos'],
  queijo: ['queijo', 'queijos'],
  salsa: ['salsa'],
  coentros: ['coentro', 'coentros'],
  tomate: ['tomate', 'tomates'],
  quinta: ['cabaz', 'cabazes'],
}

const byWord = new Map(
  Object.entries(words).flatMap(([drawing, list]) => list.map((w) => [w, drawing as DrawingName] as const)),
)

/**
 * The drawing for a product name. The first known word wins ("Doce de abóbora"
 * is a jar, not a pumpkin); without one, the generic basket.
 */
export function drawingFor(name: string): DrawingName {
  const plain = name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
  for (const word of plain.split(/[^a-z]+/)) {
    const drawing = byWord.get(word)
    if (drawing) return drawing
  }
  return 'quinta'
}

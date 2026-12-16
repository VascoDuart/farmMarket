import { useEffect, useRef, useState } from 'react'

import './ui.css'

type Props = {
  message: string
  onUndo?: (() => void) | undefined
  /** Called when the time is up, and after "Anular". */
  onDismiss: () => void
}

/**
 * Short notice at the bottom of the screen, with "Anular" when the action can
 * be undone. It stays while it has the pointer or the focus, so that nobody
 * loses the button while reaching for it. Give it a new `key` for each notice.
 */
export function UndoNotice({ message, onUndo, onDismiss }: Props) {
  const [held, setHeld] = useState(false)
  const dismiss = useRef(onDismiss)
  useEffect(() => {
    dismiss.current = onDismiss
  })
  const duration = onUndo ? 7000 : 3500
  useEffect(() => {
    if (held) return
    const timer = setTimeout(() => dismiss.current(), duration)
    return () => clearTimeout(timer)
  }, [held, duration])

  return (
    <div
      className="toast"
      role="status"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <span>{message}</span>
      {onUndo && (
        <button
          type="button"
          className="toast__undo"
          onClick={() => {
            onUndo()
            onDismiss()
          }}
        >
          Anular
        </button>
      )}
    </div>
  )
}

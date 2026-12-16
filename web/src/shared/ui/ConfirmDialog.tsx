import { type ReactNode, useEffect, useId, useRef } from 'react'

import { IconTrash } from './icons'
import { Button } from './ui'
import './ui.css'

type Props = {
  title: string
  /** What is going to happen. */
  children: ReactNode
  /** Without it the dialog only explains, with a "Fechar" button. */
  confirmLabel?: string
  /** A destructive action is outlined with a bin icon, never a filled button. */
  destructive?: boolean
  pending?: boolean
  onConfirm?: () => void
  onClose: () => void
}

/**
 * Modal confirmation on the native <dialog>: the browser traps the focus,
 * closes it with Escape and gives the focus back. Render it only while open.
 */
export function ConfirmDialog({ title, children, confirmLabel, destructive, pending, onConfirm, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])
  return (
    <dialog ref={ref} className="dialog" aria-labelledby={titleId} onClose={onClose}>
      <h2 id={titleId} className="dialog__title">
        {title}
      </h2>
      <div>{children}</div>
      <div className="dialog__actions">
        <Button variant="secondary" onClick={onClose}>
          {confirmLabel ? 'Cancelar' : 'Fechar'}
        </Button>
        {confirmLabel && (
          <Button variant={destructive ? 'danger' : 'primary'} disabled={pending} onClick={onConfirm}>
            {destructive && <IconTrash />}
            {confirmLabel}
          </Button>
        )}
      </div>
    </dialog>
  )
}

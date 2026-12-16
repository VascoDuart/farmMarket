import { type ReactNode, useId } from 'react'

import { IconClose } from './icons'
import './ui.css'

/**
 * Grid and detail: the list uses the whole width; with something open it
 * becomes a narrow list on the left and the detail opens on the right. Below
 * 860 px the detail takes the place of the list.
 */
export function MasterDetail({ list, detail }: { list: ReactNode; detail?: ReactNode }) {
  return (
    <div className={detail ? 'master master--open' : 'master'}>
      <div className="master__list">{list}</div>
      {detail}
    </div>
  )
}

type DetailPanelProps = {
  title: string
  picture?: ReactNode
  /** Header buttons, such as the bin. */
  actions?: ReactNode
  /** Fixed at the bottom: "Guardar" and "Cancelar". */
  footer?: ReactNode
  onClose: () => void
  children: ReactNode
}

export function DetailPanel({ title, picture, actions, footer, onClose, children }: DetailPanelProps) {
  const titleId = useId()
  return (
    <section className="detail" aria-labelledby={titleId}>
      <header className="detail__header">
        {picture}
        <h2 id={titleId} className="detail__title">
          {title}
        </h2>
        {actions}
        <button type="button" className="detail__close" aria-label="Fechar" title="Fechar" onClick={onClose}>
          <IconClose />
        </button>
      </header>
      <div className="detail__body">{children}</div>
      {footer && <div className="detail__footer">{footer}</div>}
    </section>
  )
}

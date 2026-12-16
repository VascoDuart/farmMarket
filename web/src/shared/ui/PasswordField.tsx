import { type InputHTMLAttributes, useId, useState } from 'react'

import { IconEye, IconEyeOff } from './icons'
import './ui.css'

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'type'> & {
  label: string
  hint?: string | undefined
}

/** Password with a button that shows what was typed. */
export function PasswordField({ label, hint, ...props }: Props) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const [visible, setVisible] = useState(false)
  const action = visible ? 'Esconder a palavra-passe' : 'Mostrar a palavra-passe'
  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      <div className="password">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          className="field__input password__input"
          aria-describedby={hintId}
          // A shown password must not be "corrected" or sent to a spell checker.
          autoCapitalize="none"
          spellCheck={false}
          {...props}
        />
        <button
          type="button"
          className="password__toggle"
          aria-label={action}
          title={action}
          aria-controls={id}
          onClick={() => setVisible((v) => !v)}
        >
          {visible ? <IconEyeOff /> : <IconEye />}
        </button>
      </div>
      {hint && (
        <span id={hintId} className="field__hint">
          {hint}
        </span>
      )}
    </div>
  )
}

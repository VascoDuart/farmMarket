import { useState } from 'react'

import { IconMoon, IconSun } from '../ui/icons'
import { applyTheme, currentTheme, type Theme } from './theme'
import './ThemeToggle.css'

/** The same round button on every page, never an item of the menu. */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(currentTheme)
  const next: Theme = theme === 'dark' ? 'light' : 'dark'
  const label = next === 'dark' ? 'Mudar para o modo escuro' : 'Mudar para o modo claro'

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      title={label}
      onClick={() => {
        applyTheme(next)
        setTheme(next)
      }}
    >
      {next === 'dark' ? <IconMoon /> : <IconSun />}
    </button>
  )
}

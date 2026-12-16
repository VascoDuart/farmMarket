import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'

import { PasswordField } from './PasswordField'
import { drawingFor } from './drawingFor'
import { UndoNotice } from './UndoNotice'

afterEach(() => {
  vi.useRealTimers()
})

it('the illustration follows the product name, with the basket as fallback', () => {
  expect(drawingFor('Tomate coração-de-boi')).toBe('tomate')
  expect(drawingFor('MAÇÃS reineta')).toBe('maca')
  // The first known word wins, and only whole words count.
  expect(drawingFor('Doce de abóbora')).toBe('doce')
  expect(drawingFor('Melancia')).toBe('quinta')
})

it('the password can be shown and hidden again, without losing what was typed', async () => {
  const user = userEvent.setup()
  render(<PasswordField label="Palavra-passe" />)
  const input = screen.getByLabelText('Palavra-passe')
  await user.type(input, 'x'.repeat(12))
  expect(input).toHaveAttribute('type', 'password')

  await user.click(screen.getByRole('button', { name: 'Mostrar a palavra-passe' }))
  expect(input).toHaveAttribute('type', 'text')
  expect(input).toHaveValue('x'.repeat(12))

  await user.click(screen.getByRole('button', { name: 'Esconder a palavra-passe' }))
  expect(input).toHaveAttribute('type', 'password')
})

it('a notice with "Anular" waits while it has the focus, then goes away', () => {
  vi.useFakeTimers()
  const onDismiss = vi.fn()
  const onUndo = vi.fn()
  render(<UndoNotice message="Linha retirada." onUndo={onUndo} onDismiss={onDismiss} />)
  const undo = screen.getByRole('button', { name: 'Anular' })

  fireEvent.focus(undo)
  act(() => vi.advanceTimersByTime(60_000))
  expect(onDismiss).not.toHaveBeenCalled()

  fireEvent.blur(undo)
  act(() => vi.advanceTimersByTime(7000))
  expect(onDismiss).toHaveBeenCalledTimes(1)
  expect(onUndo).not.toHaveBeenCalled()
})

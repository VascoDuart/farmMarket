import { screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, it } from 'vitest'

import { routes } from '../../app/routes'
import type { Category } from '../../api/generated/model'
import { server, signedInAs } from '../../test/msw'
import { renderApp } from '../../test/render'

const at = '2026-01-01T00:00:00Z'
const fruta: Category = { id: 'c-fruta', name: 'Fruta', productCount: 1, createdAt: at, updatedAt: at }

it('uma categoria com produtos não mostra o botão de apagar', async () => {
  server.use(
    signedInAs('gestor'),
    http.get('*/api/v1/categories', () =>
      HttpResponse.json([fruta, { ...fruta, id: 'c-vazia', name: 'Vazia', productCount: 0 }]),
    ),
  )
  renderApp(<RouterProvider router={createMemoryRouter(routes, { initialEntries: ['/app/categorias'] })} />)
  expect(await screen.findByText(/Fruta/, { selector: '.categories__name' })).toHaveTextContent('(1 produto)')
  expect(screen.queryByRole('button', { name: 'Apagar Fruta' })).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Apagar Vazia' })).toBeInTheDocument()
})

import { expect, type Page } from '@playwright/test'

import { login } from './accounts'

/**
 * The product's row in the backoffice list. It is found by its edit button,
 * never by the row's text: the text also shows the category, so any product
 * that someone puts in a test category would match too.
 */
export function productRow(page: Page, name: string) {
  return page
    .getByRole('list', { name: 'Produtos' })
    .getByRole('listitem')
    .filter({ has: page.getByRole('button', { name: `Editar ${name}`, exact: true }) })
}

/**
 * Makes sure the test category and product exist (in kg, internal only, never
 * in the public catalogue) and leaves the product open for editing. The tests
 * also run against staging, where products are kept: it creates them the first
 * time and only reuses them afterwards. Returns the product's row in the list.
 */
export async function ensureProduct(page: Page, category: string, name: string) {
  await login(page, 'gestor', '/app/produtos')
  await expect(page.getByRole('heading', { name: 'Categorias' })).toBeVisible()

  if ((await page.locator('.categories__name', { hasText: category }).count()) === 0) {
    await page.getByLabel('Nova categoria').fill(category)
    await page.getByRole('button', { name: 'Adicionar' }).click()
    await expect(page.locator('.categories__name', { hasText: category })).toBeVisible()
  }

  // Waits for the product list (or the empty message) before deciding whether
  // the product exists.
  const list = page.getByRole('list', { name: 'Produtos' })
  await expect(list.or(page.getByText('Ainda não há produtos.'))).toBeVisible()
  const row = productRow(page, name)
  if ((await row.count()) === 0) {
    await page.getByRole('button', { name: 'Novo produto' }).click()
    await page.getByLabel('Nome', { exact: true }).fill(name)
    await page.getByLabel('Categoria', { exact: true }).selectOption({ label: category })
    await page.getByLabel(/^Preço por kg/).fill('2,50')
    await page.getByRole('checkbox', { name: 'Visível no catálogo público' }).uncheck()
    await page.getByRole('button', { name: 'Criar produto' }).click()
    // After creating it, the page stays on the new product's edit form.
    await expect(page.getByRole('heading', { name: `Editar ${name}` })).toBeVisible()
  } else {
    await row.getByRole('button', { name: `Editar ${name}` }).click()
  }
  return row
}

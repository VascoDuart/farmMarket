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
 * Makes sure the test category exists (in the categories page), then opens the
 * products page, where the manager stays logged in.
 */
export async function ensureCategory(page: Page, name: string) {
  await login(page, 'gestor', '/app/categorias')
  // The panel only shows once the categories are loaded.
  await expect(page.getByRole('heading', { name: 'Lista de categorias' })).toBeVisible()

  if ((await page.locator('.categories__name', { hasText: name }).count()) === 0) {
    await page.getByLabel('Nova categoria').fill(name)
    await page.getByRole('button', { name: 'Adicionar' }).click()
    await expect(page.locator('.categories__name', { hasText: name })).toBeVisible()
  }
  await page.goto('/app/produtos')
}

/**
 * Makes sure the test category and product exist (in kg, internal only, never
 * in the public catalogue) and leaves the product open for editing. The tests
 * also run against staging, where products are kept: it creates them the first
 * time and only reuses them afterwards. Returns the product's row in the list.
 */
export async function ensureProduct(page: Page, category: string, name: string) {
  await ensureCategory(page, category)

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

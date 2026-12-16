import { useQueryClient } from '@tanstack/react-query'

import {
  createCategory,
  deleteCategory,
  getListCategoriesQueryKey,
  getListProductsQueryKey,
  renameCategory,
  useListCategories,
} from '../../api/generated/endpoints/catalog/catalog'
import { errorMessage } from '../../api/http'
import { Alert } from '../../shared/ui/ui'
import { CategoriesPanel } from './CategoriesPanel'
import './ProdutosPage.css'

/** Product categories (UC-03). */
export default function CategoriasPage() {
  const queryClient = useQueryClient()
  const categories = useListCategories()
  // apiFetch throws on error responses: only the 200 gets here.
  const categoryList = categories.data?.status === 200 ? categories.data.data : undefined

  // The products show the category name, so they are read again too.
  const refresh = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() }),
      queryClient.invalidateQueries({ queryKey: getListCategoriesQueryKey() }),
    ])

  return (
    <div className="produtos">
      {categories.isError && <Alert>{errorMessage(categories.error)}</Alert>}
      {categories.isPending && <p role="status">A carregar as categorias…</p>}
      {categoryList && (
        <CategoriesPanel
          categories={categoryList}
          onCreate={async (name) => {
            await createCategory({ name })
            await refresh()
          }}
          onRename={async (id, name) => {
            await renameCategory(id, { name })
            await refresh()
          }}
          onDelete={async (id) => {
            await deleteCategory(id)
            await refresh()
          }}
        />
      )}
    </div>
  )
}

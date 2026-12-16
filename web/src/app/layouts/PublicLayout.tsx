import { Link, Outlet } from 'react-router'

import { ProductArt } from '../../shared/ui/ProductArt'
import { ThemeToggle } from '../../shared/theme/ThemeToggle'
import { useDocumentTitle } from '../useDocumentTitle'

/** Public area: awning, header with the brand, and the page across the screen. */
export function PublicLayout() {
  useDocumentTitle()
  return (
    <div className="public">
      <div className="awning" aria-hidden="true" />
      <header className="public__header">
        <Link to="/" className="brand">
          <ProductArt name="cabaz" size={32} />
          Farm Market
        </Link>
        <nav aria-label="Principal" className="public__nav">
          <Link to="/entrar" className="public__link">
            Entrar
          </Link>
          <ThemeToggle />
        </nav>
      </header>
      <main className="public__main">
        <Outlet />
      </main>
      <footer className="public__footer">
        <small>Encomendas online em breve.</small>
      </footer>
    </div>
  )
}

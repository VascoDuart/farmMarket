import { type ReactNode, useState } from 'react'
import { Navigate, NavLink, Outlet, useLocation, useMatches, useNavigate } from 'react-router'

import { signOut, useSession } from '../../features/auth/session'
import { ThemeToggle } from '../../shared/theme/ThemeToggle'
import {
  IconAuditoria,
  IconCategorias,
  IconChevron,
  IconList,
  IconPainel,
  IconProdutos,
  IconRelatorios,
  IconSignOut,
  IconStock,
  IconUtilizadores,
  IconVenda,
  IconVendas,
} from '../../shared/ui/icons'
import { ProductArt } from '../../shared/ui/ProductArt'
import { backofficeNav, type Role, roleLabel, type RouteHandle } from '../routes'
import { useDocumentTitle, usePageTitle } from '../useDocumentTitle'

const icons: Record<string, ReactNode> = {
  '/app/painel': <IconPainel />,
  '/app/venda': <IconVenda />,
  '/app/vendas': <IconVendas />,
  '/app/stock': <IconStock />,
  '/app/produtos': <IconProdutos />,
  '/app/relatorios': <IconRelatorios />,
  '/app/utilizadores': <IconUtilizadores />,
  '/app/auditoria': <IconAuditoria />,
}

/** "Produtos" opens and closes, with the list and the categories inside. */
const PRODUCTS = '/app/produtos'
const productPages = [
  { to: PRODUCTS, title: 'Lista', icon: <IconList /> },
  { to: '/app/categorias', title: 'Categorias', icon: <IconCategorias /> },
]

function MenuLink({ to, title, icon }: { to: string; title: string; icon: ReactNode }) {
  return (
    <NavLink to={to} className="sidebar__link" title={title}>
      {icon}
      <span className="sidebar__label">{title}</span>
    </NavLink>
  )
}

function ProductsMenu() {
  const { pathname } = useLocation()
  const within = productPages.some((p) => pathname === p.to || pathname.startsWith(`${p.to}/`))
  // Open by itself on its own pages, until the person chooses otherwise.
  const [chosen, setChosen] = useState<boolean | null>(null)
  const open = chosen ?? within
  return (
    <>
      <button
        type="button"
        className={`sidebar__link${within && !open ? ' sidebar__link--within' : ''}`}
        aria-expanded={open}
        aria-controls="menu-produtos"
        title="Produtos"
        onClick={() => setChosen(!open)}
      >
        {icons[PRODUCTS]}
        <span className="sidebar__label">Produtos</span>
        <IconChevron className="sidebar__chevron" />
      </button>
      <ul id="menu-produtos" className="sidebar__sub" hidden={!open}>
        {productPages.map((p) => (
          <li key={p.to}>
            <MenuLink {...p} />
          </li>
        ))}
      </ul>
    </>
  )
}

/** Papéis da rota mais específica que os declara. */
function useRouteRoles(): readonly Role[] | undefined {
  const matches = useMatches()
  for (let i = matches.length - 1; i >= 0; i--) {
    const roles = (matches[i]?.handle as RouteHandle | undefined)?.roles
    if (roles) return roles
  }
  return undefined
}

/**
 * Backoffice: só com sessão. Sem sessão, vai para o login e volta depois à
 * mesma página. A guarda por papel só evita mostrar ecrãs inúteis: quem
 * decide é sempre a API.
 */
export function BackofficeLayout() {
  useDocumentTitle()
  const title = usePageTitle()
  const roles = useRouteRoles()
  const session = useSession()
  const location = useLocation()
  const navigate = useNavigate()

  if (session.status === 'loading') {
    return (
      <div className="session-check" role="status">
        A verificar a sessão…
      </div>
    )
  }
  if (session.status === 'anonymous') {
    const next = encodeURIComponent(location.pathname + location.search)
    return <Navigate to={`/entrar?next=${next}`} replace state={{ expired: session.reason === 'expired' }} />
  }

  const { user } = session
  const allowed = !roles || roles.includes(user.role)
  const nav = backofficeNav.filter((item) => item.roles.includes(user.role))

  return (
    <div className="backoffice">
      <nav aria-label="Backoffice" className="sidebar">
        <span className="brand">
          <ProductArt name="cabaz" size={32} />
          <span className="brand__name">Farm Market</span>
        </span>
        <ul className="sidebar__list">
          {nav.map((item) => (
            <li key={item.to}>
              {item.to === PRODUCTS ? (
                <ProductsMenu />
              ) : (
                <MenuLink to={item.to} title={item.title} icon={icons[item.to]} />
              )}
            </li>
          ))}
        </ul>
        <div className="sidebar__footer">
          <p className="sidebar__user">
            <span className="sidebar__user-name">{user.name}</span>
            <span className="sidebar__user-role">{roleLabel[user.role]}</span>
          </p>
          <button
            type="button"
            className="sidebar__link"
            title="Terminar sessão"
            onClick={() => {
              void signOut().then(() => navigate('/entrar', { replace: true }))
            }}
          >
            <IconSignOut />
            <span className="sidebar__label">Terminar sessão</span>
          </button>
        </div>
      </nav>
      <main className="backoffice__main">
        <div className="awning" aria-hidden="true" />
        <div className="backoffice__top">
          {allowed ? title && <h1 className="page-title">{title}</h1> : <h1 className="page-title">Sem permissão</h1>}
          <ThemeToggle />
        </div>
        <div className="backoffice__body">
          {allowed ? <Outlet /> : <p>Esta página é só para o gestor. Se precisas dela, fala com o gestor da loja.</p>}
        </div>
      </main>
    </div>
  )
}

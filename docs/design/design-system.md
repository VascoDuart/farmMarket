# Design system · Banca da feira

Decisão em [ADR-0018](../adr/0018-redesign-banca-da-feira.md) e regras em [redesign-banca-da-feira.md](redesign-banca-da-feira.md). Código em `web/src/shared/`.

## Princípios

1. **Papel, terra e tomate:** fundo de papel, navegação castanha e o tomate na ação principal.
2. **Uma ação principal por ecrã** (botão tomate). As outras são secundárias.
3. **Eliminar nunca é um botão cheio:** contornado, com o ícone do lixo e uma janela que diz o que vai acontecer.
4. **Estado nunca só por cor:** cada etiqueta e cada erro têm texto.
5. **Tocável:** alvos com pelo menos 44 px (`--touch`).
6. **Preço sempre com unidade:** € / kg, € / L, € / dúzia, € / molho.
7. **Os componentes não sabem o tema:** só usam tokens, com nomes pelo papel e não pela cor.
8. **Sem movimento essencial;** o que houver respeita `prefers-reduced-motion`.

## Tokens de cor

Valores em `shared/styles/tokens.css`.

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--color-page` | `#fff6e4` | `#1c120c` | Fundo da página |
| `--color-surface` | `#fffdf8` | `#291b13` | Cartões, painéis, campos |
| `--color-image` | `#f4e3c3` | `#38261a` | Fundo das imagens dos produtos |
| `--color-highlight` | `#f4e3c3` | `#38261a` | Destaques suaves, cabeçalho do detalhe |
| `--color-line` | `#e8d5b5` | `#4a3324` | Bordas e divisórias |
| `--color-field-line` | `#8a6f58` | `#8f735b` | Borda dos campos (3:1 sobre a superfície) |
| `--color-text` | `#38220f` | `#f7ead6` | Texto principal |
| `--color-muted` | `#6b523f` | `#cbb39b` | Texto secundário |
| `--color-action` / `-on-action` | `#b5371f` / `#fff` | `#c2452b` / `#fff` | Ação principal |
| `--color-action-text` | `#9c2c17` | `#ffa48c` | Links e texto de ação |
| `--color-focus` | `#1c6fb8` | `#8cc7ff` | Anel de foco |
| `--color-chart` | `#b5371f` | `#d65438` | Barras dos gráficos (3:1) |
| `--color-selected` / `-on-selected` | `#532a17` / `#fff6e4` | `#f7ead6` / `#38220f` | Filtro escolhido |
| `--color-side` / `-side-hover` | `#532a17` / `#6d3b22` | `#341a0e` / `#4c2817` | Barra lateral, cabeçalho público |
| `--color-side-text` / `-side-line` | `#fff6e4` / `#8a5a3e` | iguais | Texto e divisórias da barra |
| `--color-side-active` / `-text` | `#fff6e4` / `#532a17` | iguais | Página atual no menu |
| `--color-stripe` / `-stripe-alt` | `#b5371f` / `#f2d9a8` | `#b5371f` / `#fff6e4` | Toldo (decorativo) |
| `--color-tip` / `-text` | `#fde5ad` / `#4d3000` | `#453008` / `#ffd27a` | Dica da época, avisos |
| `--color-ok` / `-text` | `#dfecca` / `#2f5216` | `#26381a` / `#bfe09a` | Disponível |
| `--color-warn` / `-text` | `#fde5ad` / `#674100` | `#453008` / `#ffd27a` | Pouco |
| `--color-bad` / `-text` | `#fbd8ce` / `#87200d` | `#4f1f13` / `#ffb5a1` | Esgotado, erros, eliminar |
| `--color-toast` / `-text` / `-action` | `#24120a` / `#fff6e4` / `#ffc46b` | iguais | Aviso com "Anular" |

Os pares de texto e fundo cumprem WCAG AA (4,5:1) nos dois modos.

## Tipografia, forma e espaço

| Grupo | Valores |
|---|---|
| Fontes | Baloo 2 em títulos e preços (`--font-head`); Plus Jakarta Sans no resto (`--font-sans`). Variáveis e servidas pelo próprio site |
| Tamanhos | `xs` 12 · `sm` 14 · `md` 16 · `lg` 20 · `xl` 30 · `2xl` 44 px |
| Raios | `sm` 10 · `md` 12 · `lg` 14 px · `pill` (botões e filtros) |
| Espaço | escala de 4 px (`--space-1` a `--space-6`) |

## Componentes

| Componente | Ficheiro (`shared/`) | Notas |
|---|---|---|
| `Button` | `ui/ui.tsx` | `primary`, `secondary`, `ghost`, `danger`; `type="button"` por omissão |
| `Chip` | `ui/ui.tsx` | Filtro com `aria-pressed` |
| `StockPill`, `Pill` | `ui/ui.tsx` | O texto diz sempre o mesmo que a cor |
| `SeasonTip` | `ui/ui.tsx` | Região "Dica da época" |
| `TextField`, `SelectField` | `ui/ui.tsx` | Etiqueta sempre visível, ajuda ligada por `aria-describedby` |
| `RadioGroup`, `Checkbox` | `ui/ui.tsx` | Etiquetas clicáveis, 44 px de área de toque |
| `PasswordField` | `ui/PasswordField.tsx` | Botão para mostrar e esconder o que se escreveu |
| `Alert` | `ui/ui.tsx` | `error` (`role="alert"`) e `info` (`role="status"`) |
| `MasterDetail`, `DetailPanel` | `ui/MasterDetail.tsx` | Grelha e detalhe; abaixo de 860 px o detalhe ocupa o lugar da lista; rodapé fixo para "Guardar" |
| `ConfirmDialog` | `ui/ConfirmDialog.tsx` | `<dialog>` modal; sem `confirmLabel` só explica |
| `UndoNotice` | `ui/UndoNotice.tsx` | Aviso no fundo; 7 s com "Anular", 3,5 s sem; espera enquanto tem o ponteiro ou o foco |
| `ProductArt` | `ui/ProductArt.tsx` | Ilustração de um produto sem fotografia, escolhida pelo nome (`drawingFor`); sem correspondência, o cesto |
| `ThemeToggle` | `theme/ThemeToggle.tsx` | Botão redondo: lua no claro, sol no escuro |
| Ícones | `ui/icons.tsx` | Traço de 1,8 px, decorativos (`aria-hidden`) |

## Gráficos

Nos relatórios (`features/relatorios`), sem bibliotecas: barras em CSS com os tokens.

- Uma série, uma cor (`--color-chart`); o texto usa os tokens de texto.
- Passar ou tocar numa barra mostra o valor. O gráfico é só visual (`aria-hidden`): os mesmos números estão numa tabela ou numa lista para o teclado e os leitores de ecrã.

## Layouts

- **Toldo** às riscas, decorativo. Na zona da equipa fica no topo da página; na zona pública fica por baixo do cabeçalho, encostado ao conteúdo, como teto da banca. Nunca por cima do cabeçalho.
- **Botão do tema** no canto superior direito de todas as páginas. Nunca é um item do menu.
- **Equipa:** barra lateral castanha, fixa, com a altura do ecrã; no fundo, o nome e o papel de quem tem sessão e "Terminar sessão". "Produtos" abre e fecha, com "Lista" e "Categorias". O menu só mostra as páginas do papel.
  - Abaixo de 1040 px: só ícones, com nome acessível.
  - Abaixo de 700 px: a barra passa para cima, numa linha que desliza.
- **Público:** cabeçalho castanho com a marca, "Entrar" e o botão do tema.
- As páginas usam a largura do ecrã.

## Tema

1. `<html data-theme="dark">` ou `"light"`: escolha manual, guardada no browser.
2. Sem atributo: segue `prefers-color-scheme`.
3. `initTheme()` corre antes do primeiro render, para não piscar.

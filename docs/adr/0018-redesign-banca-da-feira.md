# 0018. Redesign "Banca da feira", com lista e detalhe

- **Estado:** Aceite (substitui o [ADR-0013](0013-design-system-horta-fresca.md) na direção visual)
- **Data:** 2026-12-16

## Contexto

O QA manual da v1 mostrou que a "Horta Fresca" cumpre as regras mas parece sem vida, e que as páginas, limitadas a uma coluna entre 32 e 60 rem, deixam muito espaço vazio e obrigam a descer demasiado. Foram comparadas três estruturas e três direções visuais, e a escolhida foi testada num protótipo clicável da app inteira.

## Opções consideradas

1. Manter a "Horta Fresca" e só alargar as páginas.
2. Mercado colorido: uma cor por produto, interface neutra.
3. Banca da feira: toldo às riscas, papel e terra, vermelho-tomate na ação principal.
4. Estação do ano: a paleta muda com a época.

## Decisão

**Opção 3**, com a estrutura **lista e detalhe** na zona da equipa: uma grelha larga com o essencial, que passa a lista à esquerda quando se abre um elemento à direita.

Mantém-se do ADR-0013: componentes próprios com variáveis CSS, sem Tailwind nem shadcn/ui, modo claro e escuro, letras servidas pelo próprio site e WCAG 2.1 AA.

Regras e ordem do trabalho em [redesign-banca-da-feira.md](../design/redesign-banca-da-feira.md).

## Consequências

- Todas as páginas mudam, por isso a release v1.0.0 espera pelos issues do redesign.
- O vermelho da ação principal fica próximo do vermelho dos erros. Compensa-se com forma e texto: eliminar é sempre um botão contornado com ícone, e os erros têm sempre mensagem.
- Mais uma família de letras (Baloo 2), usada só em títulos e preços.
- Os produtos sem fotografia precisam de ilustrações próprias, desenhadas em SVG no repositório.
- A alternativa 4 ficou de fora porque obrigava a testar quatro paletas em dois modos.

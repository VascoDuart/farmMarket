# Redesign "Banca da feira"

- **Data:** 2026-12-16
- **Estado:** aprovado
- **Protótipo clicável:** [prototipo/index.html](prototipo/index.html) (abrir com um servidor local, por exemplo `python -m http.server --directory docs/design/prototipo`)
- **Decisão visual:** [ADR-0018](../adr/0018-redesign-banca-da-feira.md)

O protótipo é a referência visual e de interação. Este documento diz o que ele não mostra: regras, limites e a ordem do trabalho. Se os dois se contradisserem, vale este documento. O código do protótipo é descartável e não se copia para a app, exceto os desenhos SVG dos produtos.

## Porquê

O QA manual da v1 deixou 13 pontos. Os mais pesados são de interação: páginas numa coluna estreita e comprida, com muito espaço vazio dos lados e informação a mais de uma só vez, e um aspeto sem vida. A venda tem ainda um erro: só mostra os primeiros 12 produtos.

## Objetivos

1. Usar a largura do ecrã e mostrar primeiro só o essencial; o resto aparece ao abrir.
2. Vender ao balcão num tablet sem procurar botões: todos os produtos acessíveis, total e pagamento sempre à vista.
3. Dar personalidade de banca de feira, sem perder legibilidade.
4. Dar ao cliente um catálogo próprio.

**Fora do âmbito:** encomendas e contas de cliente (#20), menu de utilizador (#84), cálculo de troco, novas bibliotecas de componentes.

**O que seria falhar:** perder uma função que já existe, baixar a acessibilidade (WCAG 2.1 AA em claro e escuro) ou tornar a venda mais lenta.

## Abordagens consideradas

| Decisão | Opções | Escolha |
|---|---|---|
| Estrutura da zona da equipa | tabela larga; lista com detalhe ao lado; menu no topo | **Lista com detalhe ao lado** |
| Estilo | A mercado colorido; B banca da feira; C estação do ano | **B, banca da feira** |
| Botão do tema | item na barra lateral; botão no cabeçalho | **Botão redondo no canto superior direito** de todas as páginas, no mesmo sítio dentro de cada zona |

## Estrutura da zona da equipa

- **Barra lateral fixa**, que não cresce com a página. "Terminar sessão" está sempre à vista, no fundo. "Produtos" abre e fecha, com "Lista" e "Categorias" (`/app/produtos` e `/app/categorias`).
- **Botão do tema** no canto superior direito de cada página: lua no modo claro, sol no escuro. Não é um item do menu.
- **Grelha e detalhe** (produtos, categorias, stock, vendas, utilizadores e auditoria): a grelha ocupa a largura toda, com imagem, nome e um só dado. Só aparece uma etiqueta quando há algo a tratar. Ao abrir um elemento, a grelha passa a lista à esquerda e o detalhe abre à direita.
- **O elemento aberto fica no endereço** (por exemplo, `/app/produtos/:id`), para o botão "voltar" do browser funcionar e se poder partilhar a ligação.
- **Larguras:** abaixo de 1040 px a barra lateral mostra só ícones, com nome acessível; abaixo de 860 px o detalhe ocupa o lugar da lista; abaixo de 700 px a barra passa para cima.
- **Formulários:** "Guardar" e "Cancelar" ficam fixos no fundo do detalhe. Sair com alterações por guardar pede confirmação.
- **Eliminar:** ícone de lixo no cabeçalho do detalhe, sempre com uma janela que diz o que vai acontecer.

## Páginas

| Página | O que tem de diferente |
|---|---|
| Painel | Faixa com o vendido hoje, n.º de vendas e totais por pagamento; "Para tratar hoje" com o botão que resolve cada caso; vendas por hora. O funcionário não vê valores de vendas: vê as tarefas e os produtos da época. O estado do servidor só aparece quando há um problema |
| Venda | Mosaicos com todos os produtos ativos, pesquisa e categorias; venda atual sempre à vista. Unidades, molhos e dúzias juntam-se com um toque; quilos e litros abrem um teclado numérico. Tirar uma linha ou limpar pode anular-se. No telemóvel, a venda abre a partir de uma barra no fundo |
| Vendas | Um dia de cada vez, com setas e calendário; o detalhe tem as linhas, o IVA e "Anular venda" |
| Stock | Filtros "Por tratar", "Fora de validade", "A expirar" e "Stock baixo", com contagem; o detalhe mostra os lotes, com "Quebra" e "Acertar" em cada um. "Dar entrada" abre uma janela. A página `/app/stock/ajustes` deixa de existir e redireciona para o stock |
| Produtos | Um só formulário, com a imagem incluída e "Guardar produto" no fundo |
| Categorias | Página própria; o detalhe mostra os produtos da categoria |
| Relatórios | Períodos rápidos (hoje, 7, 30 e 60 dias) além das datas livres que já existem; gráfico, pagamentos e mais vendidos no mesmo ecrã; valor médio por venda. A tabela acessível e os dois CSV mantêm-se |
| Relatórios, separador Equipa | Quem vendeu mais, por ordem, com funcionários e gestores. Ao escolher uma pessoa: total, número de vendas, valor médio, parte do total, gráfico ao longo do tempo, o que mais vendeu e o histórico das vendas, cada uma com as suas linhas |
| Utilizadores | Papel e estado no detalhe; palavra-passe com "mostrar" e repetição |
| Auditoria | Filtros numa linha; o IP e os pormenores só no detalhe. Os filtros de datas e o "Carregar mais" mantêm-se |
| Início (cliente) | `/`: banca com seis produtos da época, entrada por tipo e mais produtos |
| Catálogo (cliente) | `/catalogo`: pesquisa, categorias e "Só da época". `/produtos/:id` mantém-se |
| Entrar | Banca de um lado, formulário do outro |

Estados de espera, erro e vazio mantêm as regras atuais (incluindo o aviso de servidor a acordar) e ganham o estilo novo.

## Regras novas

### Palavra-passe

A API recusa (422) uma palavra-passe igual ao e-mail, à parte antes do `@` ou ao nome, sem distinguir maiúsculas, acentos nem espaços nas pontas. Aplica-se ao criar a conta, ao definir uma nova e no `createuser`. Repetir a palavra-passe é só no ecrã: a API recebe uma.

### IVA a 0 %

`vatRate` passa a aceitar 0, 6, 13 e 23, no contrato e nas restrições de `products` e das linhas de venda. A 0 %, o IVA incluído é 0.

### Descrição do produto

Campo novo e opcional, até 300 caracteres, mostrado no catálogo.

### Eliminar

| O quê | Regra |
|---|---|
| Produto com stock (qualquer lote com quantidade, mesmo fora de validade) | Recusado (409), com a explicação e um atalho para o stock |
| Produto sem stock e com histórico | `deleted_at` preenchido: sai das listas, da venda, do catálogo e dos alertas; as vendas e os relatórios mantêm-no. O nome pode voltar a ser usado |
| Produto sem histórico | Apagado de vez |
| Categoria com produtos não eliminados | Recusada (409) |
| Categoria só com produtos eliminados | Apagada; esses produtos ficam sem categoria (`category_id` só pode ser nulo num produto eliminado) |
| Utilizador com histórico | `deleted_at` preenchido, conta inativa, sessões terminadas, e-mail e palavra-passe apagados (o e-mail fica livre). O nome continua nas vendas e na auditoria |
| Utilizador sem histórico | Apagado de vez |
| A própria conta | Recusado (409) |

Cada eliminação fica na auditoria, na mesma transação (ADR-0017). "Com histórico" decide-se na base de dados, pelas referências que existem, e não por uma contagem feita antes.

### Vendas por pessoa

- Só o gestor vê. Um funcionário não vê os números dos colegas nem os seus.
- Conta quem registou a venda. As anuladas ficam fora dos totais, mas aparecem no histórico, marcadas e com o motivo.
- O período é o mesmo do relatório da loja, e a soma das pessoas é igual ao total da loja.
- Quem já não tem conta continua a aparecer nos períodos em que vendeu, pelo nome.
- O histórico vem em páginas ("Mostrar mais"). O CSV das vendas por pessoa respeita o período.
- A página Vendas passa a mostrar quem registou cada venda.
- Hoje a API guarda quem vendeu, mas não o devolve: o relatório, a lista de vendas e o contrato mudam.

### Guardar produto e imagem

Continuam a ser dois pedidos à API. O ecrã guarda primeiro o produto e depois a imagem. Se a imagem falhar, o produto fica guardado, o formulário continua aberto e a mensagem diz que falta a imagem; "Guardar" repete só o que falta.

## Aspeto

- **Cores:** papel, terra e tomate, com os valores do protótipo (`prototipo/app.css`) como ponto de partida. Continua tudo em tokens. Os nomes passam a dizer o papel e não a cor (`--color-green` passa a `--color-action`).
- **Vermelho com cuidado:** o tomate é a ação principal. Eliminar nunca é um botão cheio: é contornado e com ícone de lixo. Os erros têm sempre texto.
- **Tipos de letra:** Baloo 2 nos títulos e preços, Plus Jakarta Sans no resto, ambos servidos pelo próprio site.
- **Toldo** às riscas, decorativo: no topo das páginas da equipa e, na zona do cliente, por baixo do cabeçalho, encostado à banca com os produtos em destaque. Entre o toldo e a banca não há espaço, e o fundo da banca vê-se nos recortes do toldo.
- **Produtos sem fotografia:** mostram uma ilustração escolhida pelo nome do produto (por exemplo, "Tomate") e, se não houver, o cesto genérico. É só no frontend: nada muda na base de dados.
- **Movimento:** nenhum essencial; respeita `prefers-reduced-motion`.

## Ordem do trabalho

Um issue de cada vez, cada um com o seu PR e o staging verde antes do seguinte.

1. **Base visual e estrutura:** tokens, letras, toldo, barra lateral, botão do tema, componentes partilhados (grelha e detalhe, janela, aviso com anular, campo de palavra-passe, ilustrações). As páginas atuais herdam o estilo.
2. **Regras na API:** palavra-passe, IVA a 0 %, descrição e eliminações, com a migração.
3. **Produtos, categorias e utilizadores.**
4. **Venda.**
5. **Painel, stock, vendas, relatórios e auditoria.**
6. **Relatório da equipa:** vendas por pessoa, na API e no ecrã (pedido depois do QA).
7. **Zona do cliente e entrada.**

Depois: QA manual curto e release v1.0.0 (#19).

### Os 13 pontos do QA

| Ponto | Issue da lista acima |
|---|---|
| 1 eliminar funcionários; 2 e-mail como palavra-passe; 6 eliminar produtos; 7 IVA a 0 % | 2 (regra) e 3 (ecrã) |
| 3 repetir a palavra-passe; 4 ícone de lixo nas categorias; 8 guardar no fundo | 3 |
| 5 menu Produtos; 12 terminar sessão à vista | 1 |
| 9 ver a palavra-passe | 1 (componente), 3 e 7 (uso) |
| 10 venda com todos os produtos; 11 repensar a venda | 4 |
| 11 catálogo do cliente | 7 |
| 13 aspeto e espaço vazio | todos |

## Testes

As regras de `CLAUDE.md` aplicam-se. Em cada issue: os E2E dos ecrãs alterados são atualizados no mesmo PR, o axe corre em claro e escuro, e confirma-se que não há deslocação horizontal a 390 px. As eliminações têm testes de integração, incluindo a corrida entre eliminar um produto e vendê-lo ou dar-lhe entrada.

## Fica ao critério de quem implementa

Nomes de componentes e ficheiros, pormenores de espaçamento, e ajustes de cor necessários para cumprir o contraste AA.

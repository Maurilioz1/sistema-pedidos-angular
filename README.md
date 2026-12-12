# Sistema de Pedidos Angular

Aplicação de gestão de clientes, produtos e pedidos desenvolvida como projeto acadêmico da disciplina Aplicações Corporativas com Angular, no MBA em Engenharia de Front-End com IA do Infnet.

A Visão geral apresenta indicadores e dá acesso às três áreas. A aplicação consulta clientes e produtos de demonstração na DummyJSON, permite cadastrar e consultar pedidos salvos no navegador e calcula o estoque disponível a partir das unidades já registradas nesses pedidos.

## Etapas concluídas

- Etapa 1 — Configuração e Estrutura Inicial.
- Etapa 2 — Componentes e Interatividade.
- Etapa 3 — Arquitetura com Serviços e Módulos.
- Etapa 4 — Formulários e Integração com API.
- Etapa 5 — Estado e Reatividade.
- Etapa 6 — Roteamento e Navegação.
- Etapa 7 — Interface e Responsividade.
- Etapa 8 — Testes e Qualidade.
- Etapa 9 — Uso de Inteligência Artificial.

## Tecnologias

- Angular, Angular CLI, Angular Router e Angular SSR
- Angular Material
- TypeScript, CSS e Sass
- RxJS
- Node.js 26 e npm
- Vitest
- DummyJSON
- `localStorage` para persistência dos pedidos

## Como executar

Na raiz do projeto, instale as dependências com:

```bash
npm ci
```

Inicie o servidor de desenvolvimento com:

```bash
npm start
```

Abra `http://localhost:4200` no navegador. Para encerrar o servidor, pressione **Ctrl + C**.

## Outros comandos

| Comando                     | Finalidade                                                                                          |
| --------------------------- | --------------------------------------------------------------------------------------------------- |
| `npm run build`             | Compilar a aplicação, gerar os bundles de navegador e servidor e pré-renderizar as rotas estáticas. |
| `npm test -- --watch=false` | Executar a suíte de testes uma vez e encerrar.                                                      |

## Organização

| Caminho                                                 | Responsabilidade                                                                                                             |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `src/main.ts`                                           | Inicializar a aplicação com `bootstrapApplication`.                                                                          |
| `src/material-theme.scss`                               | Configurar o tema escuro do Angular Material com teal como cor principal.                                                    |
| `src/styles.css`                                        | Reunir estilos globais, incluindo o padrão compartilhado pelas listas.                                                       |
| `src/app/app.config.ts`                                 | Configurar a aplicação, incluindo o Router.                                                                                  |
| `src/app/app.ts` e `src/app/app.html`                   | Compor o layout principal, exibir a faixa de apresentação e renderizar a rota ativa por meio de `RouterOutlet`.              |
| `src/app/app.css`                                       | Definir a largura, os espaçamentos do layout principal e o estilo da faixa de apresentação.                                  |
| `src/app/app.routes.ts`                                 | Registrar a página inicial, as entradas das áreas e a rota coringa.                                                          |
| `src/app/app.routes.server.ts`                          | Definir os modos de renderização e o status HTTP da rota coringa.                                                            |
| `src/app/layout/`                                       | Reunir o cabeçalho e a página para endereços desconhecidos.                                                                  |
| `src/app/visao-geral/`                                  | Compor a página inicial e apresentar os indicadores. O `VisaoGeralModule` exporta o componente do painel.                    |
| `src/app/visao-geral/components/cartao-total/`          | Mostrar o resumo de uma área e oferecer um link para ela.                                                                    |
| `src/app/visao-geral/services/areas-visao-geral.ts`     | Definir os identificadores, rótulos e destinos dos cartões.                                                                  |
| `src/app/clientes/clientes.routes.ts`                   | Definir a rota da lista de clientes.                                                                                         |
| `src/app/clientes/components/lista-clientes/`           | Exibir nomes e e-mails de clientes de demonstração e os estados da consulta.                                                 |
| `src/app/clientes/services/catalogo-clientes.ts`        | Consultar a lista e o total de usuários da DummyJSON.                                                                        |
| `src/app/produtos/produtos.routes.ts`                   | Definir as rotas do catálogo e dos detalhes.                                                                                 |
| `src/app/produtos/components/lista-produtos/`           | Exibir o catálogo e o estoque disponível, validar a busca e oferecer links para os detalhes.                                 |
| `src/app/produtos/components/detalhe-produto/`          | Ler o ID da rota, consultar o produto e apresentar os detalhes com o estoque disponível.                                     |
| `src/app/produtos/guards/id-produto-valido.guard.ts`    | Validar o formato do ID e redirecionar IDs inválidos ao catálogo.                                                            |
| `src/app/produtos/services/catalogo-produtos.ts`        | Listar, buscar e consultar produtos por ID com `HttpClient`.                                                                 |
| `src/app/produtos/services/estado-catalogo-produtos.ts` | Compartilhar a consulta inicial e derivar o total de produtos.                                                               |
| `src/app/produtos/services/estoque-produtos.ts`         | Calcular o estoque disponível a partir do estoque do catálogo e das unidades em pedidos salvos.                              |
| `src/app/pedidos/pedidos.routes.ts`                     | Definir as rotas da lista e do cadastro de pedidos.                                                                          |
| `src/app/pedidos/components/pagina-pedidos/`            | Exibir os pedidos salvos, com o cliente, o total e os itens de cada registro.                                                |
| `src/app/pedidos/components/novo-pedido/`               | Selecionar o cliente, montar o pedido, validar as quantidades e solicitar a gravação.                                        |
| `src/app/pedidos/models/pedido.ts`                      | Definir os tipos de pedido e item e calcular o total em centavos.                                                            |
| `src/app/pedidos/services/registro-pedidos.ts`          | Ler e salvar pedidos no navegador, disponibilizar a lista por meio de um signal e somar as unidades registradas por produto. |
| `src/app/pedidos/utils/formatar-valor-pedido.ts`        | Compartilhar a formatação dos valores de pedidos em reais.                                                                   |

## Recursos implementados

### Configuração, componentes e interatividade

- Projeto criado com Angular CLI via `npx`, com inicialização standalone.
- Interpolação, property binding, `@for` para listas e `@if` para estados de interface.
- Reuso de `CartaoTotal` para Clientes, Produtos e Pedidos. A seleção de cartões da Etapa 2 evoluiu para navegação por links na Etapa 6.

### Arquitetura com serviços e módulos

- Organização por funcionalidade, com componentes, serviços e rotas agrupados nas áreas correspondentes.
- Injeção de dependência com `inject()`. Os serviços de catálogo consultam a API, `RegistroPedidos` cuida da persistência e `EstoqueProdutos` centraliza o cálculo do saldo.
- O `VisaoGeralModule` importa e exporta o componente standalone `VisaoGeral`, usado pela página inicial.

### Formulários e integração com API

- Catálogo integrado à DummyJSON com `HttpClient`, com consulta inicial, busca por nome e detalhe por ID.
- Busca reativa com espera de 300 ms após a digitação. O campo vazio retorna à consulta inicial, e a busca requer pelo menos dois caracteres.
- `AsyncPipe` para consumir as consultas. A interface apresenta estados de carregamento, erro e ausência de resultados.
- Lista de clientes de demonstração com nome e e-mail.

### Estado e reatividade

- `EstadoCatalogoProdutos` usa `shareReplay` para compartilhar a consulta inicial sem filtro. O indicador Produtos mantém o total de registros do catálogo enquanto o filtro altera a lista.
- O indicador Clientes usa o total de usuários de demonstração.
- A lista e o indicador de Pedidos leem o mesmo signal. A contagem só mostra zero depois de confirmar que o armazenamento local está vazio.
- A quantidade registrada por produto é derivada dos pedidos salvos. Catálogo, detalhes e formulário usam o saldo calculado pelo mesmo serviço.

### Roteamento e navegação

| Rota            | Tela                    | Renderização                                              |
| --------------- | ----------------------- | --------------------------------------------------------- |
| `/`             | Visão geral             | Pré-renderizada                                           |
| `/clientes`     | Lista de clientes       | Pré-renderizada                                           |
| `/produtos`     | Catálogo com busca      | Pré-renderizada                                           |
| `/produtos/:id` | Detalhes do produto     | Renderizada no servidor sob demanda em acessos diretos    |
| `/pedidos`      | Lista de pedidos salvos | Pré-renderizada, com leitura dos pedidos no navegador     |
| `/pedidos/novo` | Cadastro de pedido      | Pré-renderizada                                           |
| `**`            | Página não encontrada   | Renderizada no servidor com HTTP `404` em acessos diretos |

- `loadChildren` carrega as configurações de rota das três áreas sob demanda. `loadComponent` carrega as telas correspondentes.
- O guard `idProdutoValidoGuard` valida o formato do ID de produto e redireciona IDs inválidos ao catálogo. Para um ID válido que a API não encontra, a tela exibe **Produto não encontrado**.
- Os cartões abrem suas áreas, o catálogo oferece acesso aos detalhes e o cabeçalho permite voltar à Visão geral.

### Cadastro, consulta de pedidos e estoque

- A partir de `/pedidos`, o link **Novo pedido** abre o formulário com as opções de clientes e produtos.
- Cada pedido tem um cliente. A seleção fica bloqueada enquanto houver itens e é liberada quando todos forem removidos.
- O formulário aceita quantidades inteiras positivas e soma as quantidades ao adicionar o mesmo produto. O botão **Remover** retira o item do resumo.
- O pedido guarda os nomes e os preços usados no cadastro. O total é calculado em centavos e atualizado ao adicionar ou remover itens.
- O estoque disponível é o saldo do catálogo após descontar as unidades dos pedidos salvos, com mínimo de zero. Produtos com saldo zero são omitidos do seletor. O formulário verifica o saldo ao adicionar itens e novamente ao salvar o pedido.
- Após gravar no `localStorage`, a aplicação volta à lista, atualiza o indicador de Pedidos e recalcula o estoque disponível. Cada pedido pode ser expandido para consultar seus itens.

### Interface e responsividade

- Angular Material integrado ao cabeçalho, aos cartões, aos campos e aos botões, com tema escuro e teal como cor principal.
- Faixa de apresentação compartilhada entre as telas, alinhada ao conteúdo e com tipografia e espaçamento adaptáveis à largura disponível.
- Navegação e cartões da Visão geral adaptados a telas estreitas. As listas e os campos do formulário passam para uma coluna abaixo de `40rem`.
- Estilo consistente para as ações do formulário, o retorno ao catálogo e o retorno à Visão geral pela página de erro.
- Formatação de valores em reais (`pt-BR`) no cadastro e na consulta de pedidos. Os cálculos continuam em centavos.

### Testes e qualidade

| Arquivo                    | Cenários cobertos na etapa 8                                                                                                                             |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `estoque-produtos.spec.ts` | Quatro testes unitários verificam o carregamento pendente, o saldo de um produto sem vendas, o desconto das unidades vendidas e o limite mínimo de zero. |
| `registro-pedidos.spec.ts` | Um teste de integração grava dois pedidos do mesmo produto no `localStorage` e verifica a redução do saldo após cada venda.                              |
| `novo-pedido.spec.ts`      | Dois testes de integração interagem com o formulário para verificar o resumo e o total do pedido e o bloqueio de quantidades acima do saldo.             |

### Evolução complementar — Tabelas e paginação

- Produtos e Clientes são exibidos em tabelas do Angular Material com consulta de até 10 registros por página. Os controles estão em português e permitem ir diretamente à primeira ou à última página.
- Ao mudar o termo de busca de produtos, a tabela volta à primeira página. O paginador usa o total dos resultados filtrados e o indicador da Visão geral mantém o total do catálogo.
- O cabeçalho de navegação permanece visível durante a rolagem.

## Uso de Inteligência Artificial

Usei o ChatGPT (Codex) como apoio para organizar componentes, entender recursos do Angular e analisar falhas nos testes.

Nas Etapas 3 a 5, revisei a organização por funcionalidade, substituí consultas externas por respostas simuladas nos testes de componentes e compartilhei a consulta inicial de Produtos para preservar o significado do indicador durante a busca.

Na Etapa 6, revisei a configuração inicial de rotas e apliquei o mesmo padrão de carregamento por área a Clientes, Produtos e Pedidos. Usei `RouterTestingHarness` para verificar a passagem do ID da rota ao serviço com dados simulados. No cadastro de pedidos, bloqueei a troca de cliente enquanto houver itens e permiti removê-los para corrigir a seleção.

Na revisão do estoque, centralizei o cálculo do saldo para que o catálogo, os detalhes e o cadastro apliquem a mesma regra. Atualizei o teste de detalhes para que o estoque simulado do catálogo e o saldo disponível tenham valores diferentes, verificando qual valor é exibido.

Na Etapa 7, usei a IA para explorar opções de tema.

Na evolução dos catálogos, usei a IA para avaliar opções de tabela e reutilizei o Angular Material. O primeiro build com a tradução global do paginador atingiu 678,61 kB no pacote inicial. Registrei a tradução nos componentes de catálogo, carregados sob demanda, e conferi a redução para 363,97 kB no build final, abaixo do limite de 500 kB.

Na Etapa 8, usei a IA para identificar lacunas na suíte e propor cenários de teste. Usei dados simulados nos testes do formulário para evitar dependência da DummyJSON e mantive os serviços reais no teste que verifica a persistência e o cálculo do estoque. Também conferi no navegador o fluxo completo de cadastro, consulta do pedido e atualização do saldo.

### Análise crítica das decisões

| Aspecto                           | Problema identificado                                                                                                                                                                                                                               | Decisão, justificativa e evidência                                                                                                                                                                                                                                               |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Performance                       | Consultar o catálogo inicial separadamente para a lista e para o indicador duplicaria a requisição. Derivar o indicador da lista filtrada faria o total variar durante a busca.                                                                     | Compartilhei a consulta inicial com `shareReplay` em `EstadoCatalogoProdutos`. O teste confirmou uma única execução da consulta simulada, e a validação no navegador mostrou que o indicador exibiu 194 produtos mesmo quando a busca retornou apenas um.                        |
| Segurança e integridade dos dados | Os dados no `localStorage` ficam sob controle do navegador. A validação no formulário ajuda a evitar erros de operação, e o saldo calculado depende da integridade dos pedidos armazenados localmente.                                              | Usei a persistência local para os pedidos de demonstração e mantive a verificação de saldo ao adicionar itens e ao salvar. Em uma aplicação com estoque compartilhado, o servidor precisaria validar as quantidades e atualizar o estoque na mesma transação que grava o pedido. |
| Arquitetura e manutenção          | Repetir o cálculo de estoque no catálogo, nos detalhes e no cadastro poderia fazer cada tela exibir ou aceitar um saldo diferente.                                                                                                                  | Centralizei o cálculo em `EstoqueProdutos`. Os testes unitários verificam as regras do saldo, e o teste de integração confirma que registrar pedidos reduz o saldo disponível.                                                                                                   |
| Qualidade dos testes              | Um teste de criação do componente verifica a inicialização. Erros no cálculo do total e no bloqueio de quantidades exigem testes que exercitem o formulário. Consultas à DummyJSON também tornariam esses testes dependentes de um serviço externo. | Usei dados simulados para interagir com o formulário e verificar o total, o alerta de estoque e o resumo. No teste de persistência, mantive os serviços reais para verificar o efeito de um pedido salvo sobre o saldo disponível.                                               |

## Validação

O `npm run build` gerou os bundles de navegador e servidor sem avisos, pré-renderizou cinco rotas estáticas e gerou bundles sob demanda, incluindo o de `NovoPedido`. O pacote inicial do navegador ficou em 363,97 kB. Os 24 testes passaram em 16 arquivos com `npm test -- --watch=false`.

| Cenário                            | Resultado                                                                                                                                                                                    |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Busca no catálogo                  | `mascara` exibiu um resultado, enquanto o indicador Produtos manteve o total de 194. Limpar o campo restaurou os primeiros 10 produtos.                                                      |
| Busca sem resultados               | `zzzzzz` exibiu **Nenhum produto encontrado**.                                                                                                                                               |
| Consulta compartilhada de Produtos | A consulta simulada foi executada uma vez para obter a resposta inicial e reutilizá-la no indicador.                                                                                         |
| Navegação pelos cartões            | Clientes, Produtos e Pedidos abriram suas respectivas páginas.                                                                                                                               |
| Lista de clientes                  | A tabela exibiu nome e e-mail e permitiu navegar pelo catálogo de demonstração.                                                                                                              |
| Paginação dos catálogos            | Produtos e Clientes exibiram páginas distintas, com controles em português e acesso à primeira e à última página.                                                                            |
| Detalhes de um produto             | Produtos diferentes abriram seus detalhes correspondentes. O teste automatizado confirmou a leitura do ID e a exibição do saldo disponível simulado.                                         |
| ID inválido                        | `/produtos/abc` redirecionou para `/produtos`.                                                                                                                                               |
| Produto inexistente                | `/produtos/999999` exibiu **Produto não encontrado**.                                                                                                                                        |
| Endereço desconhecido              | A página de erro foi exibida, e a requisição direta com `curl` retornou HTTP `404`. O botão de retorno abriu a Visão geral.                                                                  |
| Montagem do pedido                 | Adicionar o mesmo produto somou as quantidades. Adicionar e remover itens atualizou o total. O teste do formulário confirmou que duas unidades de R$ 15,00 resultaram em R$ 30,00 no resumo. |
| Pedidos para clientes diferentes   | A lista mostrou dois registros separados, com o cliente, o total e os itens de cada pedido.                                                                                                  |
| Persistência e indicador           | O pedido continuou na lista após recarregar a página, e a Visão geral mostrou a contagem atualizada.                                                                                         |
| Limite de estoque                  | A tentativa manual de adicionar 4 unidades com saldo de 3 foi bloqueada. No teste automatizado, a tentativa de adicionar 6 unidades com saldo de 5 exibiu um alerta e deixou o resumo vazio. |
| Produto sem estoque                | Após salvar um pedido com as últimas unidades, o produto saiu do seletor e a tela de detalhes mostrou **Estoque disponível: 0**.                                                             |
| Exibição monetária                 | Os valores dos pedidos foram apresentados em reais no cadastro e na consulta.                                                                                                                |
| Responsividade em 375 px           | A navegação permaneceu acessível. Cartões e campos se empilharam, e as telas verificadas ficaram sem cortes ou rolagem horizontal.                                                           |
| Faixa de apresentação              | O título e o subtítulo ficaram alinhados ao conteúdo em desktop e legíveis em 375 px.                                                                                                        |
| Fluxo completo de pedido           | Após cadastrar um pedido de uma unidade, o registro permaneceu na lista ao recarregar a página e o estoque disponível nos detalhes caiu de 4 para 3 unidades.                                |

## Limites atuais

A DummyJSON fornece dados de demonstração. As telas de Clientes e Produtos carregam até 10 registros por página e permitem navegar pelos resultados. Os seletores do formulário de novo pedido continuam usando os 10 primeiros registros de cada catálogo. Os pedidos e o saldo calculado ficam no navegador em que os pedidos foram criados, sem sincronização entre dispositivos. O estoque da DummyJSON permanece como referência. O guard de detalhes valida o formato do ID da rota.

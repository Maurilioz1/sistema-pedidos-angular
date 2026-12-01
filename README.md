# Sistema de Pedidos Angular

Aplicação de gestão de clientes, produtos e pedidos desenvolvida como projeto acadêmico da disciplina Aplicações Corporativas com Angular, no MBA em Engenharia de Front-End com IA do Infnet.

O projeto tem foco na separação de responsabilidades entre componentes e na organização da aplicação por áreas de negócio. A tela inicial apresenta uma visão geral com indicadores de clientes, produtos e pedidos, além de um catálogo de produtos com busca por nome.

## Etapas concluídas

- Etapa 1 — Configuração e Estrutura Inicial.
- Etapa 2 — Componentes e Interatividade.
- Etapa 3 — Arquitetura com Serviços e Módulos.
- Etapa 4 — Formulários e Integração com API.
- Etapa 5 — Estado e Reatividade.

## Tecnologias

- Angular e Angular CLI
- TypeScript
- CSS
- RxJS
- Node.js 26 e npm
- Vitest
- DummyJSON

## Como executar

Na raiz do projeto, instale as dependências:

```bash
npm ci
```

Inicie o servidor de desenvolvimento:

```bash
npm start
```

Abra `http://localhost:4200` no navegador. Para encerrar o servidor, pressione **Ctrl + C**.

## Outros comandos

| Comando | Finalidade |
| --- | --- |
| `npm run build` | Compilar a aplicação e gerar os arquivos de navegador e servidor em `dist`. |
| `npm test -- --watch=false` | Executar a suíte de testes uma vez e encerrar. |

## Organização

| Caminho | Responsabilidade |
| --- | --- |
| `src/main.ts` | Inicializar a aplicação com o componente raiz e sua configuração. |
| `src/app/app.config.ts` | Definir a configuração da aplicação. |
| `src/app/app.ts` e `src/app/app.html` | Compor a tela com o cabeçalho, a visão geral e o catálogo. |
| `src/app/layout/cabecalho/` | Apresentar o nome do sistema no cabeçalho. |
| `src/app/visao-geral/` | Compor os indicadores, apresentar seus estados e controlar a seleção dos cartões. |
| `src/app/visao-geral/visao-geral.module.ts` | Exportar a tela de visão geral para o componente raiz. |
| `src/app/visao-geral/components/cartao-total/` | Exibir o nome e o total de uma área, sinalizar o estado de seleção e emitir o evento de clique. |
| `src/app/visao-geral/services/areas-visao-geral.ts` | Definir quais áreas aparecem na visão geral. |
| `src/app/produtos/components/lista-produtos/` | Exibir o catálogo, validar o campo de busca e apresentar os estados da consulta. |
| `src/app/produtos/services/catalogo-produtos.ts` | Consultar e buscar produtos na DummyJSON com `HttpClient`. |
| `src/app/produtos/services/estado-catalogo-produtos.ts` | Compartilhar a consulta inicial do catálogo e derivar o total de produtos. |
| `src/app/clientes/services/catalogo-clientes.ts` | Consultar o total de usuários de demonstração da DummyJSON para o indicador de Clientes. |

## Recursos implementados

### Configuração e componentes iniciais

- Projeto criado com Angular CLI via `npx`.
- Inicialização com `bootstrapApplication` e componentes standalone.
- Cabeçalho e visão geral em componentes com responsabilidades próprias.

### Data binding e diretivas

- Interpolação para exibir o título a partir de um `signal` e os valores dos indicadores.
- Bloco `@for` para percorrer as áreas da visão geral e os produtos do catálogo.
- Property binding para passar o nome, a quantidade e o estado de seleção aos cartões.

### Componentes e interatividade

- Reuso do componente `CartaoTotal` para exibir indicadores com contagem disponível. O cartão recebe seus dados e o estado de seleção via `input()`.
- Evento `selecionado` declarado com `output()` e emitido ao clicar no botão do cartão. A `VisaoGeral` guarda a área selecionada em um `signal`.
- Bloco `@if` para exibir a mensagem com a área selecionada após o primeiro clique.
- Estilização dinâmica com CSS e `aria-pressed`, que também comunica o estado de seleção a tecnologias assistivas.

### Arquitetura com serviços e módulos

- Organização por funcionalidade, com as pastas `components/` e `services/` dentro de `visao-geral/`.
- Injeção do serviço `AreasVisaoGeral` com `inject()` e registro do provedor no escopo da `VisaoGeral`. O serviço define as áreas exibidas, e o componente controla a seleção.
- O `VisaoGeralModule` importa e exporta o componente standalone `VisaoGeral`. O `App` usa a tela por meio do módulo, enquanto `CartaoTotal` é uma dependência interna da tela.

### Formulários e integração com API

- Catálogo integrado à DummyJSON com `HttpClient`. A consulta inicial exibe os primeiros 10 produtos e seus estoques.
- Formulário reativo com validação de comprimento mínimo. Um campo vazio retorna à consulta inicial e um termo com apenas um caractere não dispara a busca.
- Fluxo com RxJS que aguarda 300 ms após a digitação, evita consultas consecutivas com o mesmo termo e cancela a inscrição na consulta anterior quando um novo termo chega.
- Uso de `AsyncPipe` para consumir o fluxo no template e exibir os estados de carregamento, erro e busca sem resultados.
- Tratamento de falhas dentro de cada consulta, permitindo uma nova tentativa ao alterar o termo.

### Estado e reatividade

- `EstadoCatalogoProdutos` usa `shareReplay` para compartilhar a consulta inicial sem filtro entre a lista de produtos e a visão geral.
- `totalProdutos$` deriva o total do catálogo a partir da resposta compartilhada. Os resultados filtrados ficam na lista, e o indicador de Produtos continua mostrando o total do catálogo inteiro.
- O indicador de Clientes usa o total de usuários de demonstração da DummyJSON.
- A visão geral distingue carregamento, total disponível e total indisponível. Pedidos permanece visível com **Total indisponível** enquanto não há uma fonte de dados para essa área.

## Uso de Inteligência Artificial

Usei o ChatGPT (Codex) como apoio para organizar componentes, entender recursos do Angular e analisar falhas nos testes.

Na Etapa 3, revisei com o Codex a proposta inicial de colocar o serviço na raiz de `visao-geral/`. Adotei subpastas por responsabilidade dentro da funcionalidade para acomodar o crescimento previsto no enunciado.

Na Etapa 4, substituí a consulta externa nos testes de `App` e `ListaProdutos` por uma resposta simulada para evitar dependência da rede.

Na Etapa 5, na revisão do código, renomeei `TotaisVisaoGeral` para `AreasVisaoGeral`, pois o serviço passou a definir somente as áreas exibidas.

## Validação

O build foi concluído com `npm run build`, com geração dos bundles de navegador e servidor e pré-renderização de uma rota. Os 11 testes passaram com `npm test -- --watch=false`.

| Cenário | Resultado |
| --- | --- |
| Carregamento da tela inicial | O cabeçalho e o título **Sistema de Pedidos** foram exibidos. |
| Exibição da visão geral | Clientes exibiu **208**, Produtos exibiu **194** e Pedidos apresentou **Total indisponível**. |
| Seleção dos cartões | Ao alternar entre os cartões disponíveis, o destaque e a mensagem acompanharam a área selecionada. |
| Carregamento inicial do catálogo | A tela exibiu 10 produtos e seus estoques. |
| Termo com um caractere | A mensagem de validação apareceu e desapareceu ao digitar o segundo caractere ou limpar o campo. |
| Busca por `mascara` | A lista exibiu um resultado, e o indicador de Produtos manteve o total de 194. Ao limpar o campo, os primeiros 10 produtos voltaram. |
| Busca por `zzzzzz` | A tela exibiu a mensagem **Nenhum produto encontrado**. |
| Compartilhamento da consulta inicial | O teste consumiu a resposta inicial e, após sua conclusão, leu o total de produtos. A consulta simulada foi executada uma única vez. |

## Limites atuais

A DummyJSON fornece dados de demonstração para Clientes e Produtos. A integração é de leitura, e o catálogo exibe até 10 produtos por consulta. Pedidos ainda não possui uma fonte de dados.
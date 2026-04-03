## Shopping Bag (Vue 3 + Vuex)

Aplicação simples de carrinho de compras desenvolvida com **Vue 3**, onde o usuário pode visualizar produtos, adicionar ao carrinho e gerenciar os itens, incluindo quantidade e remoção.

Os produtos são obtidos dinamicamente através da API pública DummyJSON.

---

## Funcionalidades

- Listagem de produtos vindos de API externa

- Adição de produtos ao carrinho

- Remoção de produtos do carrinho

- Controle de quantidade por item

- Cálculo automático do total da compra

- Persistência do carrinho com `localStorage`

- Atualização reativa da interface com Vuex

- Destaque visual para itens já adicionados ao carrinho

## Tecnologias utilizadas

- HTML5

- CSS3 (SCSS)

- JavaScript

- Vue.js 3

- Vuex (gerenciamento de estado)

- Vue Router

- Fetch API (consumo de API externa)

## Estrutura do projeto

/project

│── App.vue

│── views/

│ ├── HomePage.vue

│ └── ShoppingBasket.vue

│── store/

│ └── index.js

---

## Como executar o projeto

1. Clone o repositório:

git clone https://github.com/seu-usuario/seu-repo.git

2. Acesse a pasta do projeto:

`cd seu-repo`

3. Instale as dependências:

`npm install`

4. Execute o projeto:

`npm run dev`

5. Abra no navegador:

`http://localhost:5173`

---

## Aprendizados

Neste projeto, pratiquei:

- Diretivas do Vue como:

- `v-for`

- `v-if`

- `v-bind`

- `v-model`

- `@click`

- Uso de **Vuex** para gerenciamento de estado global

- Separação de responsabilidades com:
  - `state`

  - `mutations`

  - `actions`

- Consumo de API com `fetch`

- Manipulação de arrays (`push`, `filter`)

- Persistência de dados com `localStorage`

- Propriedades computadas (`computed`)

- Reatividade entre componentes

- Estruturação de um fluxo de carrinho (add -> remove -> total)

---

## Licença

Este projeto é apenas para fins de estudo através do curso de Vue JS 3 Completo com Composition API, Vuex & Vue Router via Udemy do Professor Ivan Lourenço Gomes.

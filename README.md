# Jogo da Velha — Tic Tac Toe React

Aplicação de jogo da velha local para duas pessoas, criada com React e Vite.

## Objetivo acadêmico

Praticar componentes, props, eventos, renderização condicional, gerenciamento de estado com `useState` e atualização imutável de arrays.

- **Disciplina:** Frontend Frameworks
- **Atividade:** AV2
- **Estudante:** [PREENCHER NOME COMPLETO]

## Tecnologias

React, JavaScript, JSX, Vite e CSS puro.

## Funcionalidades

- Tabuleiro 3×3 e partida para duas pessoas, com X iniciando.
- Alternância de jogadas, bloqueio de casas ocupadas e bloqueio após o fim.
- Detecção das oito linhas de vitória, destaque da linha vencedora e detecção de empate.
- Botão **Novo Jogo** para reiniciar em qualquer momento.
- Layout adaptável a computadores e celulares.

## Estrutura

```text
src/
├── components/
│   ├── Board/ (Board.jsx, Board.css, game.js)
│   └── Square/ (Square.jsx, Square.css)
├── App.jsx
├── App.css
└── main.jsx
tests/game.test.js
```

## Pré-requisitos

Node.js 20+ e npm.

## Instalação e execução

```bash
npm install
npm run dev
```

Abra o endereço local informado pelo Vite.

## Validação e compilação

```bash
npm run lint
npm test
npm run build
```

## Captura de tela

Não incluída: o navegador disponível neste ambiente não conseguiu acessar os servidores locais para capturar a interface.

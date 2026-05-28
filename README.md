# Fronthealthie — Rick & Morty Kanban

A frontend-only Kanban board with three columns (To Do, Doing, Done). Cards are
created via a form, each tied to a Rick & Morty character, and can be dragged
between columns or reordered within a column.

Built with React + TypeScript + Vite.

## Setup

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Project structure

```
src/
├── components/      # Board, Column, Card, AddCardForm
├── hooks/           # useBoard (state), useCharacters (fetch)
├── lib/             # rickAndMorty (GraphQL fetch wrapper)
├── types/           # Character, Card, BoardState, Mood
├── App.tsx
└── App.css
```

- `components/` — purely presentational. They take props, render UI, dispatch intents.
- `hooks/` — all stateful logic. `useBoard` owns the board reducer; `uI'm asseCharacters` owns the fetch lifecycle.
- `lib/` — the API boundary. The fetch knows nothing about React.
- `types/` — shared domain types (and a couple of related constants).

## Features

- GraphQL fetch from `https://rickandmortyapi.com/graphql` populates the
  character dropdown.
- Form requires a title, a character, and a mood emoji. A "🎲 Surprise me"
  button randomizes the character and mood.
- Drag cards between columns and reorder within a column.
- Confetti fires when a card enters Done.
- Columns fill the viewport height and scroll internally when overflowed.
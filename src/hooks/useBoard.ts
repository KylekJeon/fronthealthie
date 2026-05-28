// src/hooks/useBoard.ts
import { useReducer } from "react";
import type { BoardState, Card, Character, ColumnId, Mood } from "../types";

type Action =
  | { type: "ADD_CARD"; title: string; character: Character; mood: Mood }
  | { type: "MOVE_CARD"; cardId: string; toColumn: ColumnId; toIndex: number }
  | { type: "REORDER_CARD"; column: ColumnId; fromIndex: number; toIndex: number };

const initialState: BoardState = {
  cards: {},
  columns: { todo: [], doing: [], done: [] },
};

function findColumnOf(state: BoardState, cardId: string): ColumnId | undefined {
  return (Object.keys(state.columns) as ColumnId[]).find((col) =>
    state.columns[col].includes(cardId)
  );
}

function boardReducer(state: BoardState, action: Action): BoardState {
  switch (action.type) {
    case "ADD_CARD": {
      const id = crypto.randomUUID();
      const card: Card = {
        id,
        title: action.title,
        character: action.character,
        mood: action.mood,
      };
      return {
        cards: { ...state.cards, [id]: card },
        columns: { ...state.columns, todo: [...state.columns.todo, id] },
      };
    }

    case "MOVE_CARD": {
      const from = findColumnOf(state, action.cardId);
      if (!from) return state;

      const source = state.columns[from].filter((id) => id !== action.cardId);
      const destBase =
        from === action.toColumn ? source : [...state.columns[action.toColumn]];
      const dest = [...destBase];
      dest.splice(action.toIndex, 0, action.cardId);

      return {
        ...state,
        columns: {
          ...state.columns,
          [from]: source,
          [action.toColumn]: dest,
        },
      };
    }

    case "REORDER_CARD": {
      const ids = [...state.columns[action.column]];
      const [moved] = ids.splice(action.fromIndex, 1);
      ids.splice(action.toIndex, 0, moved);
      return {
        ...state,
        columns: { ...state.columns, [action.column]: ids },
      };
    }

    default:
      return state;
  }
}

export function useBoard() {
  const [board, dispatch] = useReducer(boardReducer, initialState);

  const addCard = (title: string, character: Character, mood: Mood) =>
    dispatch({ type: "ADD_CARD", title, character, mood });

  const moveCard = (cardId: string, toColumn: ColumnId, toIndex: number) =>
    dispatch({ type: "MOVE_CARD", cardId, toColumn, toIndex });

  const reorderCard = (column: ColumnId, fromIndex: number, toIndex: number) =>
    dispatch({ type: "REORDER_CARD", column, fromIndex, toIndex });

  return { board, addCard, moveCard, reorderCard };
}
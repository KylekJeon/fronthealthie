// src/App.tsx
import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import { AddCardForm } from "./components/AddCardForm";
import { Board } from "./components/Board";
import { useBoard } from "./hooks/useBoard";
import "./App.css";

export default function App() {
  const { board, addCard, moveCard, reorderCard } = useBoard();

  // Fire confetti when a card ARRIVES in Done (count increases).
  // Kept here as a side effect rather than in the reducer, which stays pure.
  const prevDoneCount = useRef(board.columns.done.length);
  useEffect(() => {
    const doneCount = board.columns.done.length;
    if (doneCount > prevDoneCount.current) {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.7 },
      });
    }
    prevDoneCount.current = doneCount;
  }, [board.columns.done.length]);

  return (
    <main className="app">
      <h1 className="app__title">Rick &amp; Morty Kanban</h1>
      <AddCardForm onAdd={addCard} />
      <Board board={board} moveCard={moveCard} reorderCard={reorderCard} />
    </main>
  );
}

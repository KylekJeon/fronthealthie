// src/components/Column.tsx
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Card } from "./Card";
import type { Card as CardType, ColumnId } from "../types";

type ColumnProps = {
  id: ColumnId;
  title: string;
  cards: CardType[];
};

export function Column({ id, title, cards }: ColumnProps) {
  // The droppable ref is attached to the OUTER column element so the entire
  // column area — header included — counts as a drop target. Otherwise the
  // top of the column registers as "not over a droppable" and the highlight
  // flickers.
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <section
      ref={setNodeRef}
      className={`column ${isOver ? "column--over" : ""}`}
    >
      <header className="column__header">
        <h2 className="column__title">{title}</h2>
        <span className="column__count">{cards.length}</span>
      </header>

      <SortableContext
        items={cards.map((c) => c.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="column__cards">
          {cards.length === 0 ? (
            <p className="column__empty">Drop cards here</p>
          ) : (
            cards.map((card) => <Card key={card.id} card={card} />)
          )}
        </div>
      </SortableContext>
    </section>
  );
}

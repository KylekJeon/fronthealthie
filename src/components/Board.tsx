// src/components/Board.tsx
import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  pointerWithin,
  rectIntersection,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { Column } from "./Column";
import { Card } from "./Card";
import { COLUMNS } from "../types";
import type { BoardState, ColumnId } from "../types";

type BoardProps = {
  board: BoardState;
  moveCard: (cardId: string, toColumn: ColumnId, toIndex: number) => void;
  reorderCard: (column: ColumnId, fromIndex: number, toIndex: number) => void;
};

const COLUMN_IDS = COLUMNS.map((c) => c.id);

function resolveColumn(board: BoardState, id: string): ColumnId | undefined {
  if (COLUMN_IDS.includes(id as ColumnId)) return id as ColumnId;
  return COLUMN_IDS.find((col) => board.columns[col].includes(id));
}

export function Board({ board, moveCard, reorderCard }: BoardProps) {
  // The card currently being dragged (null when not dragging). Used to render
  // a floating clone in the DragOverlay.
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragStart(event: DragStartEvent) {
    setActiveId(String(event.active.id));
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveId(null);

    const { active, over } = event;
    if (!over) return;

    const activeCardId = String(active.id);
    const overId = String(over.id);

    const fromColumn = resolveColumn(board, activeCardId);
    const toColumn = resolveColumn(board, overId);
    if (!fromColumn || !toColumn) return;

    const fromIndex = board.columns[fromColumn].indexOf(activeCardId);

    const overIsColumn = COLUMN_IDS.includes(overId as ColumnId);
    const toIndex = overIsColumn
      ? board.columns[toColumn].length
      : board.columns[toColumn].indexOf(overId);

    if (fromColumn === toColumn) {
      if (fromIndex !== toIndex && toIndex !== -1) {
        reorderCard(fromColumn, fromIndex, toIndex);
      }
    } else {
      moveCard(
        activeCardId,
        toColumn,
        toIndex === -1 ? board.columns[toColumn].length : toIndex
      );
    }
  }

  // The full card object for the overlay clone.
  const activeCard = activeId ? board.cards[activeId] : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={pointerWithin}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveId(null)}
    >
      <div className="board">
        {COLUMNS.map(({ id, title }) => {
          const cards = board.columns[id].map((cardId) => board.cards[cardId]);
          return <Column key={id} id={id} title={title} cards={cards} />;
        })}
      </div>

      {/* Floating clone that follows the cursor while dragging. */}
      <DragOverlay>
        {activeCard ? <Card card={activeCard} overlay /> : null}
      </DragOverlay>
    </DndContext>
  );
}

// src/components/Card.tsx
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Card as CardType } from "../types";

type CardProps = {
  card: CardType;
  overlay?: boolean;
};

export function Card({ card, overlay = false }: CardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: card.id, disabled: overlay });

  const style: React.CSSProperties = overlay
    ? { cursor: "grabbing" }
    : {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0 : 1,
      };

  const dragProps = overlay ? {} : { ...attributes, ...listeners };

  return (
    <div
      ref={overlay ? undefined : setNodeRef}
      style={style}
      className={`card ${overlay ? "card--overlay" : ""}`}
      {...dragProps}
    >
      <img
        className="card__avatar"
        src={card.character.image}
        alt={card.character.name}
      />
      <div className="card__body">
        <p className="card__title">
          <span className="card__mood" aria-hidden="true">{card.mood}</span>
          {card.title}
        </p>
        <p className="card__character">
          {card.character.name} · {card.character.species}
        </p>
      </div>
    </div>
  );
}

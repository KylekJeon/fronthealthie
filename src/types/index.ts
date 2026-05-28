export type Character = {
  id: string;
  name: string;
  image: string;
  species: string;
};

export type ColumnId = "todo" | "doing" | "done";

// A card's `id` is its own identity (generated client-side), distinct from
// `character.id` — the same character can be assigned to multiple cards.
export type Card = {
  id: string;
  title: string;
  character: Character;
  mood: Mood;
};

// Board state is normalized:
//  - `cards` looks up every card by id
//  - `columns` holds, per column, the ORDERED list of card ids
// The ordered id arrays ARE the within-column order, which maps cleanly
// onto @dnd-kit/sortable.
export type BoardState = {
  cards: Record<string, Card>;
  columns: Record<ColumnId, string[]>;
};

// Static column metadata for rendering in a fixed order with display titles.
export type ColumnMeta = {
  id: ColumnId;
  title: string;
};

export const COLUMNS: ColumnMeta[] = [
  { id: "todo", title: "To Do" },
  { id: "doing", title: "Doing" },
  { id: "done", title: "Done" },
];

export const MOODS = [
  { emoji: "🔥", label: "urgent" },
  { emoji: "🧪", label: "experimental" },
  { emoji: "🌀", label: "chaotic" },
  { emoji: "🛸", label: "wild idea" },
  { emoji: "🧠", label: "thinking" },
  { emoji: "⚡", label: "quick win" },
  { emoji: "🧀", label: "weird" },
  { emoji: "🥒", label: "pickled" },
] as const;

export type Mood = (typeof MOODS)[number]["emoji"];
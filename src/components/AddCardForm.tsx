// src/components/AddCardForm.tsx
import { useState } from "react";
import { useCharacters } from "../hooks/useCharacters";
import { MOODS } from "../types";
import type { Character, Mood } from "../types";

type AddCardFormProps = {
  onAdd: (title: string, character: Character, mood: Mood) => void;
};

// Pick a random item from a non-empty array.
function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function AddCardForm({ onAdd }: AddCardFormProps) {
  const { characters, loading, error } = useCharacters();
  const [title, setTitle] = useState("");
  const [characterId, setCharacterId] = useState("");
  const [mood, setMood] = useState<Mood | "">("");

  const selectedCharacter = characters.find((c) => c.id === characterId);
  const canSubmit =
    title.trim().length > 0 && selectedCharacter !== undefined && mood !== "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || !selectedCharacter || mood === "") return;
    onAdd(title.trim(), selectedCharacter, mood);
    setTitle("");
    setCharacterId("");
    setMood("");
  };

  const handleRandomize = () => {
    if (characters.length === 0) return;
    setCharacterId(pickRandom(characters).id);
    setMood(pickRandom(MOODS).emoji);
  };

  return (
    <form className="add-card-form" onSubmit={handleSubmit}>
      <div className="add-card-form__row">
        <input
          type="text"
          placeholder="What needs doing?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-label="Card title"
        />

        <select
          value={characterId}
          onChange={(e) => setCharacterId(e.target.value)}
          aria-label="Assign a character"
          disabled={loading || error !== null}
        >
          <option value="" disabled>
            {loading
              ? "Loading characters…"
              : error
              ? "Couldn't load characters"
              : "Assign a character…"}
          </option>
          {characters.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.species})
            </option>
          ))}
        </select>

        <button
          type="button"
          className="add-card-form__randomize"
          onClick={handleRandomize}
          disabled={loading || error !== null || characters.length === 0}
          title="Pick a random character and mood"
        >
          🎲 Surprise me
        </button>
      </div>

      <div className="add-card-form__moods" role="radiogroup" aria-label="Mood">
        {MOODS.map((m) => (
          <button
            key={m.emoji}
            type="button"
            role="radio"
            aria-checked={mood === m.emoji}
            className={`add-card-form__mood ${mood === m.emoji ? "is-selected" : ""}`}
            onClick={() => setMood(m.emoji)}
            title={m.label}
          >
            <span aria-hidden="true">{m.emoji}</span>
            <span className="add-card-form__mood-label">{m.label}</span>
          </button>
        ))}
      </div>

      <div className="add-card-form__row">
        <button type="submit" disabled={!canSubmit}>
          Add card
        </button>
        {error && <p className="add-card-form__error">{error}</p>}
      </div>
    </form>
  );
}

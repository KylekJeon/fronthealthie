// src/hooks/useCharacters.ts
import { useEffect, useState } from "react";
import { fetchCharacters } from "../lib/rickAndMorty";
import type { Character } from "../types";

type UseCharactersResult = {
  characters: Character[];
  loading: boolean;
  error: string | null;
};

/**
 * Fetches the Rick and Morty characters once on mount and exposes
 * loading / error / data state for the form to consume.
 *
 * The actual request lives in lib/rickAndMorty — this hook only owns the
 * React-side state around it.
 */
export function useCharacters(): UseCharactersResult {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Guard against setting state after unmount (e.g. React 18 StrictMode
    // double-invoke in dev, or the component unmounting mid-request).
    let active = true;

    fetchCharacters()
      .then((data) => {
        if (active) setCharacters(data);
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to load characters");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { characters, loading, error };
}
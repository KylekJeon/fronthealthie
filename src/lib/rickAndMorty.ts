import type { Character } from "../types";

const ENDPOINT = "https://rickandmortyapi.com/graphql";

const CHARACTERS_QUERY = `
  query GetCharacters {
    characters {
      results {
        id
        name
        image
        species
      }
    }
  }
`;

type CharactersResponse = {
  data?: {
    characters: {
      results: Character[];
    };
  };
  errors?: { message: string }[];
};

/**
 * Fetch the first page of Rick and Morty characters.
 * Throws on network failure or GraphQL errors so callers (the hook) can
 * surface a clean error state.
 */
export async function fetchCharacters(): Promise<Character[]> {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: CHARACTERS_QUERY }),
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  }

  const json: CharactersResponse = await response.json();

  // GraphQL can return HTTP 200 with an `errors` array, so check explicitly.
  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join("; "));
  }

  const results = json.data?.characters.results;
  if (!results) {
    throw new Error("No characters returned");
  }

  return results;
}
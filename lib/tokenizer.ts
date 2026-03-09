import { getEncoding } from "js-tiktoken";

export type Token = {
  id: number;
  value: string;
};

export function tokenizeText(text: string): Token[] {
  if (!text || text.trim() === "") return [];

  const encoder = getEncoding("cl100k_base");

  const ids = encoder.encode(text);

  return ids.map((id) => ({
    id,
    value: encoder.decode([id]),
  }));
}
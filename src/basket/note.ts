import type { Basket } from "./basket.ts";

export const MAX_NOTE_LENGTH = 140;

export type NoteError = "NOT_IN_BASKET" | "NOTE_TOO_LONG";

export type NoteResult =
  | { readonly ok: true; readonly basket: Basket }
  | { readonly ok: false; readonly error: NoteError };

export function setNote(
  basket: Basket,
  productId: string,
  note: string,
): NoteResult {
  if (!basket.some((line) => line.productId === productId)) {
    return { ok: false, error: "NOT_IN_BASKET" };
  }

  const trimmed = note.trim();
  if (trimmed.length > MAX_NOTE_LENGTH) {
    return { ok: false, error: "NOTE_TOO_LONG" };
  }

  const updated = basket.map((line) => {
    if (line.productId !== productId) return line;
    const { note: _removed, ...rest } = line;
    return trimmed ? { ...rest, note: trimmed } : rest;
  });

  return { ok: true, basket: updated };
}

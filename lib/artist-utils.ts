/** Quita marcas diacríticas para comparar iniciales (Á → A). */
export function stripDiacritics(input: string): string {
  return input.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/** Primera letra del apellido en A–Z o `#` si no es letra latina. */
export function lastNameIndexLetter(lastName: string): string {
  const base = stripDiacritics(lastName.trim());
  if (!base) return "#";
  const c = base[0]?.toUpperCase() ?? "#";
  return /[A-Z]/.test(c) ? c : "#";
}

export const ALPHABET_LETTERS = Array.from({ length: 26 }, (_, i) =>
  String.fromCharCode(65 + i),
) as readonly string[];

/** Coincidencia parcial (substring) en nombre, apellido o nombre completo; ignora mayúsculas y acentos. */
export function matchesArtistSearch(
  firstName: string,
  lastName: string,
  rawQuery: string,
): boolean {
  const q = stripDiacritics(rawQuery.trim().toLowerCase());
  if (!q) return true;
  const first = stripDiacritics(firstName.trim().toLowerCase());
  const last = stripDiacritics(lastName.trim().toLowerCase());
  const full = `${first} ${last}`;
  return full.includes(q) || first.includes(q) || last.includes(q);
}

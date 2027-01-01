import { characters } from "./characters";

export const collections = [
  { id: "persona", label: "代理", english: "PERSONA", color: "#79513d" },
  { id: "oc", label: "OC", english: "ORIGINAL CHARACTERS", color: "#67503d" },
  { id: "uchiyoso", label: "うちよそ", english: "UCHIYOSO", color: "#74483c" },
  { id: "oni", label: "鬼シリーズ", english: "ONI SERIES", color: "#833d32" },
  { id: "serval-gals", label: "サーバルギャルズ", english: "SERVAL GAL GIRLS", color: "#956d3e" },
  { id: "pet-tail", label: "ペットテイル兄弟", english: "FAT-TAILED GECKO BROTHERS", color: "#8a7557" },
] as const;

export type CollectionId = typeof collections[number]["id"];

type CharacterCollectionFields = {
  id: string;
  category?: string;
  collection?: string;
};

export function getCollectionId(character: CharacterCollectionFields): CollectionId {
  const explicit = collections.find((collection) => collection.id === character.collection);
  if (explicit) return explicit.id;
  if (character.category === "代理") return "persona";
  return "oc";
}

export function getCollectionCharacters(id: CollectionId) {
  return characters.filter((character) => getCollectionId(character) === id);
}

export function collectionHref(id: CollectionId) {
  return `/archive/${id}/`;
}

export function collectionStorageKey(id: CollectionId) {
  return `popo:archive:last-character:${id}`;
}

import type { Exhibit, CreateExhibit } from "../schemas/exhibit.js";

const exhibits: Exhibit[] = [];

export function resetExhibits(): void {
  exhibits.length = 0;
}

export function getExhibits(): Exhibit[] {
  return exhibits;
}

export function createExhibit(data: CreateExhibit): Exhibit {
  const exhibit: Exhibit = {
    id: crypto.randomUUID(),
    ...data,
  };

  exhibits.push(exhibit);

  return exhibit;
}
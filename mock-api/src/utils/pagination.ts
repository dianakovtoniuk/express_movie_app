import { config } from '../config';

// ?page=2 -> 2. Anything missing or invalid falls back to page 1.
export function parsePage(value: unknown): number {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 ? page : 1;
}

export function paginate<T>(items: T[], page: number): T[] {
  const start = (page - 1) * config.pageSize;
  return items.slice(start, start + config.pageSize);
}

import { ScenarioId } from '../types';

export type CustomItemKind = 'g' | 'r' | 'p'; // gate, horizontal dive/climb ring, landing pad

export interface CustomCourseItem {
  k: CustomItemKind;
  x: number;
  y: number;
  z: number;
  ry: number;
}

export function encodeCustomCourse(items: CustomCourseItem[]): string {
  const compact = items.map((it) => [
    it.k,
    Math.round(it.x * 10) / 10,
    Math.round(it.y * 10) / 10,
    Math.round(it.z * 10) / 10,
    Math.round(it.ry * 100) / 100,
  ]);
  const json = JSON.stringify(compact);
  return btoa(json).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeCustomCourse(encoded: string): CustomCourseItem[] {
  try {
    const padded = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const json = atob(padded);
    const parsed = JSON.parse(json) as unknown[];
    if (!Array.isArray(parsed)) return [];
    const out: CustomCourseItem[] = [];
    for (const row of parsed) {
      if (!Array.isArray(row) || row.length < 5) continue;
      const k = row[0];
      if (k !== 'g' && k !== 'r' && k !== 'p') continue;
      const x = Number(row[1]);
      const y = Number(row[2]);
      const z = Number(row[3]);
      const ry = Number(row[4]);
      if ([x, y, z, ry].every((n) => Number.isFinite(n))) {
        out.push({ k, x, y, z, ry });
      }
    }
    return out;
  } catch {
    return [];
  }
}

export function buildShareableCourseUrl(scenario: ScenarioId, items: CustomCourseItem[]): string {
  const url = new URL(window.location.href);
  url.search = '';
  url.searchParams.set('scenario', scenario);
  if (items.length > 0) {
    url.searchParams.set('custom', encodeCustomCourse(items));
  }
  return url.toString();
}

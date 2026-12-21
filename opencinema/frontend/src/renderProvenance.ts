/** Local snapshot comparison only; canonical digests come from the backend. */
export function projectSnapshot(project: unknown): string {
  function ordered(value: unknown): unknown {
    if (Array.isArray(value)) return value.map(ordered);
    if (value && typeof value === 'object') {
      return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
        .map(([k, v]) => [k, ordered(v)]));
    }
    return value;
  }
  return JSON.stringify(ordered(project));
}

export interface RenderReceipt {
  projectId: string;
  snapshot: string;
  digest?: string;
  kind: 'native' | 'browser';
  serverMatch: 'matched' | 'changed' | 'unchecked';
}

export function renderStatus(receipt: RenderReceipt, projectId: string | undefined, snapshot: string) {
  if (receipt.projectId !== projectId) return null;
  if (receipt.snapshot !== snapshot || receipt.serverMatch === 'changed') {
    return { previous: true, label: 'Previous render — project edited since export' };
  }
  if (!receipt.digest || receipt.serverMatch !== 'matched') {
    return { previous: false, label: 'Render revision unverified' };
  }
  return { previous: false, label: receipt.kind === 'native'
    ? 'Matches open project — checked at export'
    : 'Browser capture — declared project only' };
}

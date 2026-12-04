export type VersionedRecord = { version: number };

function getStorage(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

function preserveCorruptValue(key: string, raw: string): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(`satpilot-recovery:${key}:${Date.now()}`, raw.slice(0, 500_000));
  } catch {
    // Recovery is best-effort; the original value is never overwritten here.
  }
}

export function readVersioned<T extends VersionedRecord>(key: string, fallback: T, validate?: (value: unknown) => value is T): T {
  const storage = getStorage();
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !('version' in parsed)) {
      preserveCorruptValue(key, raw);
      return fallback;
    }
    const record = parsed as Partial<T>;
    if (record.version !== fallback.version) {
      preserveCorruptValue(key, raw);
      return fallback;
    }
    const merged = { ...fallback, ...record } as T;
    if (validate && !validate(merged)) {
      preserveCorruptValue(key, raw);
      return fallback;
    }
    return merged;
  } catch {
    const raw = (() => { try { return storage.getItem(key); } catch { return null; } })();
    if (raw) preserveCorruptValue(key, raw);
    return fallback;
  }
}

export function writeVersioned<T extends VersionedRecord>(key: string, value: T): boolean {
  const storage = getStorage();
  if (!storage) return false;
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}


export function removeStoredValue(key: string): boolean {
  const storage = getStorage();
  if (!storage) return false;
  try { storage.removeItem(key); return true; }
  catch { return false; }
}

export function downloadJSON(filename: string, value: unknown): void {
  if (typeof document === 'undefined' || typeof URL === 'undefined') return;
  const blob = new Blob([JSON.stringify(value, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
}

export async function parseProgressFile<T>(
  file: File,
  validate: (value: unknown) => value is T,
): Promise<T> {
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('This progress file is too large. Select a file smaller than 10 MB.');
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(await file.text());
  } catch {
    throw new Error('The selected file is not valid JSON.');
  }
  if (!validate(parsed)) throw new Error('The selected file is not a valid SATPilot progress export.');
  return parsed;
}

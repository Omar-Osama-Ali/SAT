import { afterEach, describe, expect, it, vi } from 'vitest';
import { parseProgressFile, readVersioned, removeStoredValue, writeVersioned } from '../lib/storage';

afterEach(() => vi.unstubAllGlobals());

function makeStorage() {
  const values = new Map<string, string>();
  return {
    values,
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, String(value)); },
    removeItem: (key: string) => { values.delete(key); },
  };
}

describe('local versioned storage', () => {
  it('reads fallbacks, writes, reads back, and removes a value', () => {
    const localStorage = makeStorage();
    vi.stubGlobal('window', { localStorage });
    const fallback = { version: 2, value: 'fallback' };
    expect(readVersioned('missing', fallback)).toEqual(fallback);
    expect(writeVersioned('progress', { version: 2, value: 'saved' })).toBe(true);
    expect(readVersioned('progress', fallback)).toEqual({ version: 2, value: 'saved' });
    expect(removeStoredValue('progress')).toBe(true);
    expect(localStorage.getItem('progress')).toBeNull();
  });

  it('preserves corrupted JSON under a recovery key before falling back', () => {
    const localStorage = makeStorage();
    localStorage.setItem('progress', '{broken json');
    vi.stubGlobal('window', { localStorage });
    expect(readVersioned('progress', { version: 2, value: 'safe' })).toEqual({ version: 2, value: 'safe' });
    expect([...localStorage.values.keys()].some(key => key.startsWith('satpilot-recovery:progress:'))).toBe(true);
  });

  it('rejects incompatible versions and schema-invalid records', () => {
    const localStorage = makeStorage();
    localStorage.setItem('old', JSON.stringify({ version: 1, value: 'old' }));
    localStorage.setItem('bad', JSON.stringify({ version: 2, value: 42 }));
    vi.stubGlobal('window', { localStorage });
    const fallback = { version: 2, value: 'safe' };
    expect(readVersioned('old', fallback)).toEqual(fallback);
    expect(readVersioned('bad', fallback, (value): value is typeof fallback => !!value && typeof value === 'object' && 'version' in value && (value as {version:number}).version === 2 && 'value' in value && typeof (value as {value:unknown}).value === 'string')).toEqual(fallback);
  });

  it('handles unavailable storage without throwing', () => {
    vi.stubGlobal('window', undefined);
    expect(writeVersioned('progress', { version: 1 })).toBe(false);
    expect(removeStoredValue('progress')).toBe(false);
    expect(readVersioned('progress', { version: 1 })).toEqual({ version: 1 });
  });
});

describe('progress import validation', () => {
  it('accepts valid JSON and rejects invalid JSON or oversized files', async () => {
    const valid = new File(['{"version":2}'], 'progress.json', { type: 'application/json' });
    await expect(parseProgressFile(valid, (value): value is { version: number } => !!value && typeof value === 'object' && 'version' in value && (value as {version:unknown}).version === 2)).resolves.toEqual({ version: 2 });

    const invalid = new File(['not json'], 'broken.json');
    await expect(parseProgressFile(invalid, (_value): _value is object => true)).rejects.toThrow('not valid JSON');

    const oversized = new File([new Uint8Array(10 * 1024 * 1024 + 1)], 'large.json');
    await expect(parseProgressFile(oversized, (_value): _value is object => true)).rejects.toThrow('too large');
  });
});

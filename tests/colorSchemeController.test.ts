import { describe, expect, it } from 'vitest';
import {
  computeNextSchemeOverride,
  parseStoredScheme,
  resolveRenderedScheme,
  syncMetaFromStorage,
  toggleColorSchemeOverride,
} from '../src/lib/colorSchemeController';
import {
  InMemorySchemeStorage,
  RecordingMetaScheme,
  StubSystemScheme,
} from './fakes/ColorSchemeFakes';

describe('colorSchemeController', () => {
  it('parses only explicit light or dark stored tokens', () => {
    expect(parseStoredScheme('light')).toBe('light');
    expect(parseStoredScheme('dark')).toBe('dark');
    expect(parseStoredScheme('light dark')).toBeNull();
    expect(parseStoredScheme('')).toBeNull();
    expect(parseStoredScheme(null)).toBeNull();
  });

  it('resolves rendered scheme from override before system preference', () => {
    expect(resolveRenderedScheme(null, false)).toBe('light');
    expect(resolveRenderedScheme(null, true)).toBe('dark');
    expect(resolveRenderedScheme('dark', false)).toBe('dark');
    expect(resolveRenderedScheme('light', true)).toBe('light');
  });

  it('stores opposite of rendered scheme and clears when reverting to OS default', () => {
    expect(computeNextSchemeOverride(null, false)).toBe('dark');
    expect(computeNextSchemeOverride('dark', false)).toBeNull();
    expect(computeNextSchemeOverride(null, true)).toBe('light');
    expect(computeNextSchemeOverride('light', true)).toBeNull();
  });

  it('preserves a pinned scheme across OS day/night transitions and unpins on next toggle', () => {
    const storage = new InMemorySchemeStorage();
    const system = new StubSystemScheme(false);
    const meta = new RecordingMetaScheme();
    const ports = { storage, system, meta };

    expect(toggleColorSchemeOverride(ports)).toBe('dark');
    expect(storage.readScheme()).toBe('dark');
    expect(meta.current).toBe('dark');

    // OS switches to dark and back to light; stored override stays pinned.
    system.setPrefersDark(true);
    expect(syncMetaFromStorage(ports)).toBe('dark');
    system.setPrefersDark(false);
    expect(syncMetaFromStorage(ports)).toBe('dark');

    // User toggles back to light, matching OS: override is removed.
    expect(toggleColorSchemeOverride(ports)).toBe('light dark');
    expect(storage.readScheme()).toBeNull();
    expect(meta.current).toBe('light dark');
  });

  it('syncs meta content to light dark when storage holds invalid values', () => {
    const storage = new InMemorySchemeStorage('unexpected');
    const system = new StubSystemScheme(false);
    const meta = new RecordingMetaScheme();

    expect(syncMetaFromStorage({ storage, system, meta })).toBe('light dark');
    expect(meta.current).toBe('light dark');
  });
});

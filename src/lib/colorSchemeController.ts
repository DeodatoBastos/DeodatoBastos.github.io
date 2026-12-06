export type ExplicitColorScheme = 'light' | 'dark';
export type MetaColorScheme = ExplicitColorScheme | 'light dark';

export interface SchemeStoragePort {
  readScheme(): string | null;
  writeScheme(scheme: ExplicitColorScheme): void;
  clearScheme(): void;
}

export interface SystemSchemePort {
  prefersDark(): boolean;
}

export interface MetaSchemePort {
  applyMetaContent(content: MetaColorScheme): void;
}

export interface ColorSchemePorts {
  readonly storage: SchemeStoragePort;
  readonly system: SystemSchemePort;
  readonly meta: MetaSchemePort;
}

const VALID_SCHEMES: ReadonlySet<string> = new Set<ExplicitColorScheme>([
  'light',
  'dark',
]);

/**
 * Validates a persisted color-scheme token from browser storage.
 *
 * @example
 * parseStoredScheme('dark'); // => 'dark'
 * parseStoredScheme('auto'); // => null
 */
export function parseStoredScheme(rawValue: string | null): ExplicitColorScheme | null {
  if (rawValue === null || !VALID_SCHEMES.has(rawValue)) {
    return null;
  }
  return rawValue as ExplicitColorScheme;
}

/**
 * Resolves the currently rendered scheme given an optional override and OS preference.
 *
 * @example
 * resolveRenderedScheme(null, true); // => 'dark'
 */
export function resolveRenderedScheme(
  override: ExplicitColorScheme | null,
  systemPrefersDark: boolean
): ExplicitColorScheme {
  if (override !== null) {
    return override;
  }
  return systemPrefersDark ? 'dark' : 'light';
}

/**
 * Computes the next persisted override following two-state toggle semantics:
 * select the opposite of what is currently rendered, and clear storage when
 * that target matches the current system preference so OS tracking resumes.
 *
 * @example
 * computeNextSchemeOverride(null, false); // => 'dark'
 * computeNextSchemeOverride('dark', false); // => null
 */
export function computeNextSchemeOverride(
  currentOverride: ExplicitColorScheme | null,
  systemPrefersDark: boolean
): ExplicitColorScheme | null {
  const rendered = resolveRenderedScheme(currentOverride, systemPrefersDark);
  const target: ExplicitColorScheme = rendered === 'dark' ? 'light' : 'dark';
  const systemScheme: ExplicitColorScheme = systemPrefersDark ? 'dark' : 'light';
  return target === systemScheme ? null : target;
}

/**
 * Synchronizes the document color-scheme meta element with stored preference.
 *
 * @example
 * syncMetaFromStorage(ports); // returns 'light dark' | 'light' | 'dark'
 */
export function syncMetaFromStorage(ports: ColorSchemePorts): MetaColorScheme {
  const stored = parseStoredScheme(ports.storage.readScheme());
  const nextMeta: MetaColorScheme = stored ?? 'light dark';
  ports.meta.applyMetaContent(nextMeta);
  return nextMeta;
}

/**
 * Toggles the active color scheme override, persists or clears storage,
 * and updates the document meta element in one atomic transition.
 *
 * @example
 * toggleColorSchemeOverride(ports); // returns 'dark'
 */
export function toggleColorSchemeOverride(ports: ColorSchemePorts): MetaColorScheme {
  const current = parseStoredScheme(ports.storage.readScheme());
  const nextOverride = computeNextSchemeOverride(current, ports.system.prefersDark());
  if (nextOverride === null) {
    ports.storage.clearScheme();
    ports.meta.applyMetaContent('light dark');
    return 'light dark';
  }
  ports.storage.writeScheme(nextOverride);
  ports.meta.applyMetaContent(nextOverride);
  return nextOverride;
}

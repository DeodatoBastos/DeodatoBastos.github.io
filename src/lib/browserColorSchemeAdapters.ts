import type {
  ColorSchemePorts,
  ExplicitColorScheme,
  MetaColorScheme,
  MetaSchemePort,
  SchemeStoragePort,
  SystemSchemePort,
} from './colorSchemeController';

export const COLOR_SCHEME_STORAGE_KEY = 'color-scheme';

export class BrowserStorageSchemeAdapter implements SchemeStoragePort {
  private readonly storageKey: string;

  constructor(storageKey: string = COLOR_SCHEME_STORAGE_KEY) {
    this.storageKey = storageKey;
  }

  readScheme(): string | null {
    try {
      return window.localStorage.getItem(this.storageKey);
    } catch {
      return null;
    }
  }

  writeScheme(scheme: ExplicitColorScheme): void {
    try {
      window.localStorage.setItem(this.storageKey, scheme);
    } catch {
      // Persistence may be blocked in private contexts; in-memory meta state still applies.
    }
  }

  clearScheme(): void {
    try {
      window.localStorage.removeItem(this.storageKey);
    } catch {
      // Ignore storage errors when clearing override.
    }
  }
}

export class BrowserMediaSchemeAdapter implements SystemSchemePort {
  prefersDark(): boolean {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
}

export class DocumentMetaSchemeAdapter implements MetaSchemePort {
  private readonly metaElement: HTMLMetaElement;

  constructor(metaElement: HTMLMetaElement) {
    this.metaElement = metaElement;
  }

  applyMetaContent(content: MetaColorScheme): void {
    this.metaElement.content = content;
  }
}

/**
 * Wires browser storage, system media preference, and head meta element into ports.
 *
 * @example
 * const ports = createBrowserColorSchemePorts(document);
 */
export function createBrowserColorSchemePorts(doc: Document): ColorSchemePorts | null {
  const metaElement = doc.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (metaElement === null) {
    return null;
  }
  return {
    storage: new BrowserStorageSchemeAdapter(),
    system: new BrowserMediaSchemeAdapter(),
    meta: new DocumentMetaSchemeAdapter(metaElement),
  };
}

import type {
  ExplicitColorScheme,
  MetaColorScheme,
  MetaSchemePort,
  SchemeStoragePort,
  SystemSchemePort,
} from '../../src/lib/colorSchemeController';

export class InMemorySchemeStorage implements SchemeStoragePort {
  private value: string | null;

  constructor(initialValue: string | null = null) {
    this.value = initialValue;
  }

  readScheme(): string | null {
    return this.value;
  }

  writeScheme(scheme: ExplicitColorScheme): void {
    this.value = scheme;
  }

  clearScheme(): void {
    this.value = null;
  }
}

export class StubSystemScheme implements SystemSchemePort {
  private dark: boolean;

  constructor(initiallyDark: boolean) {
    this.dark = initiallyDark;
  }

  prefersDark(): boolean {
    return this.dark;
  }

  setPrefersDark(nextDark: boolean): void {
    this.dark = nextDark;
  }
}

export class RecordingMetaScheme implements MetaSchemePort {
  public appliedValues: MetaColorScheme[] = [];

  applyMetaContent(content: MetaColorScheme): void {
    this.appliedValues.push(content);
  }

  get current(): MetaColorScheme | undefined {
    return this.appliedValues[this.appliedValues.length - 1];
  }
}

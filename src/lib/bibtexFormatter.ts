export interface BibtexSource {
  readonly citationKey: string;
  readonly publicationType: 'conference' | 'journal' | 'preprint' | 'workshop';
  readonly title: string;
  readonly authors: readonly string[];
  readonly venue: string;
  readonly year: number;
  readonly doi?: string | undefined;
  readonly publisher?: string | undefined;
  readonly url?: string | undefined;
}

export interface FormattedAuthorSegment {
  readonly name: string;
  readonly isOwner: boolean;
}

function resolveBibtexEntryType(
  publicationType: BibtexSource['publicationType']
): 'inproceedings' | 'article' | 'misc' {
  if (publicationType === 'journal') {
    return 'article';
  }
  if (publicationType === 'preprint') {
    return 'misc';
  }
  return 'inproceedings';
}

function resolveVenueFieldName(
  publicationType: BibtexSource['publicationType']
): 'booktitle' | 'journal' | 'howpublished' {
  if (publicationType === 'journal') {
    return 'journal';
  }
  if (publicationType === 'preprint') {
    return 'howpublished';
  }
  return 'booktitle';
}

function validateBibtexSource(source: BibtexSource): void {
  if (source.citationKey.trim().length === 0) {
    throw new Error(
      `Invalid citationKey "${source.citationKey}": expected non-empty BibTeX key string`
    );
  }
  if (source.authors.length === 0) {
    throw new Error(
      `Invalid authors for "${source.citationKey}": expected at least one author name`
    );
  }
}

/**
 * Formats a publication record as a standards-compliant BibTeX entry.
 *
 * @example
 * formatBibtexEntry({ citationKey: 'doe2026', publicationType: 'conference', title: 'ILCR', authors: ['J. Doe'], venue: 'ICML', year: 2026 });
 */
export function formatBibtexEntry(source: BibtexSource): string {
  validateBibtexSource(source);
  const entryType = resolveBibtexEntryType(source.publicationType);
  const venueField = resolveVenueFieldName(source.publicationType);
  const lines: string[] = [
    `@${entryType}{${source.citationKey},`,
    `  author    = {${source.authors.join(' and ')}},`,
    `  title     = {{${source.title}}},`,
    `  ${venueField.padEnd(9)} = {${source.venue}},`,
    `  year      = {${source.year}},`,
  ];
  if (source.publisher) {
    lines.push(`  publisher = {${source.publisher}},`);
  }
  if (source.doi) {
    lines.push(`  doi       = {${source.doi}},`);
  }
  if (source.url) {
    lines.push(`  url       = {${source.url}},`);
  }
  lines.push('}');
  return lines.join('\n');
}

/**
 * Annotates an author list so the site owner's name can be emphasized semantically.
 *
 * @example
 * annotateAuthors(['A. Costa', 'Deodato V. Bastos Neto'], 'Deodato V. Bastos Neto');
 */
export function annotateAuthors(
  authors: readonly string[],
  ownerCitationName: string
): readonly FormattedAuthorSegment[] {
  const normalizedOwner = ownerCitationName.trim().toLowerCase();
  return authors.map((name) => ({
    name,
    isOwner: name.trim().toLowerCase() === normalizedOwner,
  }));
}

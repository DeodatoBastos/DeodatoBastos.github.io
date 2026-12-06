import { describe, expect, it } from 'vitest';
import { annotateAuthors, formatBibtexEntry } from '../src/lib/bibtexFormatter';

describe('bibtexFormatter', () => {
  it('formats a conference BibTeX entry with optional fields', () => {
    const output = formatBibtexEntry({
      citationKey: 'costa2024iot',
      publicationType: 'conference',
      title: 'IoT Promoting Student Engagement in Class',
      authors: ['Alexandre Bellargus S. Costa', 'Deodato V. Bastos Neto'],
      venue: '2024 Symposium on Internet of Things (SIoT)',
      year: 2024,
      publisher: 'IEEE',
      doi: '10.1109/SIoT63830.2024.10780641',
    });

    expect(output).toContain('@inproceedings{costa2024iot,');
    expect(output).toContain(
      'author    = {Alexandre Bellargus S. Costa and Deodato V. Bastos Neto},'
    );
    expect(output).toContain(
      'booktitle = {2024 Symposium on Internet of Things (SIoT)},'
    );
    expect(output).toContain('doi       = {10.1109/SIoT63830.2024.10780641},');
    expect(output.endsWith('}')).toBe(true);
  });

  it('selects article for journals and misc for preprints', () => {
    const journalEntry = formatBibtexEntry({
      citationKey: 'bastos2027ilcr',
      publicationType: 'journal',
      title: 'Interactive Latent Concept Retrieval',
      authors: ['Deodato V. Bastos Neto'],
      venue: 'TPAMI',
      year: 2027,
    });
    const preprintEntry = formatBibtexEntry({
      citationKey: 'bastos2026preprint',
      publicationType: 'preprint',
      title: 'Benchmarking ILCR',
      authors: ['Deodato V. Bastos Neto'],
      venue: 'arXiv:2612.00001',
      year: 2026,
    });

    expect(journalEntry).toContain('@article{bastos2027ilcr,');
    expect(journalEntry).toContain('journal   = {TPAMI},');
    expect(preprintEntry).toContain('@misc{bastos2026preprint,');
    expect(preprintEntry).toContain('howpublished = {arXiv:2612.00001},');
  });

  it('throws descriptive errors on empty citationKey or empty authors', () => {
    expect(() =>
      formatBibtexEntry({
        citationKey: '   ',
        publicationType: 'conference',
        title: 'Paper',
        authors: ['Author'],
        venue: 'Venue',
        year: 2026,
      })
    ).toThrow(/Invalid citationKey/);

    expect(() =>
      formatBibtexEntry({
        citationKey: 'key2026',
        publicationType: 'conference',
        title: 'Paper',
        authors: [],
        venue: 'Venue',
        year: 2026,
      })
    ).toThrow(/key2026/);
  });

  it('annotates the matching scholar name case-insensitively', () => {
    const segments = annotateAuthors(
      ['A. Costa', 'Deodato V. Bastos Neto', 'C. Cesar'],
      'deodato v. bastos neto'
    );

    expect(segments).toEqual([
      { name: 'A. Costa', isOwner: false },
      { name: 'Deodato V. Bastos Neto', isOwner: true },
      { name: 'C. Cesar', isOwner: false },
    ]);
  });
});

import { describe, expect, it } from 'vitest';
import {
  groupPublicationsByYear,
  sortProjectsByRelevance,
  sortPublicationsDescending,
} from '../src/lib/collectionSorters';

describe('collectionSorters', () => {
  it('sorts publications descending by year then alphabetically by title', () => {
    const sorted = sortPublicationsDescending([
      { year: 2024, title: 'Zebra Paper' },
      { year: 2026, title: 'Beta Paper' },
      { year: 2026, title: 'Alpha Paper' },
    ]);

    expect(sorted.map((item) => item.title)).toEqual([
      'Alpha Paper',
      'Beta Paper',
      'Zebra Paper',
    ]);
  });

  it('groups publications into descending year buckets', () => {
    const buckets = groupPublicationsByYear([
      { year: 2024, title: 'SIoT Paper' },
      { year: 2026, title: 'ILCR Benchmark' },
      { year: 2026, title: 'Active Retrieval' },
    ]);

    expect(buckets.map((bucket) => bucket.year)).toEqual([2026, 2024]);
    expect(buckets[0]?.entries.map((entry) => entry.title)).toEqual([
      'Active Retrieval',
      'ILCR Benchmark',
    ]);
  });

  it('orders projects with ongoing first, then featured, then most recent', () => {
    const ordered = sortProjectsByRelevance([
      {
        title: 'Completed Older Featured',
        featured: true,
        status: 'completed',
        startYear: 2021,
        endYear: 2024,
      },
      {
        title: 'Completed Recent Non-Featured',
        featured: false,
        status: 'completed',
        startYear: 2025,
        endYear: 2025,
      },
      {
        title: 'Ongoing PhD',
        featured: false,
        status: 'ongoing',
        startYear: 2026,
      },
      {
        title: 'Completed Recent Featured',
        featured: true,
        status: 'completed',
        startYear: 2026,
        endYear: 2026,
      },
    ]);

    expect(ordered.map((project) => project.title)).toEqual([
      'Ongoing PhD',
      'Completed Recent Featured',
      'Completed Older Featured',
      'Completed Recent Non-Featured',
    ]);
  });
});

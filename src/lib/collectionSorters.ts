export interface DatedPublicationItem {
  readonly year: number;
  readonly title: string;
}

export interface PublicationYearBucket<T extends DatedPublicationItem> {
  readonly year: number;
  readonly entries: readonly T[];
}

export interface RankedProjectItem {
  readonly featured: boolean;
  readonly status: 'ongoing' | 'completed';
  readonly startYear: number;
  readonly endYear?: number | undefined;
  readonly title: string;
}

/**
 * Returns publications sorted newest-first, breaking year ties alphabetically by title.
 *
 * @example
 * sortPublicationsDescending([{ year: 2024, title: 'B' }, { year: 2026, title: 'A' }]);
 */
export function sortPublicationsDescending<T extends DatedPublicationItem>(
  items: readonly T[]
): T[] {
  return [...items].sort((left, right) => {
    if (right.year !== left.year) {
      return right.year - left.year;
    }
    return left.title.localeCompare(right.title);
  });
}

/**
 * Groups publications into descending year buckets for editorial bibliography display.
 *
 * @example
 * groupPublicationsByYear([{ year: 2024, title: 'Paper' }]);
 */
export function groupPublicationsByYear<T extends DatedPublicationItem>(
  items: readonly T[]
): PublicationYearBucket<T>[] {
  const sorted = sortPublicationsDescending(items);
  const buckets = new Map<number, T[]>();
  for (const item of sorted) {
    const existing = buckets.get(item.year);
    if (existing) {
      existing.push(item);
      continue;
    }
    buckets.set(item.year, [item]);
  }
  return Array.from(buckets.entries()).map(([year, entries]) => ({ year, entries }));
}

function resolveProjectRecency(project: RankedProjectItem): number {
  return project.endYear ?? project.startYear;
}

/**
 * Orders projects with ongoing work first, then featured status, then most recent year.
 *
 * @example
 * sortProjectsByRelevance(projects);
 */
export function sortProjectsByRelevance<T extends RankedProjectItem>(
  items: readonly T[]
): T[] {
  return [...items].sort((left, right) => {
    const ongoingDiff =
      Number(right.status === 'ongoing') - Number(left.status === 'ongoing');
    if (ongoingDiff !== 0) {
      return ongoingDiff;
    }
    const featuredDiff = Number(right.featured) - Number(left.featured);
    if (featuredDiff !== 0) {
      return featuredDiff;
    }
    const yearDiff = resolveProjectRecency(right) - resolveProjectRecency(left);
    return yearDiff !== 0 ? yearDiff : left.title.localeCompare(right.title);
  });
}

import type { BookEdition } from '../types/book';
import { searchGoogleBooks } from './googleBooks';
import { searchOpenLibrary } from './openLibrary';

export async function searchAllSources(query: string): Promise<BookEdition[]> {
  // Search both sources in parallel
  const [googleResults, openLibraryResults] = await Promise.allSettled([
    searchGoogleBooks(query),
    searchOpenLibrary(query),
  ]);

  const editions: BookEdition[] = [];

  if (googleResults.status === 'fulfilled') {
    editions.push(...googleResults.value);
  } else {
    console.warn('Google Books search failed:', googleResults.reason);
  }

  if (openLibraryResults.status === 'fulfilled') {
    editions.push(...openLibraryResults.value);
  } else {
    console.warn('Open Library search failed:', openLibraryResults.reason);
  }

  // Deduplicate by ISBN if available, otherwise by title+year+publisher
  const seen = new Set<string>();
  const deduped = editions.filter((edition) => {
    const key = edition.isbn || `${edition.title}-${edition.publishedYear}-${edition.publisher}`;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });

  // Sort by year descending (newest first)
  deduped.sort((a, b) => {
    const yearA = parseInt(a.publishedYear) || 0;
    const yearB = parseInt(b.publishedYear) || 0;
    return yearB - yearA;
  });

  return deduped;
}

// Generate Allegro search link for second-hand market
export function getAllegroSearchLink(title: string, author?: string): string {
  const query = author ? `${title} ${author}` : title;
  return `https://allegro.pl/listing?string=${encodeURIComponent(query)}&category=7&condition=used`;
}

// Generate Empik search link
export function getEmpikSearchLink(title: string): string {
  return `https://www.empik.com/szukaj/produkt?q=${encodeURIComponent(title)}&qtype=basicSearch`;
}

import type { BookEdition } from '../types/book';

const OPEN_LIBRARY_SEARCH = 'https://openlibrary.org/search.json';

interface OpenLibraryDoc {
  key: string;
  title: string;
  author_name?: string[];
  publisher?: string[];
  publish_year?: number[];
  language?: string[];
  isbn?: string[];
  number_of_pages_median?: number;
  cover_i?: number;
  first_sentence?: string[];
}

interface OpenLibraryResponse {
  numFound: number;
  docs: OpenLibraryDoc[];
}

export async function searchOpenLibrary(query: string): Promise<BookEdition[]> {
  const params = new URLSearchParams({
    q: query,
    language: 'pol',
    limit: '20',
  });

  try {
    const response = await fetch(`${OPEN_LIBRARY_SEARCH}?${params}`);
    if (!response.ok) {
      throw new Error(`Open Library API error: ${response.status}`);
    }

    const data: OpenLibraryResponse = await response.json();

    // Filter for Polish editions and create editions for each year/publisher combo
    const editions: BookEdition[] = [];

    for (const doc of data.docs) {
      // Check if it has Polish language
      const hasPolish = doc.language?.includes('pol');
      if (!hasPolish && doc.language && doc.language.length > 0) {
        continue;
      }

      // Create entry for each publish year (represents different editions)
      const years: (number | string)[] = doc.publish_year || ['Brak daty'];
      const publishers = doc.publisher || ['Nieznane wydawnictwo'];

      // Group by unique year-publisher combinations (limit to most recent 5)
      const uniqueYears = [...new Set(years.map(String))].sort((a, b) => Number(b) - Number(a)).slice(0, 5);

      for (const yearStr of uniqueYears) {
        const publisher = publishers[0]; // Use first publisher as representative

        editions.push({
          id: `openlibrary-${doc.key}-${yearStr}`,
          title: doc.title,
          authors: doc.author_name || ['Nieznany autor'],
          publisher,
          publishedYear: yearStr,
          language: 'pl',
          isbn: doc.isbn?.[0],
          pageCount: doc.number_of_pages_median,
          coverUrl: doc.cover_i
            ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
            : undefined,
          description: doc.first_sentence?.[0],
          availability: 'unknown',
          storeLink: `https://openlibrary.org${doc.key}`,
          estimatedPrice: 'Sprawdź na Allegro/OLX',
          source: 'openlibrary',
        });
      }
    }

    return editions;
  } catch (error) {
    console.error('Open Library search error:', error);
    throw error;
  }
}

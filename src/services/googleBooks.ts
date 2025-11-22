import type { BookEdition } from '../types/book';

const GOOGLE_BOOKS_API = 'https://www.googleapis.com/books/v1/volumes';

interface GoogleBookVolume {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    publisher?: string;
    publishedDate?: string;
    language?: string;
    industryIdentifiers?: Array<{ type: string; identifier: string }>;
    pageCount?: number;
    imageLinks?: { thumbnail?: string; smallThumbnail?: string };
    description?: string;
    infoLink?: string;
  };
  saleInfo?: {
    saleability?: string;
    buyLink?: string;
    listPrice?: { amount: number; currencyCode: string };
  };
}

interface GoogleBooksResponse {
  totalItems: number;
  items?: GoogleBookVolume[];
}

export async function searchGoogleBooks(query: string, langRestrict: string = 'pl'): Promise<BookEdition[]> {
  const params = new URLSearchParams({
    q: query,
    langRestrict,
    maxResults: '40',
    printType: 'books',
  });

  try {
    const response = await fetch(`${GOOGLE_BOOKS_API}?${params}`);
    if (!response.ok) {
      throw new Error(`Google Books API error: ${response.status}`);
    }

    const data: GoogleBooksResponse = await response.json();

    if (!data.items) {
      return [];
    }

    return data.items.map((item): BookEdition => {
      const info = item.volumeInfo;
      const sale = item.saleInfo;

      const isbn = info.industryIdentifiers?.find(
        (id) => id.type === 'ISBN_13' || id.type === 'ISBN_10'
      )?.identifier;

      let availability: BookEdition['availability'] = 'unknown';
      let storeLink: string | undefined;
      let estimatedPrice: string | undefined;

      if (sale?.saleability === 'FOR_SALE' && sale.buyLink) {
        availability = 'available';
        storeLink = sale.buyLink;
        if (sale.listPrice) {
          estimatedPrice = `${sale.listPrice.amount} ${sale.listPrice.currencyCode}`;
        }
      } else if (sale?.saleability === 'NOT_FOR_SALE') {
        availability = 'out_of_print';
        estimatedPrice = 'Sprawdź na Allegro/OLX';
      }

      return {
        id: `google-${item.id}`,
        title: info.title,
        authors: info.authors || ['Nieznany autor'],
        publisher: info.publisher || 'Nieznane wydawnictwo',
        publishedYear: info.publishedDate?.substring(0, 4) || 'Brak daty',
        language: info.language || 'pl',
        isbn,
        pageCount: info.pageCount,
        coverUrl: info.imageLinks?.thumbnail?.replace('http:', 'https:'),
        description: info.description,
        availability,
        storeLink: storeLink || info.infoLink,
        estimatedPrice,
        source: 'google',
      };
    });
  } catch (error) {
    console.error('Google Books search error:', error);
    throw error;
  }
}

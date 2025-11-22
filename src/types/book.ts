export interface BookEdition {
  id: string;
  title: string;
  authors: string[];
  publisher: string;
  publishedYear: string;
  language: string;
  isbn?: string;
  pageCount?: number;
  coverUrl?: string;
  description?: string;
  availability: 'available' | 'out_of_print' | 'unknown';
  storeLink?: string;
  estimatedPrice?: string;
  source: 'google' | 'openlibrary';
}

export interface SearchResult {
  query: string;
  editions: BookEdition[];
  totalFound: number;
  isLoading: boolean;
  error?: string;
}

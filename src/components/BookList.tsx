import type { BookEdition } from '../types/book';
import BookCard from './BookCard';

interface BookListProps {
  books: BookEdition[];
  query: string;
}

export default function BookList({ books, query }: BookListProps) {
  if (books.length === 0) {
    return (
      <div className="text-center py-12">
        <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
        <h3 className="mt-4 text-lg font-medium text-gray-900">Nie znaleziono wydań</h3>
        <p className="mt-2 text-gray-500">
          Nie udało się znaleźć polskich wydań dla "{query}".
        </p>
        <p className="mt-1 text-sm text-gray-400">
          Spróbuj wyszukać oryginalny tytuł lub nazwisko autora.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-gray-600">
        Znaleziono <span className="font-semibold">{books.length}</span> wydań dla "{query}"
      </p>
      <div className="grid gap-4">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

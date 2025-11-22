import type { BookEdition } from '../types/book';
import { getAllegroSearchLink, getEmpikSearchLink } from '../services/bookSearch';

interface BookCardProps {
  book: BookEdition;
}

export default function BookCard({ book }: BookCardProps) {
  const availabilityBadge = {
    available: { text: 'Dostępna', className: 'bg-green-100 text-green-800' },
    out_of_print: { text: 'Niedostępna', className: 'bg-red-100 text-red-800' },
    unknown: { text: 'Sprawdź dostępność', className: 'bg-gray-100 text-gray-800' },
  };

  const badge = availabilityBadge[book.availability];
  const allegroLink = getAllegroSearchLink(book.title, book.authors[0]);
  const empikLink = getEmpikSearchLink(book.title);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="flex">
        {/* Cover Image */}
        <div className="w-32 flex-shrink-0 bg-gray-100">
          {book.coverUrl ? (
            <img
              src={book.coverUrl}
              alt={book.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 150"><rect fill="%23e5e7eb" width="100" height="150"/><text x="50" y="75" text-anchor="middle" fill="%239ca3af" font-size="12">Brak okładki</text></svg>';
              }}
            />
          ) : (
            <div className="w-full h-full min-h-[180px] flex items-center justify-center text-gray-400 text-sm">
              Brak okładki
            </div>
          )}
        </div>

        {/* Book Info */}
        <div className="flex-1 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-lg text-gray-900 line-clamp-2">{book.title}</h3>
            <span className={`px-2 py-1 text-xs font-medium rounded-full whitespace-nowrap ${badge.className}`}>
              {badge.text}
            </span>
          </div>

          <p className="text-gray-600 mt-1">{book.authors.join(', ')}</p>

          <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-gray-500">Wydawnictwo:</span>
              <p className="font-medium text-gray-800">{book.publisher}</p>
            </div>
            <div>
              <span className="text-gray-500">Rok wydania:</span>
              <p className="font-medium text-gray-800">{book.publishedYear}</p>
            </div>
            {book.isbn && (
              <div>
                <span className="text-gray-500">ISBN:</span>
                <p className="font-medium text-gray-800">{book.isbn}</p>
              </div>
            )}
            {book.pageCount && (
              <div>
                <span className="text-gray-500">Strony:</span>
                <p className="font-medium text-gray-800">{book.pageCount}</p>
              </div>
            )}
          </div>

          {book.estimatedPrice && (
            <p className="mt-2 text-sm">
              <span className="text-gray-500">Cena: </span>
              <span className="font-medium text-green-700">{book.estimatedPrice}</span>
            </p>
          )}

          {/* Links */}
          <div className="mt-4 flex flex-wrap gap-2">
            {book.storeLink && (
              <a
                href={book.storeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                {book.source === 'google' ? 'Google Books' : 'Open Library'}
              </a>
            )}
            <a
              href={empikLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-orange-500 text-white text-sm font-medium rounded hover:bg-orange-600 transition-colors"
            >
              Empik
            </a>
            <a
              href={allegroLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-yellow-500 text-gray-900 text-sm font-medium rounded hover:bg-yellow-400 transition-colors"
            >
              Allegro (używane)
            </a>
          </div>

          {/* Source badge */}
          <div className="mt-2">
            <span className="text-xs text-gray-400">
              Źródło: {book.source === 'google' ? 'Google Books' : 'Open Library'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

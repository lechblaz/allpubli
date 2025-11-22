import { useState } from 'react';
import SearchBar from './components/SearchBar';
import BookList from './components/BookList';
import type { BookEdition } from './types/book';
import { searchAllSources } from './services/bookSearch';

function App() {
  const [books, setBooks] = useState<BookEdition[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setError(null);
    setSearchQuery(query);
    setHasSearched(true);

    try {
      const results = await searchAllSources(query);
      setBooks(results);
    } catch (err) {
      setError('Wystąpił błąd podczas wyszukiwania. Spróbuj ponownie.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-2">AllPubli</h1>
          <p className="text-blue-100 text-lg">
            Znajdź wszystkie polskie wydania swojej ulubionej książki
          </p>
        </div>
      </header>

      {/* Search Section */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {/* Results or Welcome */}
        {!hasSearched ? (
          <div className="text-center py-16">
            <svg className="mx-auto h-24 w-24 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <h2 className="mt-6 text-2xl font-semibold text-gray-700">
              Wyszukaj polskie wydania książek
            </h2>
            <p className="mt-3 text-gray-500 max-w-md mx-auto">
              Wpisz tytuł książki, aby znaleźć wszystkie dostępne polskie wydania
              wraz z informacjami o wydawcy, roku wydania i dostępności.
            </p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <div className="text-blue-600 font-semibold mb-1">Wiele źródeł</div>
                <p>Przeszukujemy Google Books i Open Library</p>
              </div>
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <div className="text-blue-600 font-semibold mb-1">Linki do sklepów</div>
                <p>Szybki dostęp do Empik i Allegro</p>
              </div>
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <div className="text-blue-600 font-semibold mb-1">Rynek wtórny</div>
                <p>Znajdź używane egzemplarze na Allegro</p>
              </div>
            </div>
          </div>
        ) : isLoading ? (
          <div className="text-center py-16">
            <svg className="animate-spin mx-auto h-12 w-12 text-blue-600" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <p className="mt-4 text-gray-600">Przeszukuję bazy danych...</p>
          </div>
        ) : (
          <BookList books={books} query={searchQuery} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 border-t mt-12 py-6">
        <div className="max-w-4xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>
            Dane pochodzą z Google Books API i Open Library.
            Dostępność i ceny mogą się różnić.
          </p>
          <p className="mt-2">
            AllPubli &copy; {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

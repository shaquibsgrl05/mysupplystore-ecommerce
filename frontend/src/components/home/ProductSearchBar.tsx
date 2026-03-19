import { useMemo, useRef, useState } from 'react';
import type { Product } from '../../services/productsApi';

type ProductSearchBarProps = {
  products: Product[];
  searchTerm: string;
  setSearchTerm: (value: string) => void;
};

export default function ProductSearchBar({
  products,
  searchTerm,
  setSearchTerm,
}: ProductSearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const blurTimeoutRef = useRef<number | null>(null);

  const suggestions = useMemo(() => {
    const trimmed = searchTerm.trim().toLowerCase();

    if (!trimmed) return [];

    const matchedProducts = products.filter((product) => {
      return (
        product.name.toLowerCase().includes(trimmed) ||
        product.category.toLowerCase().includes(trimmed) ||
        product.description.toLowerCase().includes(trimmed)
      );
    });

    return matchedProducts.slice(0, 6);
  }, [products, searchTerm]);

  const showSuggestions = isFocused && searchTerm.trim().length > 0 && suggestions.length > 0;

  const handleFocus = () => {
    if (blurTimeoutRef.current) {
      window.clearTimeout(blurTimeoutRef.current);
    }
    setIsFocused(true);
  };

  const handleBlur = () => {
    blurTimeoutRef.current = window.setTimeout(() => {
      setIsFocused(false);
    }, 150);
  };

  const handleSuggestionClick = (value: string) => {
    setSearchTerm(value);
    setIsFocused(false);
  };

  return (
    <div className="relative">
      <div
        className={`overflow-hidden rounded-2xl border bg-white transition ${
          isFocused
            ? 'border-slate-900 shadow-[0_0_0_3px_rgba(15,23,42,0.08)]'
            : 'border-slate-300'
        }`}
      >
        <div className="flex items-center gap-3 px-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder="Search for products, categories, and more..."
            className="w-full border-0 bg-transparent py-3.5 text-sm text-slate-900 outline-none placeholder:text-slate-400"
          />
        </div>
      </div>

      {showSuggestions ? (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="border-b border-slate-100 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            Suggestions
          </div>

          <div className="max-h-80 overflow-y-auto">
            {suggestions.map((product) => (
              <button
                key={product.id}
                type="button"
                onMouseDown={() => handleSuggestionClick(product.name)}
                className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-slate-50"
              >
                <div className="h-11 w-11 overflow-hidden rounded-lg bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900">
                    {product.name}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    in {product.category}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
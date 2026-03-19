import { useMemo, useState } from "react";
import Container from "../components/layout/Container";
import ProductCard from "../components/product/ProductCard";
import { useGetProductsQuery } from "../services/productsApi";
import HeroCarousel from "../components/home/HeroCarousel";
import ProductSearchBar from "../components/home/ProductSearchBar";
import { useDebounce } from "../hooks/useDebounce";

export default function HomePage() {
  const { data: products, isLoading, isError } = useGetProductsQuery();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const categories = useMemo(() => {
    if (!products) return ["All"];

    const uniqueCategories = Array.from(
      new Set(products.map((product) => product.category)),
    );

    return ["All", ...uniqueCategories];
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (!products) return [];

    return products.filter((product) => {
      const term = debouncedSearchTerm.toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term);

      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, debouncedSearchTerm, selectedCategory]);

  return (
    <Container>
      <div className="py-8 sm:py-10">
        <HeroCarousel />
        <section className="mt-6">
          <div className="flex flex-wrap gap-3">
            {categories
              .filter((category) => category !== "All")
              .map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    selectedCategory === category
                      ? "bg-slate-900 text-white"
                      : "bg-white text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {category}
                </button>
              ))}

            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                selectedCategory === "All"
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-slate-100"
              }`}
            >
              All
            </button>
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.16em] text-slate-500">
                  Product Catalog
                </p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                  Browse Products
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Find products by name, description, or category.
                </p>
              </div>
            </div>

            <div className="text-sm font-medium text-slate-600">
              {filteredProducts.length} product
              {filteredProducts.length !== 1 ? "s" : ""} found
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-[1fr_220px]">
            <ProductSearchBar
              products={products ?? []}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-500"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </section>

        {isLoading && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-2xl bg-slate-200"
              />
            ))}
          </div>
        )}

        {isError && (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6">
            <p className="text-sm font-medium text-red-700">
              Failed to load products. Please try again.
            </p>
          </div>
        )}

        {!isLoading && !isError && filteredProducts.length === 0 && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <h3 className="text-xl font-bold text-slate-900">
              No matching products
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Try changing your search keyword or selecting a different
              category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}
              className="mt-5 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Reset Filters
            </button>
          </div>
        )}

        {!isLoading && !isError && filteredProducts.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </Container>
  );
}

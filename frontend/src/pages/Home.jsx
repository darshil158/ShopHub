import { useState, useEffect } from "react";
import { Button } from "flowbite-react";
import { getCategories, getProducts } from "../api";
import CategorySection from "../components/product/CategorySection";
import ProductGrid from "../components/product/ProductGrid";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadHomeData() {
      try {
        const [catRes, prodRes] = await Promise.all([
          getCategories(),
          getProducts(),
        ]);
        if (!ignore) {
          setCategories(catRes.data?.data || catRes.data || []);
          setProducts(prodRes.data?.data || prodRes.data || []);
          setError(null);
        }
      } catch (err) {
        console.error("Error fetching home data:", err);
        if (!ignore) {
          setError(err.message || "Failed to load catalog data");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadHomeData();
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setReloadKey((prev) => prev + 1);
  };

  return (
    <div className="space-y-12 pb-16">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white shadow-xl">
        <div className="relative z-10 max-w-3xl px-8 py-16 sm:px-12 sm:py-24">
          <span className="inline-block rounded-full bg-purple-500/30 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-purple-200 backdrop-blur-md mb-4">
            E-Commerce Store
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white leading-tight">
            Next-Generation <br />
            <span className="text-purple-300">Smart Technology.</span>
          </h1>
          <p className="mt-4 text-base text-purple-100 sm:text-lg max-w-xl">
            Explore curated high-performance electronics, gaming peripherals,
            and audio accessories engineered for modern professionals.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              as="a"
              href="#products-section"
              color="purple"
              size="lg"
              className="cursor-pointer font-bold"
            >
              Explore Products
            </Button>
            <Button
              as="a"
              href="#categories-section"
              color="light"
              size="lg"
              className="cursor-pointer font-bold"
            >
              Browse Categories
            </Button>
          </div>
        </div>
      </section>

      {loading && <Loading message="Loading store catalog..." />}

      {error && (
        <ErrorMessage
          title="Catalog Error"
          message={error}
          onRetry={handleRetry}
        />
      )}

      {!loading && !error && (
        <>
          <div id="categories-section">
            <CategorySection categories={categories} />
          </div>

          <div id="products-section">
            <ProductGrid
              products={products}
              title="Trending Products"
              subtitle="Top-rated catalog items in stock and ready to ship"
            />
          </div>
        </>
      )}
    </div>
  );
}

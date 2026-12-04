import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Breadcrumb, BreadcrumbItem } from "flowbite-react";
import { getCategory, getProductsByCategory } from "../api";
import ProductGrid from "../components/product/ProductGrid";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";

export default function Category() {
  const { id } = useParams();
  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!id) return;
    let ignore = false;

    async function loadCategoryData() {
      try {
        const [catRes, prodRes] = await Promise.all([
          getCategory(id),
          getProductsByCategory(id),
        ]);
        if (!ignore) {
          setCategory(catRes.data?.data || catRes.data);
          setProducts(prodRes.data?.data || prodRes.data || []);
          setError(null);
        }
      } catch (err) {
        console.error("Error fetching category:", err);
        if (!ignore) {
          setError(err.message || "Category not found or failed to load");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadCategoryData();
    return () => {
      ignore = true;
    };
  }, [id, reloadKey]);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setReloadKey((prev) => prev + 1);
  };

  if (loading) return <Loading message="Loading category products..." />;

  if (error || !category) {
    return (
      <ErrorMessage
        title="Category Not Available"
        message={error || "Category not found"}
        onRetry={handleRetry}
      />
    );
  }

  return (
    <div className="space-y-8 pb-16">
      <Breadcrumb aria-label="Category breadcrumb">
        <BreadcrumbItem href="/" as={Link} to="/">
          Home
        </BreadcrumbItem>
        <BreadcrumbItem>{category.name}</BreadcrumbItem>
      </Breadcrumb>

      <div className="rounded-3xl bg-gradient-to-r from-purple-50 via-indigo-50/40 to-white border border-purple-100 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl bg-white p-1 border border-purple-100 shadow-sm shrink-0 overflow-hidden">
            {category.image ? (
              <img
                src={category.image}
                alt={category.name}
                className="h-full w-full object-cover rounded-xl"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-xl bg-purple-600 text-white font-extrabold text-2xl">
                {category.name.charAt(0)}
              </div>
            )}
          </div>
          <div className="space-y-1">
            <span className="inline-block rounded-full bg-purple-100 text-purple-700 px-3 py-0.5 text-xs font-bold uppercase tracking-wider">
              Category
            </span>
            <h1 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
              {category.name}
            </h1>
            {category.description ? (
              <p className="text-sm sm:text-base text-gray-600 max-w-2xl">
                {category.description}
              </p>
            ) : (
              <p className="text-sm text-gray-400">
                Browse our collection of {category.name.toLowerCase()} products.
              </p>
            )}
          </div>
        </div>
      </div>

      <ProductGrid
        products={products}
        title={`${category.name} Collection (${products.length})`}
        subtitle={`All active items available under ${category.name}`}
      />
    </div>
  );
}

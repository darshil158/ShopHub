import ProductCard from "./ProductCard";
import EmptyState from "../common/EmptyState";

export default function ProductGrid({ products, title, subtitle }) {
  if (!products || products.length === 0) {
    return (
      <EmptyState
        title="No products found"
        description="There are currently no products available in this section."
        actionLabel="Browse All Categories"
        actionLink="/"
      />
    );
  }

  return (
    <section className="space-y-6">
      {(title || subtitle) && (
        <div className="flex flex-col">
          {title && (
            <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
              {title}
            </h2>
          )}
          {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
        </div>
      )}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}

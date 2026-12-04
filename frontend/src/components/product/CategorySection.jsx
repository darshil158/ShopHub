import { Link } from "react-router-dom";

export default function CategorySection({ categories }) {
  if (!categories || categories.length === 0) return null;

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-900">
            Featured Categories
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Explore curated collections designed for your lifestyle
          </p>
        </div>
        <span className="text-xs font-semibold text-gray-400">
          {categories.length}{" "}
          {categories.length === 1 ? "Collection" : "Collections"} Available
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <Link
            key={cat._id}
            to={`/categories/${cat._id}`}
            className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-purple-200"
          >
            <div className="relative h-44 sm:h-48 w-full bg-gray-50 overflow-hidden">
              {cat.image ? (
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-purple-50 text-purple-600 font-extrabold text-3xl">
                  {cat.name.slice(0, 2).toUpperCase()}
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            <div className="p-5 flex items-center justify-between bg-white border-t border-gray-50">
              <div className="min-w-0 pr-3">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-purple-600 transition-colors truncate">
                  {cat.name}
                </h3>
                {cat.description && (
                  <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">
                    {cat.description}
                  </p>
                )}
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all shadow-2xs">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

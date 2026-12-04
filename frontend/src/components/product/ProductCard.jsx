import { Card, Badge, Button } from "flowbite-react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const inStock = product.stock > 0;

  return (
    <Card
      className="h-full overflow-hidden rounded-2xl border border-gray-100 bg-white! shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
      theme={{
        root: {
          children: "flex flex-1 flex-col justify-between p-5",
        },
      }}
      renderImage={() => (
        <Link
          to={`/products/${product._id}`}
          className="block relative aspect-square w-full bg-gray-50 overflow-hidden group"
        >
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-gray-300 p-4">
              <svg
                className="w-16 h-16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
          <div className="absolute top-3 right-3">
            {inStock ? (
              <Badge color="success" size="sm">
                In Stock
              </Badge>
            ) : (
              <Badge color="failure" size="sm">
                Out of Stock
              </Badge>
            )}
          </div>
        </Link>
      )}
    >
      <div>
        {product.category?.name && (
          <span className="text-xs font-bold uppercase tracking-wider text-purple-600 block mb-1">
            {product.category.name}
          </span>
        )}
        <Link
          to={`/products/${product._id}`}
          className="text-base font-bold text-gray-900 hover:text-purple-600 transition-colors line-clamp-2"
        >
          {product.name}
        </Link>
      </div>

      <div className="mt-4 flex items-center justify-between pt-3 border-t border-gray-100">
        <div>
          <span className="text-xs text-gray-400 block font-medium">Price</span>
          <span className="text-lg font-black text-gray-900">
            ₹{product.price?.toLocaleString("en-IN")}
          </span>
        </div>
        <Button
          as={Link}
          to={`/products/${product._id}`}
          size="xs"
          color="purple"
          className="cursor-pointer font-bold"
        >
          View Details
        </Button>
      </div>
    </Card>
  );
}

import { Link } from "react-router-dom";
import { Button } from "flowbite-react";

export default function EmptyState({
  title = "No items found",
  description = "There are currently no items to display.",
  actionLabel = "Back to Home",
  actionLink = "/",
  icon,
}) {
  return (
    <div className="rounded-3xl border border-dashed border-gray-300 p-12 text-center bg-white shadow-xs">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 text-purple-600 mb-4">
        {icon || (
          <svg
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
        )}
      </div>
      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-500 max-w-sm mx-auto">
        {description}
      </p>
      {actionLink && actionLabel && (
        <div className="mt-6 flex justify-center">
          <Button as={Link} to={actionLink} color="purple">
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

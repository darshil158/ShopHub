import { Spinner } from "flowbite-react";

export default function Loading({ message = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <Spinner size="xl" aria-label="Loading spinner" color="purple" />
      <p className="mt-4 text-sm font-medium text-gray-500">{message}</p>
    </div>
  );
}

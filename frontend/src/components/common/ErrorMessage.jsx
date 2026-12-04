import { Alert, Button } from "flowbite-react";

export default function ErrorMessage({
  title = "Something went wrong",
  message,
  onRetry,
}) {
  return (
    <Alert color="failure" className="my-4 shadow-xs">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <span className="font-bold">{title}: </span>
          <span className="text-sm">
            {message || "An unexpected error occurred."}
          </span>
        </div>
        {onRetry && (
          <Button
            size="xs"
            color="red"
            onClick={onRetry}
            className="cursor-pointer"
          >
            Retry
          </Button>
        )}
      </div>
    </Alert>
  );
}

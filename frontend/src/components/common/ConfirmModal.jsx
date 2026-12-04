import { Modal, ModalHeader, ModalBody, Button } from "flowbite-react";

export default function ConfirmModal({
  show,
  onClose,
  onConfirm,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmText = "Confirm",
  confirmColor = "red",
  loading = false,
}) {
  return (
    <Modal
      show={show}
      size="md"
      popup
      onClose={onClose}
      className="[&>div>div]:bg-white [&>div>div]:text-gray-900"
    >
      <ModalHeader className="bg-white rounded-t-lg" />
      <ModalBody className="bg-white rounded-b-lg">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
            <svg
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h3 className="mb-2 text-lg font-bold text-gray-900">{title}</h3>
          <p className="mb-6 text-sm text-gray-500">{message}</p>
          <div className="flex justify-center gap-4">
            <Button
              color={confirmColor}
              disabled={loading}
              onClick={onConfirm}
              className="cursor-pointer"
            >
              {loading ? "Processing..." : confirmText}
            </Button>
            <Button
              color="alternative"
              onClick={onClose}
              className="cursor-pointer"
            >
              Cancel
            </Button>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
}

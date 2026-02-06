export default function ConfirmModal({
  message,
  onConfirm,
  onCancel,
}) {
  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center"
    >
      <div className="bg-white p-6 rounded shadow w-80">
        <p className="mb-4">{message}</p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-3 py-1 border rounded cursor-pointer"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              onConfirm();
              onCancel(); // ⭐ force close modal
            }}
            className="px-3 py-1 bg-red-500 text-white rounded cursor-pointer"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

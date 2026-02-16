export default function MediaDeleteModal({ item, onConfirm, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4">

      <div className="bg-white w-full max-w-md p-6 sm:p-8 rounded-2xl shadow-lg space-y-5 animate-fadeIn">

        {/* TITLE */}
        <h3 className="font-semibold text-lg sm:text-xl text-red-600">
          Delete Media?
        </h3>

        {/* DESCRIPTION */}
        <p className="text-sm text-gray-500 leading-relaxed">
          This action cannot be undone.
          {item?.title && (
            <span className="block mt-2 font-medium text-gray-700">
              "{item.title}"
            </span>
          )}
        </p>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition font-medium"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="w-full sm:w-auto px-4 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white transition font-medium"
          >
            Delete
          </button>

        </div>

      </div>
    </div>
  );
}

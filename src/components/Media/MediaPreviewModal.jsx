import { X } from "lucide-react";

export default function MediaPreviewModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4">

      <div className="bg-white w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-xl overflow-hidden relative">

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-white/80 backdrop-blur px-2 py-2 rounded-full shadow hover:bg-white transition"
        >
          <X size={20} className="text-gray-600" />
        </button>

        {/* SCROLLABLE CONTENT */}
        <div className="overflow-y-auto max-h-[90vh] p-4 sm:p-6">

          {/* IMAGE */}
          <img
            src={item.image}
            alt={item.title}
            className="w-full max-h-[60vh] object-contain rounded-xl mb-5"
          />

          {/* TITLE */}
          <h3 className="text-lg sm:text-2xl font-semibold text-gray-900">
            {item.title}
          </h3>

          {/* DESCRIPTION */}
          <p className="text-sm sm:text-base text-gray-600 mt-3 leading-relaxed">
            {item.description}
          </p>

        </div>

      </div>
    </div>
  );
}

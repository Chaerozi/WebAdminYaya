import { useState } from "react";

export default function MediaEditModal({ item, onSave, onClose }) {
  const [desc, setDesc] = useState(item.description || "");

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4">

      <div className="bg-white w-full max-w-md p-6 sm:p-8 rounded-2xl shadow-lg space-y-5">

        {/* TITLE */}
        <h3 className="font-semibold text-lg sm:text-xl text-gray-800">
          Edit Description
        </h3>

        {/* TEXTAREA */}
        <textarea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          rows={4}
          className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          placeholder="Write description here..."
        />

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition font-medium"
          >
            Cancel
          </button>

          <button
            onClick={() => onSave(desc)}
            className="w-full sm:w-auto px-4 py-3 rounded-xl bg-yellow-500 hover:bg-yellow-600 text-white transition font-medium"
          >
            Save Changes
          </button>

        </div>

      </div>
    </div>
  );
}

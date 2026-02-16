import { Pencil, Trash2 } from "lucide-react";

export default function MediaGrid({ mediaList = [], onEdit, onDelete }) {
  if (mediaList.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 sm:p-10 text-center text-gray-400 border border-gray-100 shadow-sm">
        No media uploaded yet.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

      {mediaList.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition overflow-hidden"
        >

          {/* IMAGE */}
          <img
            src={item.image}
            alt="Media"
            className="w-full h-44 sm:h-52 object-cover"
          />

          {/* CONTENT */}
          <div className="p-4 sm:p-5 space-y-3">

            {/* DESCRIPTION */}
            <p className="font-semibold text-gray-800 text-sm sm:text-base line-clamp-2">
              {item.description}
            </p>

            {/* DATE */}
            <p className="text-xs text-gray-400">
              {new Date(item.createdAt).toLocaleDateString("id-ID")}
            </p>

            {/* ACTION BUTTONS */}
            <div className="flex justify-between items-center pt-2 border-t">

              <button
                onClick={() => onEdit(item)}
                className="flex items-center gap-2 text-yellow-600 hover:text-yellow-700 p-2 rounded-lg hover:bg-yellow-50 transition text-sm"
              >
                <Pencil size={18} />
                Edit
              </button>

              <button
                onClick={() => onDelete(item.id)}
                className="flex items-center gap-2 text-red-600 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition text-sm"
              >
                <Trash2 size={18} />
                Delete
              </button>

            </div>

          </div>
        </div>
      ))}

    </div>
  );
}

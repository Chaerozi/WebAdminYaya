import { useState } from "react";
import { Pencil, Trash2, Star } from "lucide-react";

export default function MediaCard({
  item,
  onDelete,
  onEdit,
  onHero,
}) {
  const [editing, setEditing] = useState(false);
  const [description, setDescription] = useState(item.description);

  const saveEdit = () => {
    onEdit({ ...item, description });
    setEditing(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative transition hover:shadow-md">

      {/* HERO BADGE */}
      {item.isHero && (
        <span className="absolute top-3 left-3 bg-yellow-500 text-white text-xs px-3 py-1 rounded-full shadow">
          HERO
        </span>
      )}

      {/* IMAGE */}
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-48 sm:h-52 object-cover"
      />

      {/* CONTENT */}
      <div className="p-4 sm:p-5 space-y-3">

        {/* TITLE */}
        <p className="font-semibold text-base sm:text-lg text-gray-900">
          {item.title}
        </p>

        {/* DESCRIPTION */}
        {editing ? (
          <div className="space-y-2">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
              rows={3}
            />
            <button
              onClick={saveEdit}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm transition"
            >
              Save Changes
            </button>
          </div>
        ) : (
          <p className="text-sm text-gray-500 leading-relaxed">
            {item.description}
          </p>
        )}

        {/* DATE + CATEGORY */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 text-xs text-gray-400">

          <span>
            {new Date(item.createdAt).toLocaleDateString("id-ID")}
          </span>

          <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full font-medium text-xs w-fit">
            {item.category}
          </span>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex justify-between items-center pt-2 border-t">

          <div className="flex gap-4">

            <button
              onClick={() => setEditing(true)}
              className="text-blue-600 hover:text-blue-700 p-2 rounded-lg hover:bg-blue-50 transition"
            >
              <Pencil size={18} />
            </button>

            <button
              onClick={() => onDelete(item.id)}
              className="text-red-600 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition"
            >
              <Trash2 size={18} />
            </button>

          </div>

          <button
            onClick={() => onHero(item.id)}
            className={`p-2 rounded-lg transition ${
              item.isHero
                ? "text-yellow-600 bg-yellow-100"
                : "text-gray-400 hover:text-yellow-600 hover:bg-yellow-50"
            }`}
          >
            <Star size={18} />
          </button>

        </div>

      </div>
    </div>
  );
}

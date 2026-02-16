import { useState } from "react";
import MediaCard from "./MediaCard";

export default function MediaGallery({
  mediaList = [],
  onDelete,
  onEdit,
  onHero,
}) {
  const [activeTab, setActiveTab] = useState("All");

  const categories = [
    "All",
    "Playgroup",
    "Kindergarten A",
    "Kindergarten B",
  ];

  const filtered =
    activeTab === "All"
      ? mediaList
      : mediaList.filter((item) => item.category === activeTab);

  return (
    <div className="space-y-8">

      {/* ===== TABS (SCROLLABLE MOBILE) ===== */}
      <div className="border-b">
        <div className="flex gap-6 overflow-x-auto no-scrollbar pb-3">

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`whitespace-nowrap pb-2 text-sm sm:text-base transition ${
                activeTab === cat
                  ? "border-b-2 border-yellow-500 text-yellow-600 font-medium"
                  : "text-gray-500 hover:text-yellow-600"
              }`}
            >
              {cat}
            </button>
          ))}

        </div>
      </div>

      {/* ===== GRID RESPONSIVE ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {filtered.length > 0 ? (
          filtered.map((item) => (
            <MediaCard
              key={item.id}
              item={item}
              onDelete={onDelete}
              onEdit={onEdit}
              onHero={onHero}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-gray-400">
            No media found
          </div>
        )}

      </div>

    </div>
  );
}

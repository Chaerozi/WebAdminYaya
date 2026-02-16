import { useState } from "react";

export default function ProgramManager({
  title,
  programs = [],
  setPrograms,
}) {
  const [newItem, setNewItem] = useState("");

  const addItem = () => {
    if (!newItem.trim()) return;
    setPrograms([...programs, newItem.trim()]);
    setNewItem("");
  };

  const deleteItem = (index) => {
    const updated = programs.filter((_, i) => i !== index);
    setPrograms(updated);
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6">

      {/* TITLE */}
      <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
        {title}
      </h3>

      {/* LIST PROGRAMS */}
      <div className="space-y-3">
        {programs.length > 0 ? (
          programs.map((item, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gray-50 p-3 sm:p-4 rounded-xl border border-gray-100"
            >
              <span className="text-gray-700 font-medium">
                {item}
              </span>

              <button
                onClick={() => deleteItem(index)}
                className="self-end sm:self-auto text-red-500 hover:text-red-600 text-sm font-medium transition"
              >
                Delete
              </button>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-400">
            No programs added yet.
          </p>
        )}
      </div>

      {/* ADD NEW PROGRAM */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">

        <input
          className="flex-1 border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Add new program"
        />

        <button
          onClick={addItem}
          className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-xl font-medium transition"
        >
          Add
        </button>

      </div>

    </div>
  );
}

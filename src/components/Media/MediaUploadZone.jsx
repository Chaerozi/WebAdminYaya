import { useState } from "react";
import { UploadCloud } from "lucide-react";

export default function MediaUploadZone({ onUpload }) {
  const [category, setCategory] = useState("Playgroup");
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (files) => {
    if (!files || files.length === 0) return;
    onUpload(Array.from(files), category);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`relative bg-yellow-50 border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center space-y-4 transition
        ${isDragging ? "border-yellow-600 bg-yellow-100" : "border-yellow-400"}
      `}
    >
      {/* ICON */}
      <UploadCloud
        size={42}
        className="mx-auto text-yellow-600"
      />

      {/* TITLE */}
      <p className="text-gray-800 font-semibold text-base sm:text-lg">
        Drag & Drop Images Here
      </p>

      <p className="text-sm text-gray-500">
        or click below to select files
      </p>

      {/* CATEGORY SELECT */}
      <div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
        >
          <option>Playgroup</option>
          <option>Kindergarten A</option>
          <option>Kindergarten B</option>
        </select>
      </div>

      {/* FILE INPUT BUTTON STYLE */}
      <label className="inline-block cursor-pointer bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-xl text-sm font-medium transition">
        Choose Files
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
      </label>

    </div>
  );
}

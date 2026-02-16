import { useState, useEffect } from "react";

export default function MediaModal({ selected, onClose, onSave }) {
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (selected) {
      setImage(selected.image);
      setDescription(selected.description);
    } else {
      setImage(null);
      setDescription("");
    }
  }, [selected]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    if (!image || !description) return;
    onSave({ image, description });
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4">

      <div className="bg-white w-full max-w-md rounded-2xl p-6 sm:p-8 space-y-5 shadow-lg">

        {/* TITLE */}
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
          {selected ? "Edit Media" : "Upload Media"}
        </h2>

        {/* FILE INPUT */}
        <div className="space-y-2">
          <label className="text-sm text-gray-500 font-medium">
            Select Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-yellow-100 file:text-yellow-700 hover:file:bg-yellow-200 transition"
          />
        </div>

        {/* PREVIEW */}
        {image && (
          <img
            src={image}
            alt="Preview"
            className="w-full h-44 sm:h-52 object-cover rounded-xl border"
          />
        )}

        {/* DESCRIPTION */}
        <div className="space-y-2">
          <label className="text-sm text-gray-500 font-medium">
            Description
          </label>

          <textarea
            placeholder="Write image description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          />
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2">

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl font-medium transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="w-full sm:w-auto px-4 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-xl font-medium transition"
          >
            Save
          </button>

        </div>

      </div>
    </div>
  );
}

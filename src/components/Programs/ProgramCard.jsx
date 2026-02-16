import { useState } from "react";
import { Pencil } from "lucide-react";

export default function ProgramCard({ program, onUpdate }) {

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(program);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    setForm({
      ...form,
      image: imageUrl,
    });
  };

  const handleSave = () => {
    onUpdate(form);
    setIsEditing(false);
  };

  return (
    <>
      {/* ================= CARD ================= */}
      <div className="bg-white rounded-3xl shadow hover:shadow-lg transition overflow-hidden relative">

        <img
          src={program.image}
          alt={program.title}
          className="w-full h-60 object-cover"
        />

        <button
          onClick={() => setIsEditing(true)}
          className="absolute top-4 right-4 bg-white p-2 rounded-full shadow hover:bg-yellow-100"
        >
          <Pencil size={18} />
        </button>

        <div className="p-6">
          <span className="text-xs bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full">
            {program.age}
          </span>

          <h3 className="text-2xl font-semibold mt-4">
            {program.title}
          </h3>

          <p className="text-gray-600 mt-3">
            {program.description}
          </p>

          <button className="mt-6 bg-yellow-500 text-white px-6 py-3 rounded-xl hover:bg-yellow-600 transition">
            Konsultasi Program →
          </button>
        </div>
      </div>

      {/* ================= EDIT MODAL ================= */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white p-6 rounded-2xl w-full max-w-md space-y-4">

            <h3 className="text-lg font-semibold">
              Edit Program
            </h3>

            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl"
              placeholder="Program Title"
            />

            <input
              name="age"
              value={form.age}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl"
              placeholder="Age Label"
            />

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl"
              placeholder="Description"
            />

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full"
            />

            {form.image && (
              <img
                src={form.image}
                alt="Preview"
                className="w-full h-40 object-cover rounded-xl"
              />
            )}

            <div className="flex justify-end gap-3 pt-3">
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 bg-gray-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-yellow-500 text-white rounded-xl"
              >
                Save
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

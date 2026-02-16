import { useLandingContent } from "../../context/LandingContentContext";
import { useState } from "react";

export default function HeroManager() {
  const { hero, setHero } = useLandingContent();
  const [form, setForm] = useState(hero);

  const handleSave = () => {
    setHero(form);
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6">

      {/* TITLE */}
      <div>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
          Hero Section
        </h3>
        <p className="text-sm text-gray-500">
          Manage homepage hero content
        </p>
      </div>

      {/* FORM */}
      <div className="space-y-4">

        {/* HERO TITLE */}
        <div>
          <label className="text-sm font-medium text-gray-600">
            Hero Title
          </label>
          <input
            className="w-full mt-1 border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
            placeholder="Enter hero title"
          />
        </div>

        {/* HIGHLIGHT */}
        <div>
          <label className="text-sm font-medium text-gray-600">
            Highlight Word
          </label>
          <input
            className="w-full mt-1 border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={form.highlight}
            onChange={(e) =>
              setForm({ ...form, highlight: e.target.value })
            }
            placeholder="Enter highlighted word"
          />
        </div>

        {/* IMAGE URL */}
        <div>
          <label className="text-sm font-medium text-gray-600">
            Hero Image URL
          </label>
          <input
            className="w-full mt-1 border border-gray-200 p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={form.image}
            onChange={(e) =>
              setForm({ ...form, image: e.target.value })
            }
            placeholder="Paste image URL"
          />
        </div>

        {/* IMAGE PREVIEW */}
        {form.image && (
          <div className="mt-4">
            <p className="text-sm text-gray-500 mb-2">
              Image Preview
            </p>
            <img
              src={form.image}
              alt="Hero Preview"
              className="w-full max-h-60 object-cover rounded-xl border"
            />
          </div>
        )}

      </div>

      {/* SAVE BUTTON */}
      <div className="pt-4 border-t">
        <button
          onClick={handleSave}
          className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-xl font-medium transition"
        >
          Save Hero
        </button>
      </div>

    </div>
  );
}

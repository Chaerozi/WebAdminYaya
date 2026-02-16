import { useCertificateContent } from "../../context/CertificateContentContext";
import { useState } from "react";

export default function SettingsCertificate() {
  const { certificateData, updateCertificate } = useCertificateContent();

  const [form, setForm] = useState(certificateData);
  const [previewImage, setPreviewImage] = useState(certificateData.image);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setPreviewImage(imageUrl);
    setForm({ ...form, image: imageUrl });
  };

  const handleSave = () => {
    Object.keys(form).forEach((key) => {
      updateCertificate(key, form[key]);
    });
  };

  const handleReset = () => {
    setForm(certificateData);
    setPreviewImage(certificateData.image);
  };

  const handleDeleteImage = () => {
    setPreviewImage("");
    setForm({ ...form, image: "" });
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-8">

      {/* HEADER */}
      <div>
        <h3 className="text-xl sm:text-2xl font-semibold text-gray-800">
          Certificate Section Management
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Manage accreditation badge, text, and certificate image.
        </p>
      </div>

      {/* FORM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <InputField
          label="Badge"
          value={form.badge}
          onChange={(val) => setForm({ ...form, badge: val })}
        />

        <InputField
          label="Certificate Number"
          value={form.number}
          onChange={(val) => setForm({ ...form, number: val })}
        />

        <InputField
          label="Title"
          value={form.title}
          onChange={(val) => setForm({ ...form, title: val })}
          full
        />

        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-gray-600">
            Description
          </label>
          <textarea
            rows="4"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 outline-none resize-none"
          />
        </div>

      </div>

      {/* IMAGE */}
      <div className="space-y-4">

        <label className="text-sm font-medium text-gray-600">
          Certificate Image
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="block w-full text-sm"
        />

        {previewImage && (
          <div className="space-y-3">
            <img
              src={previewImage}
              alt="Preview"
              className="w-full max-w-md rounded-2xl shadow-md border border-gray-100"
            />

            <button
              onClick={handleDeleteImage}
              className="text-red-500 text-sm hover:text-red-600"
            >
              Remove Image
            </button>
          </div>
        )}
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex justify-end gap-4 pt-6 border-t">

        <button
          onClick={handleReset}
          className="px-6 py-2 bg-gray-100 rounded-xl hover:bg-gray-200"
        >
          Reset
        </button>

        <button
          onClick={handleSave}
          className="px-6 py-2 bg-yellow-500 text-white rounded-xl hover:bg-yellow-600"
        >
          Save Changes
        </button>

      </div>

    </div>
  );
}

/* REUSABLE INPUT */
function InputField({ label, value, onChange, full }) {
  return (
    <div className={`space-y-2 ${full ? "md:col-span-2" : ""}`}>
      <label className="text-sm font-medium text-gray-600">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 outline-none"
      />
    </div>
  );
}

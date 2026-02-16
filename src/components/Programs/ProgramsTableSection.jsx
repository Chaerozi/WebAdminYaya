import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

export default function ProgramsTableSection({ programs, setPrograms }) {
  const [editData, setEditData] = useState(null);

  const formatRupiah = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const handleDelete = (id) => {
    const filtered = programs.filter((p) => p.id !== id);
    setPrograms(filtered);
  };

  const handleEditSave = () => {
    const updated = programs.map((p) =>
      p.id === editData.id ? editData : p
    );

    setPrograms(updated);
    setEditData(null);
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6">

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-gray-400 uppercase text-xs border-b">
            <tr>
              <th className="py-3">Nama Program</th>
              <th>Usia</th>
              <th>Harga</th>
              <th>Kuota</th>
              <th>Status</th>
              <th className="text-center">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {programs.map((program) => (
              <tr key={program.id} className="border-b hover:bg-gray-50">

                <td className="py-4">
                  <div className="font-semibold text-gray-800">
                    {program.name}
                  </div>
                  <div className="text-gray-500 text-xs">
                    {program.description}
                  </div>
                </td>

                <td>{program.age}</td>
                <td className="font-semibold">
                  {formatRupiah(program.price)}
                </td>

                <td>{program.quota}</td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      program.status === "Active"
                        ? "bg-green-100 text-green-600"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {program.status}
                  </span>
                </td>

                <td className="flex justify-center gap-3 py-4">
                  <Pencil
                    size={16}
                    onClick={() => setEditData(program)}
                    className="cursor-pointer text-gray-500 hover:text-yellow-600"
                  />
                  <Trash2
                    size={16}
                    onClick={() => handleDelete(program.id)}
                    className="cursor-pointer text-gray-500 hover:text-red-600"
                  />
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= EDIT MODAL ================= */}
      {editData && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md space-y-4">

            <h2 className="text-xl font-semibold">
              Edit Program
            </h2>

            <input
              value={editData.name}
              onChange={(e) =>
                setEditData({ ...editData, name: e.target.value })
              }
              className="w-full p-3 border rounded-xl"
            />

            <input
              type="number"
              value={editData.price}
              onChange={(e) =>
                setEditData({
                  ...editData,
                  price: Number(e.target.value),
                })
              }
              className="w-full p-3 border rounded-xl"
            />

            <input
              type="number"
              value={editData.quota}
              onChange={(e) =>
                setEditData({
                  ...editData,
                  quota: Number(e.target.value),
                })
              }
              className="w-full p-3 border rounded-xl"
            />

            <select
              value={editData.status}
              onChange={(e) =>
                setEditData({
                  ...editData,
                  status: e.target.value,
                })
              }
              className="w-full p-3 border rounded-xl"
            >
              <option value="Active">Active</option>
              <option value="Closed">Closed</option>
            </select>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setEditData(null)}
                className="px-4 py-2 bg-gray-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleEditSave}
                className="px-4 py-2 bg-yellow-500 text-white rounded-xl"
              >
                Save Changes
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

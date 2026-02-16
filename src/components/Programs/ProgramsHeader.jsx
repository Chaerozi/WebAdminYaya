import { useState, useMemo } from "react";
import { Plus } from "lucide-react";

export default function ProgramsHeader({ programs = [], onAddProgram }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    description: "",
    age: "",
    price: "",
    quota: "",
    status: "Active",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (!form.name || !form.price) return;

    onAddProgram({
      ...form,
      id: Date.now(),
      price: Number(form.price),
      quota: Number(form.quota),
    });

    setOpen(false);
    setForm({
      name: "",
      description: "",
      age: "",
      price: "",
      quota: "",
      status: "Active",
    });
  };

  // ✅ DYNAMIC STATS
  const totalPrograms = programs.length;

  const activePrograms = programs.filter(
    (p) => p.status === "Active"
  ).length;

  const totalQuota = programs.reduce(
    (acc, curr) => acc + (curr.quota || 0),
    0
  );

  const totalPotentialRevenue = programs.reduce(
    (acc, curr) => acc + (curr.price || 0) * (curr.quota || 0),
    0
  );

  const formatRupiah = (number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number);

  return (
    <div className="space-y-8">

      {/* HEADER TOP */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Programs Management
          </h1>
          <p className="text-gray-500 mt-2">
            Manage kindergarten & playgroup programs.
          </p>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="bg-yellow-500 hover:bg-yellow-600 transition text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-lg font-medium"
        >
          <Plus size={20} />
          Add New Program
        </button>

      </div>

      {/* STATS SECTION (REAL DATA) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        <ProgramStat
          title="TOTAL PROGRAMS"
          value={totalPrograms}
        />

        <ProgramStat
          title="ACTIVE PROGRAMS"
          value={activePrograms}
          highlight="text-green-600"
        />

        <ProgramStat
          title="TOTAL QUOTA"
          value={totalQuota}
        />

        <ProgramStat
          title="POTENTIAL REVENUE"
          value={formatRupiah(totalPotentialRevenue)}
          highlight="text-yellow-600"
        />

      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md space-y-4">

            <h2 className="text-xl font-semibold">Add New Program</h2>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Program Name"
              className="w-full p-3 border rounded-xl"
            />

            <input
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description"
              className="w-full p-3 border rounded-xl"
            />

            <input
              name="age"
              value={form.age}
              onChange={handleChange}
              placeholder="Age Range (ex: 4-6 Years)"
              className="w-full p-3 border rounded-xl"
            />

            <input
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              placeholder="Price (ex: 1500000)"
              className="w-full p-3 border rounded-xl"
            />

            <input
              name="quota"
              type="number"
              value={form.quota}
              onChange={handleChange}
              placeholder="Quota"
              className="w-full p-3 border rounded-xl"
            />

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl"
            >
              <option>Active</option>
              <option>Closed</option>
            </select>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 bg-gray-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-yellow-500 text-white rounded-xl"
              >
                Save Program
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

function ProgramStat({ title, value, highlight }) {
  return (
    <div className="bg-white rounded-3xl shadow-sm p-6 border border-gray-100">
      <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
        {title}
      </p>
      <h2 className={`text-3xl font-bold mt-3 ${highlight || "text-gray-900"}`}>
        {value}
      </h2>
    </div>
  );
}

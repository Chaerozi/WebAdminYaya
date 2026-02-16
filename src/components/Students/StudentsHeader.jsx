import { Search, Download } from "lucide-react";

export default function StudentsHeader({ search, setSearch, onExport }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

      {/* TITLE */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Students
        </h1>
        <p className="text-gray-500 mt-2">
          List of registered students.
        </p>
      </div>

      {/* ACTIONS */}
      <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">

        {/* SEARCH */}
        <div className="flex items-center bg-gray-100 px-4 py-2 rounded-full w-full sm:w-72">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none ml-2 w-full text-sm"
          />
        </div>

      </div>

    </div>
  );
}

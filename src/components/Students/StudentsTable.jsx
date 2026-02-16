import { useState } from "react";
import { Search, Download } from "lucide-react";

const dummyStudents = [
  {
    id: 1,
    name: "Aisha Zahra",
    parent: "Bapak Ahmad",
    program: "Kindergarten A",
  },
  {
    id: 2,
    name: "Muhammad Ali",
    parent: "Ibu Siti",
    program: "Playgroup",
  },
  {
    id: 3,
    name: "Fatima Azzahra",
    parent: "Bapak Yusuf",
    program: "Kindergarten B",
  },
];

export default function StudentsTable() {
  const [students] = useState(dummyStudents);
  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  // EXPORT FUNCTION
  const exportToCSV = () => {
    const headers = ["Student Name", "Parent Name", "Program"];

    const rows = filteredStudents.map((s) => [
      s.name,
      s.parent,
      s.program,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows]
        .map((row) => row.join(","))
        .join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "students_data.csv");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6">

      {/* TOP SECTION */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

        {/* SEARCH */}
        <div className="flex items-center bg-gray-100 px-4 py-2 rounded-full w-full md:w-72">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none ml-2 text-sm w-full"
          />
        </div>

        {/* EXPORT BUTTON */}
        <button
          onClick={exportToCSV}
          className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 transition text-white px-6 py-2 rounded-full shadow"
        >
          <Download size={18} />
          Export Excel
        </button>

      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-gray-400 uppercase text-xs border-b">
            <tr>
              <th className="py-3">Student</th>
              <th>Parent</th>
              <th>Program</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id} className="border-b hover:bg-gray-50">
                <td className="py-4 font-semibold text-gray-800">
                  {student.name}
                </td>
                <td>{student.parent}</td>
                <td>{student.program}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

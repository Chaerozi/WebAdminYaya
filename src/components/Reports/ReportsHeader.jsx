import { Printer, FileSpreadsheet } from "lucide-react";

export default function ReportsHeader() {

  // PRINT FUNCTION
  const handlePrint = () => {
    window.print();
  };

  // EXPORT EXCEL FUNCTION (Simple CSV)
  const handleExportExcel = () => {
    const data = [
      ["Nama Siswa", "Program", "Status"],
      ["Aisha Zahra", "Kindergarten A", "Success"],
      ["Muhammad Ali", "Playgroup", "Pending"],
      ["Fatima Azzahra", "Kindergarten B", "Failed"],
    ];

    const csvContent =
      "data:text/csv;charset=utf-8," +
      data.map((row) => row.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);

    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "school-report.csv");
    document.body.appendChild(link);

    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

      <div>
        <p className="text-sm text-gray-400 mb-1">
          Admin Portal / Reports
        </p>

        <h1 className="text-3xl font-bold text-gray-900">
          Reports & Analytics
        </h1>

        <p className="text-gray-500 mt-2">
          Generate, filter, and export comprehensive school data.
        </p>
      </div>

      <div className="flex gap-4">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-5 py-2 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
        >
          <Printer size={18} />
          Print View
        </button>

        <button
          onClick={handleExportExcel}
          className="flex items-center gap-2 px-6 py-2 rounded-xl bg-yellow-500 text-white hover:bg-yellow-600 transition shadow"
        >
          <FileSpreadsheet size={18} />
          Export to Excel
        </button>
      </div>

    </div>
  );
}

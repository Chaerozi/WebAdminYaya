import { useState } from "react";
import { Trash2 } from "lucide-react";
import { useRegistration } from "../../context/RegistrationContext";
import { formatCurrency } from "../../utils/formatCurrency";

export default function SettingsAcademic() {
  const {
    academicYears,
    setActiveYear,
    addAcademicYear,
    deleteAcademicYear,
    activeYear,
  } = useRegistration();

  const [showAll, setShowAll] = useState(false);

  const sortedYears = [...academicYears].sort((a, b) => b.id - a.id);

  const displayedYears = showAll
    ? sortedYears
    : sortedYears.slice(0, 3);

  const handleAddNextYear = () => {
    const latestYear = sortedYears[0]?.id;
    if (latestYear) {
      addAcademicYear(latestYear + 1);
    }
  };

  const canDelete = (year) => {
    const isLocked = year.id < activeYear?.id;
    const isActive = year.isActive;
    const hasRevenue = year.revenue > 0;

    return !isLocked && !isActive && !hasRevenue;
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-8">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
          Academic Year Management
        </h3>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">

          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="w-full sm:w-auto px-4 py-2 text-sm bg-gray-100 rounded-xl hover:bg-gray-200 transition"
          >
            {showAll ? "Show Less" : "View All History"}
          </button>

          <button
            onClick={handleAddNextYear}
            className="w-full sm:w-auto px-4 py-2 text-sm bg-yellow-500 text-white rounded-xl hover:bg-yellow-600 transition"
          >
            + Add Next Year
          </button>

        </div>
      </div>

      {/* LIST */}
      <div className="space-y-4">

        {displayedYears.map((year) => (
          <div
            key={year.id}
            className={`p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition
              ${
                year.isActive
                  ? "border-green-500 bg-green-50"
                  : "border-gray-200 hover:border-yellow-400"
              }
            `}
          >
            {/* LEFT CONTENT */}
            <div
              onClick={() => setActiveYear(year.id)}
              className="cursor-pointer flex-1"
            >
              <p className="font-semibold text-gray-800 text-base sm:text-lg">
                {year.label}
              </p>

              <p className="text-sm text-gray-600 mt-1">
                Revenue: {formatCurrency(year.revenue)}
              </p>
            </div>

            {/* RIGHT CONTENT */}
            <div className="flex flex-wrap items-center gap-3">

              <span
                className={`text-xs px-3 py-1 rounded-full font-medium ${
                  year.registrationStatus === "OPEN"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {year.registrationStatus}
              </span>

              {year.isActive && (
                <span className="text-xs bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full font-medium">
                  ACTIVE
                </span>
              )}

              {canDelete(year) && (
                <button
                  onClick={() => deleteAcademicYear(year.id)}
                  className="text-red-500 hover:text-red-700 transition"
                  title="Delete Future Year"
                >
                  <Trash2 size={18} />
                </button>
              )}

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

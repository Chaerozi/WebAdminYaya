import { Calendar, School } from "lucide-react";

export default function DashboardFooterSection() {
  return (
    <div className="space-y-8 sm:space-y-10">

      {/* SYSTEM INFO SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">

        {/* ACADEMIC YEAR */}
        <div className="bg-white border border-gray-100 rounded-2xl sm:rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm">

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-indigo-600 flex items-center justify-center shadow-md">
              <Calendar className="text-white" size={20} />
            </div>

            <div>
              <h3 className="font-semibold text-gray-800 text-base sm:text-lg">
                Academic Year
              </h3>
              <p className="text-gray-500 text-xs sm:text-sm mt-1">
                2024 / 2025 Currently Active
              </p>
            </div>
          </div>

          <span className="self-start sm:self-auto px-3 py-1 bg-green-100 text-green-600 rounded-full text-xs sm:text-sm font-medium">
            ACTIVE
          </span>

        </div>

        {/* SYSTEM INFO */}
        <div className="bg-white border border-gray-100 rounded-2xl sm:rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm">

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-yellow-500 flex items-center justify-center shadow-md">
              <School className="text-white" size={20} />
            </div>

            <div>
              <h3 className="font-semibold text-gray-800 text-base sm:text-lg">
                System Overview
              </h3>
              <p className="text-gray-500 text-xs sm:text-sm mt-1">
                Khadijah Admin Platform v1.0
              </p>
            </div>
          </div>

          <span className="self-start sm:self-auto px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs sm:text-sm font-medium">
            Production
          </span>

        </div>

      </div>

      {/* FOOTER */}
      <div className="border-t border-gray-100 pt-5 sm:pt-6 flex flex-col md:flex-row justify-between items-center text-xs sm:text-sm text-gray-400 gap-4">

        <p className="text-center md:text-left">
          © 2024 Khadijah Islamic School. All rights reserved.
        </p>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          <button className="hover:text-gray-600 transition">
            Privacy Policy
          </button>
          <button className="hover:text-gray-600 transition">
            Terms
          </button>
          <button className="hover:text-gray-600 transition">
            Support
          </button>
        </div>

      </div>

    </div>
  );
}
